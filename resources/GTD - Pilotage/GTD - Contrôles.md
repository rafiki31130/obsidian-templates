
[[GTD - Pilotage]] · [[GTD - Inbox]] · [[GTD - Portefeuille]] · [[GTD - Sprint]]

Tous les signalements de cohérence, par famille. Ce sont des points à examiner en revue : les contrôles ne modifient aucune fiche et ne changent aucun statut. Pour les contrôles structurels GTD ci-dessous, les modèles et journaux sont exclus ; les objets archivés ne sont pas proposés comme travail actif, mais les incohérences d'archivage d'un domaine restent signalées. Les projets et monolithes en attente (`1.en_attente`) ou en pause (`3.en_pause`) ne sont pas signalés par les contrôles structurels : ils seront revus à leur réactivation. Leurs échéances dépassées restent signalées, et leurs étapes restent contrôlées. Cette règle structurelle historique ne masque pas les tâches : la section « Tâches Tasks » examine séparément les seuls contextes directs, y compris les tâches des journaux.

## Projets

Un projet possède un domaine ou un objectif ; un projet non monolithe a une étape ; les clôtures sont cohérentes. Les liens thématiques existants sont préservés.

Sous `pages/`, hors archives, hubs et notes techniques, le rattachement minimum est **`topic` OU `parent` renseigné**. Une note avec un parent n’a pas besoin d’un Topic additionnel. **`relations` seul ne satisfait pas ce critère.** Hors `pages/`, notamment dans `fleeting/`, `bases/`, `briefings/` et `journals/`, cette obligation de rattachement minimum ne s’applique pas.

Les contrôles structurels GTD restent indépendants : un objet GTD dans `bases/` reste contrôlé pour son ascendant et ses propriétés GTD attendues. L’auto-parent GTD remplit la présence du rattachement minimum générique, mais ne valide jamais un ascendant GTD structurel. Domaine → `gtd_vision` OU `gtd_raison_detre` reste notamment inchangé.

```dataviewjs
await dv.view("r_templates/scripts/gtd-review", { section: "projets" });
```

## Étapes

Une étape a un projet parent ; une étape partagée peut être en cours dès qu'un de ses projets est actif ; les monolithes utilisent leur propre statut projet. Les liens de prédécesseurs invalides, les auto-dépendances et les cycles sont signalés ; un prédécesseur simplement non fait ne l'est pas, sauf si l'étape est déjà « À démarrer », en cours, déléguée ou en validation.

```dataviewjs
await dv.view("r_templates/scripts/gtd-review", { section: "etapes" });
```

![[GTD.Etapes.base#Dépendances]]

## Échéances

Une `gtd_echeance` strictement antérieure à aujourd'hui (date locale) sur un projet, un monolithe ou une étape est une anomalie, avec la fiche, l'échéance et les jours de retard. Les objets terminés, abandonnés ou archivés sont exclus ; le monolithe utilise son statut projet. Les projets en attente ou en pause restent contrôlés. Pas de préavis : seule l'échéance dépassée est signalée.

```dataviewjs
await dv.view("r_templates/scripts/gtd-review", { section: "echeances" });
```

## Objectifs, domaines et routines

Un domaine se rattache à une vision (`gtd_vision`) ou directement à une raison d’être (`gtd_raison_detre`) ; l’un des deux suffit. Son auto-lien et son auto-parent ne sont pas des ascendants réels. Un objectif actif est soutenu par un projet actif. Un domaine sans objectif, projet ni routine actifs est à examiner, comme un domaine archivé qui porte encore des engagements. Une routine a un domaine et, en essai ou active, une propriété `gtd_recurrence` renseignée (format RRULE ; les anciennes tâches 🔁 restent tolérées pendant la transition).

Les Topics sont transversaux et hors GTD (`type: Topic`, propriété `topic`). Leur domaine est facultatif ; un `parent` direct ou un ancien `gtd_domaine` peut être conservé. Un Topic sans domaine n’est pas une incohérence GTD. Son auto-topic n’est pas un rattachement à un domaine. Les Topics ne comptent ni dans la charge ni comme engagement actif d’un domaine.

```dataviewjs
await dv.view("r_templates/scripts/gtd-review", { section: "horizons" });
```


## Rattachements et statuts

Liens GTD inexistants ou de mauvais type, statuts GTD manquants ou inconnus : ce formalisme vise les neuf types GTD (`GTD-Tache` inclus pour ses liens et son statut `gtd_statut_tache`, sans ascendant exigé). Ce script porte les quatre contrôles impossibles à exprimer en base : cycles entre prédécesseurs, liens introuvables, type des cibles et récurrence des routines. Un projet peut avoir à la fois un domaine et un objectif. Les notes ordinaires gardent librement `parent`, `relations` et leurs anciens liens GTD ; aucun contrôle de multirattachement GTD ne leur est imposé. `topic` relève du classement transverse de [[GTD - Inbox]], pas d’un workflow GTD.

```dataviewjs
await dv.view("r_templates/scripts/gtd-review", { section: "rattachements" });
```

## Tâches Tasks

Contrôles factuels en lecture seule : tâche ouverte `#Todo` dans une fiche GTD inactive ou pointant directement vers elle, et lien interne introuvable. Les états affichés sont ceux des propriétés de la cible : projets/monolithes en attente, pause, terminés ou abandonnés ; étapes terminées ou abandonnées ; objectifs en pause, atteints ou abandonnés ; routines en pause ou abandonnées. Aucun statut n’est recopié sur la tâche.

Aucun parcours de `parent`, de `gtd_projet` ou des descendants ; aucune interprétation du texte, aucun choix du premier lien. Les dates existantes restent visibles avec le texte source. Une routine en pause conserve sa récurrence. Les contrôles ne cochent, ne déplacent, ne réattribuent, ne masquent et ne réécrivent rien.

L’absence de lien dans le journal relève uniquement de [[GTD - Inbox#Tâches du journal à trier]], pas de ces contrôles. Hors journal, la page hôte suffit, indépendamment de sa conformité documentaire. Les symboles personnalisés Tasks non qualifiés sont signalés séparément pour qualification, sans les déclarer ouverts ou clos.

![[GTD.Taches.base#En retard]]

![[GTD.Taches.base#En attente]]

Les sources sont `pages/`, `journals/`, `fleeting/`, `bases/` et `briefings/`, hors `pages/4. Archives/`, tag `#archived` et types `hub`/`Hub`. Modèles, ressources techniques, miroirs `r_*`, pièces jointes et corbeille sont exclus. Ce périmètre ne change ni les contrôles structurels précédents ni les vues opérationnelles Tasks globales. Voir [[related-tasks]] pour les limites de statut et de rendu natif.

## Notes de revue


Décision actuelle, 29 novembre 2026.

Précision de portée, 29 novembre 2026.

Dernière décision de rattachement, 29 novembre 2026.
