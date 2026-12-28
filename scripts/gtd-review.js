// Vue Dataview partagée : calculs en lecture seule, aucun frontmatter n'est modifié.
function buildGtdReview(pages, resolvePath, today = new Date()) {
    const array = v => v == null ? [] : Array.isArray(v) ? v : typeof v.array === 'function' ? v.array() : [v];
    const clean = v => array(v).filter(x => x != null && String(x).trim() !== '');
    const path = p => p.file.path;
    const archived = p => /(^|\/)4\. Archives(\/|$)/.test(path(p)) || clean(p.file.tags).some(t => String(t).replace(/^#/, '') === 'archived');
    // Hors hubs, miroirs, modèles et journaux techniques. La structure GTD reste contrôlée hors pages/.
    const all = pages.filter(p => p.file && !/^(r_templates|r_wiki|r_knowledge_base_pro|\.trash|journals)\//.test(path(p)) && !['hub','Hub'].includes(p.type));
    const byPath = new Map(all.map(p => [path(p), p]));
    const links = (p, field) => clean(p[field]).map(v => {
        let raw = typeof v === 'object' && v.path ? v.path : String(v).replace(/^\[\[/, '').replace(/\]\]$/, '').split('|')[0];
        raw = raw.split('#')[0];
        const resolved = resolvePath(raw, path(p));
        return {raw, page: resolved ? byPath.get(resolved) : null};
    });
    const targets = (p, field) => links(p, field).map(l => l.page).filter(Boolean);
    const isProject = p => ['GTD-Projet', 'GTD-ProjetMonolithe'].includes(p.type);
    const isStep = p => p.type === 'GTD-Etape';
    const isRoutine = p => p.type === 'GTD-Routine';
    const isTask = p => p.type === 'GTD-Tache';
    const gtdTypes = new Set(['GTD-RaisonDetre','GTD-Vision','GTD-Domaine','GTD-Objectif','GTD-Projet','GTD-ProjetMonolithe','GTD-Etape','GTD-Routine','GTD-Tache']);
    const routineOpen = r => ['1.en_essai', '2.active'].includes(r.gtd_statut_routine);
    const isActiveProject = p => isProject(p) && !archived(p) && ['2.actif'].includes(p.gtd_statut_projet);
    const isOpen = p => !['7.transfere', '8.termine', '9.abandonne'].includes(p.gtd_statut_projet);
    const stepOpen = p => !['8.terminee', '9.abandonnee'].includes(p.gtd_statut_etape);
    const projects = all.filter(isProject);
    const steps = all.filter(isStep);
    const routines = all.filter(p => isRoutine(p) && !archived(p));
    const liveProjects = projects.filter(p => !archived(p));
    const liveSteps = steps.filter(p => !archived(p));
    const children = new Map(projects.map(p => [path(p), []]));
    for (const s of steps) for (const parent of targets(s, 'gtd_projet').filter(isProject)) children.get(path(parent)).push(s);
    const activeParents = s => s.type === 'GTD-ProjetMonolithe' ? (isActiveProject(s) ? [s] : []) : targets(s, 'gtd_projet').filter(p => p.type === 'GTD-Projet' && isActiveProject(p));
    const issues = [];
    const add = (id, category, title, page, detail) => issues.push({id, category, title, page, detail});
    // Comparer des jours calendaires : aujourd'hui local, sans décalage d'heure ni effet DST.
    const todayDay = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()) / 86400000;
    for (const p of [...liveProjects.filter(isOpen), ...liveSteps.filter(stepOpen)]) {
        const value = p.gtd_echeance;
        const due = typeof value?.toISODate === 'function' ? value.toISODate() : value;
        if (typeof due !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(due)) continue;
        const dueTime = Date.parse(due + 'T00:00:00Z');
        if (!Number.isFinite(dueTime) || new Date(dueTime).toISOString().slice(0,10) !== due) continue;
        const daysLate = todayDay - dueTime / 86400000;
        if (daysLate > 0) add('echeance_depassee','echeances','Échéances dépassées',p,due + ' · ' + daysLate + ' jour(s) de retard.');
    }
    for (const p of liveProjects) {
        if (!targets(p,'gtd_domaine').some(t => t.type === 'GTD-Domaine') && !targets(p,'gtd_objectif').some(t => t.type === 'GTD-Objectif')) add('projet_sans_rattachement','projets','Projets sans domaine ni objectif',p,'Renseigner au moins un domaine ou un objectif. Les deux sont possibles.');
        if (p.type === 'GTD-Projet' && isOpen(p) && !children.get(path(p)).length) add('projet_sans_etape','projets','Projets sans étape',p,'Créer une étape ou utiliser le type GTD-ProjetMonolithe.');
        if (p.type === 'GTD-Projet' && p.gtd_statut_projet === '8.termine') {
            const pending = children.get(path(p)).filter(stepOpen);
            if (pending.length) add('projet_termine_etapes_ouvertes','projets','Projets terminés avec étapes ouvertes',p,pending.map(s => s.file.name).join(' · '));
        }
        if (p.type === 'GTD-ProjetMonolithe' && p.gtd_statut_etape === '8.terminee' && p.gtd_statut_projet !== '8.termine') add('monolithe_cloture','projets','Monolithes à clôturer au portefeuille',p,'L’étape est faite ; revoir le statut projet.');
        for (const field of ['gtd_domaine', 'gtd_objectif']) for (const link of links(p, field)) {
            if (link.page && /(^|\/)3\. Ressources\//.test(path(link.page)) && !['GTD-Domaine','GTD-Objectif'].includes(link.page.type)) add('projet_ressource','projets','Projets rattachés à une ressource',p,field + ' → ' + link.page.file.name + '. Un lien topic vers une ressource reste autorisé.');
        }
    }
    // Dependencies are separate from structural parent links and never mutate statuses.
    const stepLike = [...steps, ...projects.filter(p => p.type === 'GTD-ProjetMonolithe')];
    const graph = new Map(stepLike.map(s => [path(s), []]));
    for (const s of stepLike) {
        const edges = links(s, 'gtd_predecesseurs');
        const predecessors = [];
        for (const edge of edges) {
            if (!edge.page) {
                if (!archived(s)) add('predecesseur_introuvable','etapes','Prédécesseurs introuvables',s,edge.raw);
            } else if (!['GTD-Etape','GTD-ProjetMonolithe'].includes(edge.page.type)) {
                if (!archived(s)) add('predecesseur_type_incorrect','etapes','Prédécesseurs de type incorrect',s,edge.page.file.name + ' : une étape ou un monolithe est attendu.');
            } else if (path(edge.page) === path(s)) {
                if (!archived(s)) add('predecesseur_soi','etapes','Étapes qui dépendent d’elles-mêmes',s,'Retirer le lien vers cette même fiche.');
            } else if (!predecessors.includes(edge.page)) predecessors.push(edge.page);
        }
        graph.set(path(s),predecessors.map(path));
        if (archived(s) || !stepOpen(s)) continue;
        const pending = predecessors.filter(p => p.gtd_statut_etape !== '8.terminee');
        const unresolved = edges.some(e => !e.page || !['GTD-Etape','GTD-ProjetMonolithe'].includes(e.page.type) || path(e.page) === path(s));
        // Une dépendance ouverte n'est pas une anomalie : elle reste visible dans les fiches et les bases.
        if ((pending.length || unresolved) && ['2.a_demarrer','3.en_cours','5.delegation_agent','6.delegue','7.validation'].includes(s.gtd_statut_etape)) add('etape_prete_avant_predecesseurs','etapes','Étapes à démarrer ou engagées avant leurs prédécesseurs',s,'Terminer les prédécesseurs ou revoir les dépendances et le statut. Un abandon ne lève pas automatiquement la dépendance.');
    }
    // Strongly connected components detect every member of a cycle, including overlapping cycles.
    const indices = new Map(), low = new Map(), stack = [], onStack = new Set(), cycles = new Set();
    let nextIndex = 0;
    const visit = id => {
        indices.set(id,nextIndex); low.set(id,nextIndex++); stack.push(id); onStack.add(id);
        for (const dependency of graph.get(id) || []) {
            if (!indices.has(dependency)) { visit(dependency); low.set(id,Math.min(low.get(id),low.get(dependency))); }
            else if (onStack.has(dependency)) low.set(id,Math.min(low.get(id),indices.get(dependency)));
        }
        if (low.get(id) === indices.get(id)) {
            const component = []; let item;
            do { item = stack.pop(); onStack.delete(item); component.push(item); } while (item !== id);
            if (component.length > 1) component.forEach(p => cycles.add(p));
        }
    };
    for (const id of graph.keys()) if (!indices.has(id)) visit(id);
    for (const s of stepLike) if (!archived(s) && cycles.has(path(s))) add('cycle_predecesseurs','etapes','Cycles entre prédécesseurs',s,'Revoir les liens pour que les dépendances ne reviennent pas à une étape déjà rencontrée.');
    for (const s of liveSteps) {
        if (!targets(s,'gtd_projet').some(p => p.type === 'GTD-Projet')) add('etape_sans_projet','etapes','Étapes sans projet valide',s,'Renseigner un lien vers un projet existant. Un monolithe porte ses actions lui-même, sans étape enfant.');
    }
    for (const s of [...liveSteps, ...liveProjects.filter(p => p.type === 'GTD-ProjetMonolithe')]) {
        if (['3.en_cours','5.delegation_agent','6.delegue','7.validation'].includes(s.gtd_statut_etape) && !activeParents(s).length) add('etape_sans_parent_actif','etapes','Étapes en cours sans projet actif',s,'Activer un projet parent ou remettre l’étape en attente ou à démarrer. Un seul parent actif suffit pour une étape partagée.');
    }
    for (const vision of all.filter(p => p.type === 'GTD-Vision' && !archived(p))) {
        if (!targets(vision,'gtd_raison_detre').some(p => p.type === 'GTD-RaisonDetre')) add('vision_sans_raison_detre','horizons','Visions sans raison d’être valide',vision,'Renseigner une raison d’être existante dans gtd_raison_detre.');
    }
    for (const goal of all.filter(p => p.type === 'GTD-Objectif' && !archived(p))) {
        if (!targets(goal,'gtd_vision').some(p => p.type === 'GTD-Vision') && !targets(goal,'gtd_domaine').some(p => p.type === 'GTD-Domaine')) add('objectif_sans_rattachement','horizons','Objectifs sans vision ni domaine valide',goal,'Renseigner au moins une vision ou un domaine valide. Les deux sont possibles.');
        if (goal.gtd_statut_objectif === '2.actif' && !projects.some(p => isActiveProject(p) && targets(p,'gtd_objectif').includes(goal))) add('objectif_sans_projet','horizons','Objectifs actifs sans projet actif',goal,'Lancer un projet contributif ou revoir le statut de l’objectif.');
    }
    for (const domain of all.filter(p => p.type === 'GTD-Domaine')) {
        if (!archived(domain) && !targets(domain,'gtd_vision').some(p => p.type === 'GTD-Vision') && !targets(domain,'gtd_raison_detre').some(p => p.type === 'GTD-RaisonDetre')) add('domaine_sans_rattachement','horizons','Domaines sans vision ni raison d’être valide',domain,'Renseigner au moins une vision ou une raison d’être valide. Les deux sont possibles ; parent ne remplace pas ces liens typés.');
        const active = projects.filter(p => isActiveProject(p) && targets(p,'gtd_domaine').includes(domain));
        const goals = all.filter(p => p.type === 'GTD-Objectif' && !archived(p) && p.gtd_statut_objectif === '2.actif' && targets(p,'gtd_domaine').includes(domain));
        const kept = routines.filter(r => routineOpen(r) && targets(r,'gtd_domaine').includes(domain));
        if (!archived(domain) && !active.length && !goals.length && !kept.length) add('domaine_sans_engagement','horizons','Domaines sans objectif, projet ni routine actifs',domain,'Vérifier pendant la revue si la responsabilité est suffisamment entretenue.');
        if (archived(domain) && (active.length || kept.length)) add('domaine_archive_actif','horizons','Domaines archivés avec projets ou routines actifs',domain,[...active, ...kept].map(p => p.file.name).join(' · '));
    }
    // Topic est un classement transversal hors GTD ; son domaine est facultatif.
    // Routines : tenue d'un domaine, revue chaque mois au Portefeuille. La fréquence est portée par la tâche récurrente 🔁.
    for (const r of routines) {
        if (!targets(r,'gtd_domaine').some(d => d.type === 'GTD-Domaine')) add('routine_sans_domaine','horizons','Routines sans domaine valide',r,'Renseigner le domaine dont la routine tient le niveau.');
        const hasRrule = typeof r.gtd_recurrence === 'string' && r.gtd_recurrence.trim().length > 0;
        const hasLegacyRec = array(r.file.tasks).some(t => !t.completed && t.status !== '-' && String(t.text).includes('🔁'));
        if (routineOpen(r) && !hasRrule && !hasLegacyRec) add('routine_sans_recurrence','horizons','Routines sans récurrence',r,'Renseigner gtd_recurrence (format RRULE) sur la fiche, ou revoir le statut.');
    }
    const fields = {gtd_raison_detre:'GTD-RaisonDetre',gtd_vision:'GTD-Vision',gtd_objectif:'GTD-Objectif',gtd_domaine:'GTD-Domaine',gtd_projet:'GTD-Projet',gtd_etape:['GTD-Etape','GTD-ProjetMonolithe'],gtd_routine:'GTD-Routine'};
    // Sur une routine, gtd_projet référence le projet ou le monolithe qui l'installe.
    const allowedTypes = (p, field) => (isRoutine(p) || isTask(p)) && field === 'gtd_projet' ? ['GTD-Projet','GTD-ProjetMonolithe'] : array(fields[field]);
    const statusValues = {gtd_statut_projet:['0.cadrage_agent','1.en_attente','2.actif','3.en_pause','4.bloque','7.transfere','8.termine','9.abandonne'],gtd_statut_etape:['0.cadrage_agent','1.en_attente','2.a_demarrer','3.en_cours','4.bloquee','5.delegation_agent','6.delegue','7.validation','8.terminee','9.abandonnee'],gtd_statut_objectif:['1.propose','2.actif','3.en_pause','8.atteint','9.abandonne'],gtd_statut_routine:['1.en_essai','2.active','3.en_pause','9.abandonnee'],gtd_statut_tache:['1.a_faire','2.en_cours','3.en_attente','7.transfere','8.terminee','9.annulee']};
    for (const p of all.filter(p => !archived(p))) {
        if (/^pages\//.test(path(p)) && !clean(p.topic).length && !clean(p.parent).length) add('note_sans_rattachement_commun','rattachements','Pages sans Topic ni parent',p,'Sous pages/ uniquement, renseigner topic OU parent : l’un ou l’autre suffit. Relations seul ne satisfait pas ce minimum. Ne rien inventer ; les rattachements structurels GTD restent contrôlés séparément.');
        // Les notes ordinaires gardent leurs parents, relations et liens historiques libres.
        if (!gtdTypes.has(p.type)) continue;
        const filled = Object.keys(fields).filter(k => clean(p[k]).length);
        for (const field of filled) for (const link of links(p,field)) {
            if (!link.page) add('lien_introuvable','rattachements','Liens GTD introuvables',p,field + ' → ' + link.raw);
            // Auto-lien d'identité du monolithe : exception locale, pas un parent d'étape.
            else if (!(p.type === 'GTD-ProjetMonolithe' && field === 'gtd_projet' && link.page === p) && !allowedTypes(p, field).includes(link.page.type)) add('lien_type_incorrect','rattachements','Liens GTD de type incorrect',p,field + ' → ' + link.page.file.name + ' (' + (link.page.type || 'sans type') + ')');
        }
        const required = isProject(p) ? ['gtd_statut_projet', ...(p.type === 'GTD-ProjetMonolithe' ? ['gtd_statut_etape'] : [])] : isStep(p) ? ['gtd_statut_etape'] : p.type === 'GTD-Objectif' ? ['gtd_statut_objectif'] : isRoutine(p) ? ['gtd_statut_routine'] : isTask(p) ? ['gtd_statut_tache'] : [];
        for (const field of required) if (!statusValues[field].includes(p[field])) add('statut_invalide','rattachements','Statuts manquants ou inconnus',p,field + ' : ' + (p[field] || 'vide'));
    }
    const activeObjectives = all.filter(p => p.type === 'GTD-Objectif' && !archived(p) && p.gtd_statut_objectif === '2.actif');
    const activeProjects = projects.filter(isActiveProject);
    const sprint = [...liveSteps, ...liveProjects.filter(p => p.type === 'GTD-ProjetMonolithe')].filter(s => activeParents(s).length);
    const running = sprint.filter(s => ['3.en_cours','5.delegation_agent','6.delegue','7.validation'].includes(s.gtd_statut_etape));
    const runningAll = [...liveSteps, ...liveProjects.filter(p => p.type === 'GTD-ProjetMonolithe')].filter(s => ['3.en_cours','5.delegation_agent','6.delegue','7.validation'].includes(s.gtd_statut_etape));
    // Charge unique : projets et monolithes engagés + étapes en charge. Un monolithe compte une seule fois, comme projet.
    const runningSteps = runningAll.filter(isStep);
    const charge = activeProjects.length + runningSteps.length;
    // En attente ou en pause : masquer les contrôles structurels, jamais une échéance dépassée.
    const dormant = p => isProject(p) && ['1.en_attente','3.en_pause'].includes(p.gtd_statut_projet);
    return {issues: issues.filter(i => i.id === 'echeance_depassee' || !dormant(i.page)),activeObjectives,activeProjects,sprint,running,runningAll,runningSteps,charge};
}

// Seuil d'alerte : propriété `seuil_charge_gtd` de la note GTD - Pilotage (10 par défaut). Voir GTD - Régler le seuil d'alerte.
const settings = dv.page('GTD - Pilotage');
const chargeLimit = Number(settings?.seuil_charge_gtd) > 0 ? Number(settings.seuil_charge_gtd) : 10;
const review = buildGtdReview(dv.pages().array(), (target, source) => app.metadataCache.getFirstLinkpathDest(target, source)?.path || null);
const section = input?.section || 'summary';
const categories = {projets:'Projets',etapes:'Étapes',echeances:'Échéances',horizons:'Objectifs, domaines et routines',rattachements:'Rattachements et statuts'};
const chargeLine = () => (review.charge > chargeLimit ? '⚠️ ' : '') + '**Charge : ' + review.charge + ' / ' + chargeLimit + '**, soit ' + review.activeProjects.length + ' projet(s) ou monolithe(s) engagé(s) et ' + review.runningSteps.length + ' étape(s) en cours, déléguée(s) ou en validation.';
if (section === 'contexte_projets' || section === 'contexte_objectifs') {
    const projects = section === 'contexte_projets';
    const items = [...(projects ? review.activeProjects : review.activeObjectives)].sort((a,b) => a.file.name.localeCompare(b.file.name, 'fr'));
    const compactLinks = items.map(p => String(p.file.link));
    dv.paragraph('**' + (projects ? 'Projets en cours' : 'Objectifs en cours') + '** : ' + (compactLinks.length ? compactLinks.join(' · ') : 'aucun'));
} else if (section === 'charge') {
    dv.paragraph(chargeLine());
} else if (section === 'portefeuille' || section === 'sprint') {
    const portfolio = section === 'portefeuille';
    dv.paragraph(chargeLine());
    if (!portfolio) dv.paragraph(review.sprint.length + ' étape(s) ou monolithe(s) liés à un projet actif. Une étape partagée compte une seule fois.');
    // Une échéance dépassée reste visible au Portefeuille (projets) et au Sprint (étapes).
    const overdue = i => i.id === 'echeance_depassee';
    const relevant = review.issues.filter(i => portfolio ? (i.category === 'projets' || i.id.startsWith('routine_') || (overdue(i) && i.page.type !== 'GTD-Etape')) : (i.category === 'etapes' || (overdue(i) && i.page.type === 'GTD-Etape')));
    if (relevant.length) dv.table(['À revoir','Fiche'], relevant.map(i => [i.title,i.page.file.link]));
    else dv.paragraph('Aucune anomalie détectée pour ce tableau.');
} else if (section === 'summary') {
    dv.paragraph('**' + review.issues.length + ' signalement(s)** à examiner. Les contrôles sont en lecture seule.');
    // Lien par nom de page et titre de section, résolu par Obsidian : il survit au déplacement du dossier de pilotage.
    dv.table(['Contrôles','Signalements'],Object.entries(categories).map(([key,title]) => [dv.fileLink('GTD - Contrôles#' + title,false,title),review.issues.filter(i => i.category === key).length]));
    dv.paragraph(chargeLine());
} else {
    const rows = review.issues.filter(i => i.category === section);
    if (!rows.length) dv.paragraph('Aucune anomalie détectée pour ces contrôles.');
    for (const title of [...new Set(rows.map(i => i.title))]) {
        dv.header(3,title);
        dv.table(['Fiche','À examiner'],rows.filter(i => i.title === title).map(i => [i.page.file.link,i.detail]));
    }
}
