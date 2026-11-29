// Vues Tasks directes. Calcul sans écriture ; seules les taskList sont interactives.
function buildTaskContexts(pages, resolve) {
    const byPath = new Map(pages.map(p => [p.file.path, p]));
    const allowed = p => /^(pages|journals|fleeting|bases|briefings)\//.test(p.file.path)
        && !/(^|\/)4\. Archives(\/|$)/.test(p.file.path)
        && !['hub','Hub'].includes(p.type)
        && !Array.from(p.file.tags || []).includes('#archived');
    const seen = new Set(), sources = [], issues = [];
    for (const page of pages.filter(allowed)) for (const task of page.file.tasks || []) {
        if (['x','X'].includes(task.status) || task.completed || !Array.from(task.tags || []).includes('#Todo')) continue;
        const id = page.file.path + ':' + task.line;
        if (seen.has(id)) continue;
        seen.add(id);
        // La première ligne seulement : ni les enfants ni les exemples en code.
        const text = String(task.text).split(/\r?\n/)[0].replace(/(`+)[\s\S]*?\1/g, '');
        const rawLinks = [...text.matchAll(/(?<!\\)\[\[([^\]\n]+)\]\]/g)].map(m => m[1].split('|')[0]);
        for (const m of text.matchAll(/(?<![\\\]])\[[^\]\n]*\]\(\s*(<[^>\n]+>|[^\s)]+)(?:\s+"[^"]*")?\s*\)/g)) {
            let raw = m[1].replace(/^<|>$/g, '');
            try { raw = decodeURIComponent(raw); } catch (_) { /* cible brute conservée */ }
            rawLinks.push(raw);
        }
        const links = [...new Set(rawLinks.filter(raw => !/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(raw)).map(raw => raw.split('#')[0]))].map(raw => ({raw, path: raw ? resolve(raw, page.file.path) : page.file.path}));
        const source = {task, page, links, id, qualified: task.status === ' '};
        sources.push(source);
        if (!source.qualified) continue;
        const contexts = new Set(page.file.path.startsWith('journals/') ? [] : [page.file.path]);
        for (const link of links) {
            if (link.path) contexts.add(link.path);
            else issues.push({source, detail: 'Lien introuvable : ' + link.raw});
        }
        for (const contextPath of contexts) {
            const context = byPath.get(contextPath);
            if (!context || !allowed(context)) continue;
            const fields = ['GTD-Projet','GTD-ProjetMonolithe'].includes(context.type) ? ['gtd_statut_projet'] : context.type === 'GTD-Etape' ? ['gtd_statut_etape'] : context.type === 'GTD-Routine' ? ['gtd_statut_routine'] : context.type === 'GTD-Objectif' ? ['gtd_statut_objectif'] : [];
            for (const field of fields) if (['1.en_attente','3.en_pause','8.termine','8.atteint','9.abandonne','8.terminee','9.abandonnee'].includes(context[field])) {
                issues.push({source, detail: context.file.name + ' : ' + field + ' = ' + context[field]});
            }
        }
    }
    return {sources, issues};
}
const taskMode = input?.mode || 'related';
const taskCurrent = dv.current();
const taskReview = buildTaskContexts(dv.pages().array(), (raw, source) => app.metadataCache.getFirstLinkpathDest(raw, source)?.path || null);
// Seule compatibilité historique : ancien statut des sources externes, jamais gtd_statut_*.
const taskSelected = taskReview.sources.filter(({page, links}) => taskMode === 'controls' ? true : taskMode === 'inbox' ? page.file.path.startsWith('journals/') && !links.length : page.file.path === taskCurrent?.file.path || (!['5. En pause','8. Terminé','9. Abandonné'].includes(page.statut) && links.some(l => l.path === taskCurrent?.file.path)));
const taskUnknown = taskSelected.filter(s => !s.qualified);
if (taskUnknown.length) {
    dv.paragraph('Statuts Tasks non qualifiés : ces symboles ne sont pas interprétés comme ouverts, terminés ou délégués. Consulter la source et les réglages Tasks ; aucune configuration n’est modifiée.');
    dv.table(['Source','Symbole non qualifié','Texte source'], taskUnknown.map(({page,task}) => [dv.fileLink(page.file.path,false,page.file.name + ':' + (task.line + 1)), task.status || '(absent)', task.text]));
}
if (taskMode === 'controls') {
    const dateText = task => ['created','start','scheduled','due','completion'].filter(k => task[k]).map(k => k + ' : ' + String(task[k])).join(' · ');
    if (taskReview.issues.length) dv.table(['Source','Tâche','Constat factuel','Dates existantes'], taskReview.issues.map(({source, detail}) => [dv.fileLink(source.page.file.path, false, source.page.file.name + ':' + (source.task.line + 1)), source.task.text, detail, dateText(source.task)]));
    else dv.paragraph('Aucun signalement factuel sur les tâches qualifiées.');
} else {
    const selected = taskSelected.filter(s => s.qualified);
    if (selected.length) dv.taskList(selected.map(({task,page}) => ({...task, path:page.file.path, children:[]})), true);
    else dv.paragraph('Aucune tâche ouverte #Todo dans ce périmètre.');
}
