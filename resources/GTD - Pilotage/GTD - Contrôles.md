
[[GTD - Pilotage]] · [[GTD - Portefeuille]] · [[GTD - Sprint]]

Tous les signalements de cohérence, par famille. Ce sont des points à examiner en revue : les contrôles ne modifient aucune fiche et ne changent aucun statut. Les modèles et journaux sont exclus ; les objets archivés ne sont pas proposés comme travail actif, mais les incohérences d'archivage d'un domaine restent signalées. Les projets et monolithes en attente (`1.en_attente`) ou en pause (`3.en_pause`) ne sont pas signalés : ils seront revus à leur réactivation. Leurs étapes restent contrôlées.

## Projets

Un projet possède un domaine ou un objectif ; un projet non monolithe a une étape ; les clôtures sont cohérentes. Le lien `gtd_topic` fournit un contexte documentaire indépendant du rattachement métier ; ses cibles historiques vers des domaines sont préservées.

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

Un objectif actif est soutenu par un projet actif. Un domaine sans objectif, projet ni routine actifs est à examiner, comme un domaine archivé qui porte encore des engagements. Une routine a un domaine et, en essai ou active, une tâche récurrente 🔁 ouverte.

Les Topics (`GTD-Topic`) font partie de la branche documentaire du modèle : chacun doit avoir au moins un `gtd_domaine` valide. Leur auto-lien `gtd_topic` ne suffit pas. Les Topics sans domaine valide sont signalés ici ; un Topic n'ajoute aucune charge et ne constitue pas à lui seul un engagement actif du domaine.

```dataviewjs
await dv.view("r_templates/scripts/gtd-review", { section: "horizons" });
```

![[GTD.Topics.base#Sans domaine]]


## Rattachements et statuts

Liens inexistants ou de mauvais type, statuts manquants ou inconnus. Le rattachement métier GTD unique concerne les notes ordinaires ; un projet peut avoir à la fois un domaine et un objectif. Le contexte documentaire `gtd_topic` est indépendant : il ne compte pas dans ce multirattachement et peut coexister avec `gtd_projet` ou `gtd_routine`.

```dataviewjs
await dv.view("r_templates/scripts/gtd-review", { section: "rattachements" });
```

## Notes de revue


