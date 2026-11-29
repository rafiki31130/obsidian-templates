
[[GTD - Pilotage]] · [[GTD - Portefeuille]] · [[GTD - Sprint]]

Tous les signalements de cohérence, par famille. Ce sont des points à examiner en revue : les contrôles ne modifient aucune fiche et ne changent aucun statut. Les modèles et journaux sont exclus ; les objets archivés ne sont pas proposés comme travail actif, mais les incohérences d'archivage d'un domaine restent signalées. Les projets et monolithes en attente (`1.en_attente`) ou en pause (`3.en_pause`) ne sont pas signalés : ils seront revus à leur réactivation. Leurs étapes restent contrôlées.

## Projets

Un projet possède un domaine ou un objectif ; un projet non monolithe a une étape ; les clôtures sont cohérentes. Les liens thématiques existants sont préservés.

Sous `pages/`, hors archives, hubs et notes techniques, le rattachement minimum est **`topic` OU `parent` renseigné**. Une note avec un parent n’a pas besoin d’un Topic additionnel. **`relations` seul ne satisfait pas ce critère.** Hors `pages/`, notamment dans `fleeting/`, `bases/`, `briefings/` et `journals/`, cette obligation de rattachement minimum ne s’applique pas.

Les contrôles structurels GTD restent indépendants : un objet GTD dans `bases/` reste contrôlé pour son ascendant et ses propriétés GTD attendues. L’auto-parent GTD remplit la présence du rattachement minimum générique, mais ne valide jamais un ascendant GTD structurel. Domaine → `gtd_vision` OU `gtd_raison_detre` reste notamment inchangé.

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

Dernière décision de rattachement, 29 novembre 2026 : https://discord.com/channels/1570093649499525302/1575236812933169245/1576615690066989251
