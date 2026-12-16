// Vues Tasks directes. Calcul sans écriture ; seules les taskList sont interactives.
const TASK_OPEN_STATUSES = new Set([' ', '/', '>', '!', '?', '*']);
const TASK_IGNORED_STATUSES = new Set(['x', 'X', '-']);
const TASK_NOTE_STATUSES = new Set(['I', '"']);
function taskLineLinks(text) {
    const links = [];
    // Un délimiteur entier de même longueur ferme le code ; les antislashs y sont littéraux.
    const afterCode = at => at + /^(`+)(?!`)[\s\S]*?(?<!`)\1(?!`)|^`+/.exec(text.slice(at))[0].length;
    for (let at = 0; at < text.length;) {
        if (text[at] === '\\') { at += 2; continue; }
        if (text[at] === '`') { at = afterCode(at); continue; }
        // Même famille externe que le filtre des liens, seulement entre chevrons.
        const external = text[at] === '<' && /^<(?:[a-z][a-z0-9+.-]*:|\/\/)[^\s<>]*>/i.exec(text.slice(at));
        if (external) { at += external[0].length; continue; }
        const wiki = /^\[\[([^\]\n]+)\]\]/.exec(text.slice(at));
        if (wiki) { links.push(wiki[1].split('|')[0]); at += wiki[0].length; continue; }
        if (text[at] !== '[') { at++; continue; }
        let end = at + 1, depth = 1;
        while (end < text.length && depth) {
            if (text[end] === '\\') { end += 2; continue; }
            if (text[end] === '`') { end = afterCode(end); continue; }
            if (text[end] === '[') depth++;
            if (text[end] === ']') depth--;
            end++;
        }
        if (depth || text[end] !== '(') { at++; continue; }
        let start = end + 1;
        while (/\s/.test(text[start] || '') && start < text.length) start++;
        let finish = start, raw;
        if (text[start] === '<') {
            const target = /^<((?:\\.|[^>\\\n])+)>/.exec(text.slice(start));
            if (!target) { at++; continue; }
            raw = target[1];
            finish += target[0].length;
        } else {
            let nested = 0;
            while (finish < text.length && !/\s/.test(text[finish])) {
                if (text[finish] === '\\') { finish += 2; continue; }
                if (text[finish] === '(') nested++;
                if (text[finish] === ')') { if (!nested) break; nested--; }
                finish++;
            }
            if (nested || finish === start) { at++; continue; }
            raw = text.slice(start, finish);
        }
        const tail = /^(?:\s+"(?:\\.|[^"\\])*")?\s*\)/.exec(text.slice(finish));
        if (!tail) { at++; continue; }
        // Le libellé reste inline ; la destination n'est jamais reparcourue comme du texte.
        links.push(...taskLineLinks(text.slice(at + 1, end - 1)));
        try { raw = decodeURIComponent(raw); } catch (_) { /* cible brute conservée */ }
        links.push(raw);
        at = finish + tail[0].length;
    }
    return links;
}
function buildTaskContexts(pages, resolve) {
    const byPath = new Map(pages.map(p => [p.file.path, p]));
    const allowed = p => /^(pages|journals|fleeting|bases|briefings)\//.test(p.file.path)
        && !/(^|\/)4\. Archives(\/|$)/.test(p.file.path)
        && !['hub','Hub'].includes(p.type)
        && !Array.from(p.file.tags || []).includes('#archived');
    const seen = new Set(), sources = [], issues = [];
    for (const page of pages.filter(allowed)) for (const task of page.file.tasks || []) {
        if (TASK_IGNORED_STATUSES.has(task.status) || TASK_NOTE_STATUSES.has(task.status) || task.completed || !Array.from(task.tags || []).includes('#Todo')) continue;
        const id = page.file.path + ':' + task.line;
        if (seen.has(id)) continue;
        seen.add(id);
        // La première ligne seulement : ni les enfants ni les exemples en code.
        const rawLinks = taskLineLinks(String(task.text).split(/\r?\n/)[0]);
        const links = [...new Set(rawLinks.filter(raw => !/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(raw)).map(raw => raw.split('#')[0]))].map(raw => ({raw, path: raw ? resolve(raw, page.file.path) : page.file.path}));
        const source = {task, page, links, id, qualified: TASK_OPEN_STATUSES.has(task.status)};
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
            for (const field of fields) if (['1.en_attente','3.en_pause','7.transfere','8.termine','8.atteint','9.abandonne','8.terminee','9.abandonnee'].includes(context[field])) {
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
