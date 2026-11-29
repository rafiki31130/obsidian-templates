
[[GTD - Pilotage]] · [[GTD - Portefeuille]] · [[GTD - Sprint]]

Tous les signalements de cohérence, par famille. Ce sont des points à examiner en revue : les contrôles ne modifient aucune fiche et ne changent aucun statut. Les modèles et journaux sont exclus ; les objets archivés ne sont pas proposés comme travail actif, mais les incohérences d'archivage d'un domaine restent signalées. Les projets et monolithes en attente (`1.en_attente`) ou en pause (`3.en_pause`) ne sont pas signalés : ils seront revus à leur réactivation. Leurs étapes restent contrôlées.

## Projets

Un projet possède un domaine ou un objectif ; un projet non monolithe a une étape ; les clôtures sont cohérentes. Le classement transverse `topic` est requis uniquement pour les notes de contenu sous `pages/`, hors archives, hubs et notes techniques, y compris les fiches GTD de ce périmètre. Hors `pages/`, notamment dans `fleeting/`, `bases/`, `briefings/` et `journals/`, il est facultatif et son absence n’est pas signalée. Il ne remplace pas le domaine ou l’objectif du projet.

Les contrôles structurels GTD sont indépendants de ce périmètre thématique : un objet GTD dans `bases/` reste contrôlé pour son ascendant et ses propriétés GTD attendues, même si `topic` y est facultatif. Ses cibles historiques sont préservées.

```dataviewjs
await dv.view("r_templates/scripts/gtd-review", { section: "projets" });
```

## Étapes

Une étape a un projet parent ; une étape partagée peut être en cours dès qu'un de ses projets est actif ; les monolithes utilisent leur propre statut projet. Les liens de prédécesseurs invalides, les auto-dépendances et les cycles sont signalés ; un prédécesseur simplement non fait ne l'est pas, sauf si l'étape est déjà prête, en cours, déléguée ou en validation.

```dataviewjs
await dv.view("r_templates/scripts/gtd-review", { section: "etapes" });
```

![[GTD.Etapes.base#Dépendances]]

## Objectifs, domaines et routines

Un domaine se rattache à une vision (`gtd_vision`) ou directement à une raison d’être (`gtd_raison_detre`) ; l’un des deux suffit. Son auto-lien et son auto-parent ne sont pas des ascendants réels. Un objectif actif est soutenu par un projet actif. Un domaine sans objectif, projet ni routine actifs est à examiner, comme un domaine archivé qui porte encore des engagements. Une routine a un domaine et, en essai ou active, une tâche récurrente 🔁 ouverte.

Les Topics sont transversaux et hors GTD (`type: Topic`, propriété `topic`). Leur domaine est facultatif ; un `parent` direct ou un ancien `gtd_domaine` peut être conservé. Un Topic sans domaine n’est pas une incohérence GTD. Son auto-topic n’est pas un rattachement à un domaine. Les Topics ne comptent ni dans la charge ni comme engagement actif d’un domaine.

```dataviewjs
await dv.view("r_templates/scripts/gtd-review", { section: "horizons" });
```



## Rattachements et statuts

Liens GTD inexistants ou de mauvais type, statuts GTD manquants ou inconnus : ce formalisme vise uniquement les huit types GTD. Un projet peut avoir à la fois un domaine et un objectif. Les notes ordinaires gardent librement `parent`, `relations` et leurs anciens liens GTD ; aucun contrôle de multirattachement GTD ne leur est imposé. `topic` relève du classement transverse de [[📥Inbox]], pas d’un workflow GTD.

```dataviewjs
await dv.view("r_templates/scripts/gtd-review", { section: "rattachements" });
```

## Notes de revue



Décision actuelle de Christian, 29 novembre 2026 : https://discord.com/channels/1570093649499525302/1575236812933169245/1576601081838829621

Précision de portée, 29 novembre 2026 : https://discord.com/channels/1570093649499525302/1575236812933169245/1576611348895371355
