---
type: Documentation
script: "[[related-tasks.js]]"
descriptor: "[[related-tasks.query.json]]"
---

> [!abstract]+ [[🛠️Projets.base|Projets liés]] (js)
> ``` dataviewjs
dv.view("r_templates/scripts/related-projects")
>```

> [!success]+ Tâches liées (js)
> ``` dataviewjs
dv.view("r_templates/scripts/related-tasks")
>```


# `related-tasks` — README

La réalisation du 29 novembre 2026 remplace l’ancienne agrégation des enfants par des liens directs. La documentation historique du MCP décrivait une recherche par préfixe de projet, ses enfants et `relations` : ce contrat reste dans `related-tasks.query.json`, inchangé ici, et ne prouve pas le résultat des nouvelles vues. Il ne prescrit aucune remontée ni aucun masquage GTD dans celles-ci. Les sauvegardes de livraison conservent la documentation précédente intégrale.

## Logique JS actuelle : tâches directement liées

`related-tasks.js` conserve le point d’entrée des callouts existants et appelle `task-contexts.js` en mode `related`. Le même petit script Dataview sert l’Inbox (`inbox`) et les contrôles (`controls`). Aucun plugin, automatisme récurrent, type ni champ GTD n’est ajouté.

### Règle de rattachement et sélection

- Une action suivie porte exactement `#Todo`. Les checklists et sous-tags `#Todo/...` ne suffisent pas.
- Dans `journals/`, un lien interne explicite sur la ligne fournit un contexte. Sans lien interne, une tâche ouverte est dans l’Inbox seulement, pas en contrôle pour ce motif.
- Hors journal, la note hôte suffit, sans exiger de lien sur la ligne ni de `topic`/`parent` pour la tâche. La conformité de la note est indépendante.
- La page courante affiche ses tâches locales et les tâches pointant directement vers elle. Pas de remontée des étapes, descendants, noms `Parent @ Enfant`, propriétés `parent` ou `gtd_projet`.
- Déduplication par chemin source et numéro de ligne, pas par description ni premier lien. Tous les liens explicites sont conservés ; les homonymes sont résolus avec le chemin source par Obsidian.
- Les wikilinks, alias, sections et blocs sont ramenés à leur note cible. Les liens Markdown internes explicites sont aussi reconnus ; URL web et exemples en code sont ignorés. La première ligne de l’item est utilisée, pas ses enfants. Les liens Markdown de référence et syntaxes exotiques non reconnues restent une limite : utiliser un wikilink explicite sur la ligne.

```dataviewjs
await dv.view("r_templates/scripts/related-tasks");
```

Les `taskList` conservent chemin et ligne source. Leurs enfants ne sont pas réinjectés automatiquement, ce qui évite d’afficher des checklists non `#Todo` ou des tâches non liées. Les listes ne déplacent ni ne réécrivent les sources au rendu. Le clic sur une case est une action explicite de l’utilisateur, distincte des calculs en lecture seule.

### Exclusions et filtre historique

Sources métier : `pages/`, `journals/`, `fleeting/`, `bases/`, `briefings/`. Exclusions communes : `pages/4. Archives/`, tag `#archived`, types `hub` et `Hub`. Les modèles, ressources techniques, miroirs `r_templates/`, `r_wiki/`, `r_knowledge_base_pro/`, pièces jointes et corbeille sont donc hors de ces vues. Les auto-parents ne sont jamais parcourus.

**Compatibilité historique, pas nouvelle politique GTD :** pour les seules sources externes de la vue liée, le filtre préexistant sur `statut` (`5. En pause`, `8. Terminé`, `9. Abandonné`) est conservé. Il ne s’appliquait pas aux tâches locales de la page courante et ne leur est pas étendu. Ne pas l’étendre aux propriétés `gtd_statut_*` ni au nouvel Inbox/contrôle. Les anciennes recommandations de masquer une tâche parce que son projet est en pause sont remplacées ; aucune nouvelle règle de masquage GTD n’est introduite. Les vues de `✅Tasks` ne sont pas modifiées.

### Statuts Tasks : symboles qualifiés par décision

Décision de Christian du 30 novembre 2026, option B : https://discord.com/channels/1570093649499525302/1575236812933169245/1577062533809045585. Cette correspondance concerne les vues et contrôles, pas les réglages du plugin Tasks : la configuration n’a été ni consultée ni modifiée. Le caractère source est `task.status`.

- **Ouvertes, traitées exactement comme `[ ]` :** espace `[ ]` (à faire), `[/]` (en cours), `[>]` (transférée / déléguée active), `[!]` (importante), `[?]` (question), `[*]` (étoile). Avec le tag exact `#Todo`, elles alimentent la vue liée via `dv.taskList`, l’Inbox du journal sans lien et les contrôles de contexte inactif ou de lien introuvable, selon les mêmes règles de rattachement.
- **Ignorées comme terminées ou annulées :** `[x]`, `[X]`, `[-]` et toute tâche dont `task.completed` est vrai, quel que soit son symbole. Exclues partout, y compris du tableau « Statuts Tasks non qualifiés ».
- **Notes hors tâches, pas des actions :** `[I]` (idée) et `["]` (citation). Exclues de toutes ces vues, contrôles et du tableau non qualifié, comme les ignorées.
- **Tout autre symbole reste non qualifié**, par exemple `[f]`, `[<]` ou `[b]` : tableau séparé avec symbole, texte et source, sans case interactive ni constat supposant une tâche ouverte. `Blocked f` reste un repère historique non qualifié, pas une signification attribuée par les vues. Aucun autre sens n’est inventé.

Les calculs ne modifient ni la case source, ni les liens, dates ou récurrence ; les listes opérationnelles existantes de Tasks restent inchangées. **Attention au clic Dataview : cliquer une case `[/]` ou `[>]` la passe en `[x]` selon Dataview**, sans suivre nécessairement le cycle de statuts configuré dans Tasks. Pour éditer un symbole non qualifié, choisir une transition de statut ou compléter une tâche récurrente, utiliser Tasks à la source ; aucune prochaine occurrence n’est créée par ce script. Le rendu et les clics natifs n’ont pas été vus pendant cette vérification.

### Contrôles factuels

[[GTD - Contrôles#Tâches Tasks]] affiche les seuls états directs observés et les cibles introuvables. Une absence de lien n’est pas une anomalie. Tous les liens sont considérés, ainsi que l’hôte hors journal ; aucun ascendant n’est consulté. Dates et récurrence sont conservées, sans classement automatique, changement de case, masquage ou analyse LLM.

### Fleeting de support sur demande, sans seconde tâche

Le parcours réutilise `Inline-FleetingNote` et `Page-FleetingNote`, sans nouveau modèle obligatoire et sans modifier les tâches existantes lors de cette livraison.

1. Ouvrir la ligne Tasks source dans Obsidian. Ne pas sélectionner toute la tâche et ne pas la déplacer. Conserver tous ses liens, tags, dates et sa récurrence.
2. Si elle possède déjà un identifiant de bloc, le réutiliser. Sinon, sur demande, ajouter un identifiant de bloc unique à cette seule ligne, par exemple `^action-temoin`. L’identifiant est un ancrage Markdown, pas une propriété ni un statut ; il vient après les métadonnées finales Tasks. Vérifier son unicité dans la note. Aucun ancrage réel n’est créé par les tests.
3. Placer le curseur après la description/les liens existants, **avant** récurrence et dates, puis insérer le modèle Templater `Inline-FleetingNote`. Donner un alias parlant. Échap annule sans création. Le modèle crée une fleeting et insère seulement son lien au curseur ; il ne recopie pas la tâche. Vérifier qu’aucune sélection utile n’a été remplacée.
4. Ouvrir la fleeting et ajouter un lien simple de retour vers le bloc source, par exemple `Source : [[journals/2000-01-01#^action-temoin|Revenir à l’action]]`. Cette date est fictive ; utiliser le vrai chemin de la source. Ne pas intégrer la tâche par un embed ni recréer de ligne `#Todo` dans le support.
5. Écrire les détails ou preuves dans le support, sans recopier statut, dates Tasks, récurrence ni lien hiérarchique vers un projet. L’unique ligne Tasks garde l’accomplissement et les dates. Le lien task → support est un lien direct supplémentaire, pas une remontée implicite vers un projet.
6. Vérifier les deux liens dans Obsidian. Si le canal d’édition ne permet pas une retouche ciblée autorisée d’un journal, faire cette étape dans Obsidian, sans réécrire le journal par MCP ni créer une seconde tâche. `create_fleeting_note` peut préparer le contenu à la demande mais son `page_path` ne remplace pas un lien vers la ligne et n’est pas utilisé pour fabriquer une hiérarchie.

### Saisie et preuve de recette

`Bloc-NewTask` insère `- [ ] #Todo` au curseur de la note active. Le bouton Quick Task ne déplace pas cette saisie dans le journal. Les nouvelles tâches vont au journal par défaut ; une insertion locale choisie reste autorisée et sa note fournit le contexte. Le tool métier `create_task` conserve son contrat propre de création dans le journal ; ses anciens sélecteurs de projets ne qualifient pas tous les objets GTD.

Les tests Node exécutent les sources exactes avec `dv`, `app` et `tp` simulés et des données fictives : sélection directe, absence de descendants, Inbox, contrôles sans écriture, états inactifs, dates/récurrence, homonymes, déduplication, exclusions, symboles inconnus et parcours fleeting avec annulation. Les gestes manuels du support sont éprouvés en mémoire, pas exécutés sur des données privées. Les tests de caractérisation du modèle existant ne constituent pas une histoire TDD de ce modèle inchangé.

Séparer trois preuves : logique locale testée ; publication MCP relue octet pour octet ; rendu natif, clics, complétion/récurrence Tasks, navigation du lien de bloc et synchronisation mobile à valider par Christian. Aucune exécution locale ne prouve les deux dernières interfaces.
