# Conventions du vault Obsidian

> Document de référence. Toute écriture manuelle ou automatisée (agent, script, outil externe) doit respecter ces conventions.
> Édition portable du modèle, préparée le 2026-12-08. Point d'entrée de migration : [[r_templates/README]]. Dossiers et constantes à adapter : [[Configuration des dossiers]].

---
## Structure du vault

```
vault/
├── pages/       ← notes libres, projets, documentations
├── journals/    ← daily notes (YYYY-MM-DD.md)
├── fleeting/    ← notes éphémères (FLT-YYYY.MM.DDThh.mm.ss[ - Titre].md)
└── r_templates/ ← modèles et ressources partagés (lecture seule)
    ├── templates/   ← templates Obsidian
    ├── templater/   ← scripts Templater
    ├── properties/  ← valeurs autorisées par propriété
    ├── resources/   ← vues globales Tasks, Bases (dont bases/ et bases_properties/)
    ├── scripts/     ← scripts de vues (Dataview)
    ├── skills/      ← instructions pour agents
    └── tests/       ← tests portables
```

### Dossier `pages/`

Toutes les notes libres et projets. Pas de sous-dossiers obligatoires — la hiérarchie est exprimée par convention de nommage ou frontmatter.

### Dossier `journals/`

Daily notes uniquement. Nommage strict : `YYYY-MM-DD.md`. **Pas de frontmatter** dans les journals — le dossier les identifie.

### Dossier `fleeting/`

Notes éphémères — captures rapides, idées, fragments à trier plus tard. Nommage : `FLT-YYYY.MM.DDThh.mm.ss - Titre.md`, ou `FLT-YYYY.MM.DDThh.mm.ss.md` sans titre ; l'horodatage garantit l'unicité. L'outil `create_fleeting_note` met le titre dans le nom, sans `aliases`. Le lanceur Templater `Inline-FleetingNote` suit la même règle : il demande un titre (vide accepté), refuse d'écraser une note existante et n'écrit pas d'alias ; `Page-FleetingNote` fournit `parent` et `topic`.

### Concept "inbox note"

L’Inbox est une **vue de tri**, [[GTD - Inbox]], pas un dossier de capture. Les actions suivies sont des fiches `GTD-Tache` sous `bases/GTD.Taches/`, jamais des lignes du journal ; les captures vont dans `pages/` ou `fleeting/`.

Sous `pages/`, hors archives, hubs et notes techniques, le rattachement minimum est **`topic` OU `parent` renseigné**. Une note avec un parent n’a pas besoin d’un Topic additionnel. **`relations` seul ne satisfait pas ce critère.** Hors `pages/`, notamment dans `fleeting/`, `bases/`, `briefings/` et `journals/`, cette obligation de rattachement minimum ne s’applique pas.

Une note ordinaire (Log, Meeting, Pensées, fleeting…) utilise librement `parent` et `relations`, sans formalisme GTD obligatoire. Préserver ses anciens liens `gtd_*`, sans migration destructive ni règle de multirattachement GTD sur ces notes. Ne pas inventer de Topic ou de parent pour faire sortir une note du tri.

Pour les huit types GTD, le rattachement structurel reste propre au type : Vision → `gtd_raison_detre` ; Domaine → `gtd_vision` **ou** `gtd_raison_detre` ; Objectif → `gtd_vision` ou `gtd_domaine` ; Projet/Monolithe → `gtd_objectif` ou `gtd_domaine` ; Étape → `gtd_projet` ; Routine → `gtd_domaine`. La raison d’être est racine.

Les contrôles structurels GTD restent indépendants : un objet GTD dans `bases/` reste contrôlé pour son ascendant et ses propriétés GTD attendues. L’auto-parent GTD remplit la présence du rattachement minimum générique, mais ne valide jamais un ascendant GTD structurel. Domaine → `gtd_vision` OU `gtd_raison_detre` reste notamment inchangé.

« À trier » réunit l’absence de `topic` **et** de `parent` dans le périmètre générique de `pages/` et, indépendamment, les objets GTD structurellement incomplets, y compris dans `bases/`. « GTD à rattacher » isole ces derniers. Le domaine d’un Topic reste facultatif. Les vues ne classent ni ne déplacent automatiquement les notes ; les filtres de [[GTD.Inbox.base]] définissent la portée effectivement sélectionnée.

Dernière décision : 29 novembre 2026.

---


## Hiérarchie des notes

Deux conventions équivalentes (choisir l'une ou l'autre par note) :

**Convention de nommage :**
```
Parent @ Enfant
Maison @ Cuisine @ Crédence
Projet Alpha @ Phase 1
```

**Frontmatter :**
```yaml
parent: "[[Nom du parent]]"
```

`parent` désigne le ou les parents directs, pas la chaîne de tous les ascendants ; `relations` reste un lien libre. Concepts propose aussi un parent direct facultatif. Exception explicite pour les huit types GTD : `parent` peut contenir le lien littéral vers soi pour le préremplissage. Ce lien d’identité n’est pas un ascendant réel et ne remplace pas les liens GTD attendus ; les autres parents sont conservés.

La base `🛠️Projets.base` affiche tous les projets groupés par statut. La vue `pages/` du vault exploite cette hiérarchie.

### Créer une page enfant sans `Parent @` dans son titre
Depuis la note parente en mode édition, lancer **Templater: Open insert template modal**, puis choisir `Script-CreateChildPage`. On peut associer un raccourci à sa commande d’insertion dans les réglages Templater. Ne pas utiliser « Créer une note à partir d’un modèle » : le lanceur s’exécute dans la source et crée lui-même l’enfant.

1. **Sans sélection**, saisir le titre ; Échap ou un titre vide annule. Le texte de la ligne du curseur n’est pas repris et aucune insertion n’est ajoutée à la source.
2. **Avec une sélection unique**, le texte entier donne le titre, sans invite de titre : caractères interdits de nom de note et contrôles remplacés par des espaces, espaces et sauts de ligne réduits, points finaux retirés. Une sélection ne donnant plus de titre, un nom réservé, des marqueurs Templater ou plusieurs sélections sont refusés sans perte. Un nom sélectionné déjà présent, même avec une autre casse, n’est pas recréé par le contrôle préalable.
3. Choisir le type par `Inline-ChoosePageType`. **Échap au titre ou au choix du type annule tout, avec ou sans sélection : aucune note ni lien créé et sélection d’origine restaurée telle quelle.** L’annulation intégrale est conservée ; le préfixage GTD ci-dessous s’applique après validation du type. La disposition est celle de `Page-DynHierarchy`, avec un unique `parent` texte au format `[[Nom de la note parente.md]]`, sans chemin. Log, Meeting et Decision reçoivent le préfixe `YYYY-MM-DD HHhmm - ` s’il manque.
4. Après le choix du type, `Script-CreateChildPage` ajoute le préfixe GTD applicable (`RE-`, `V-`, `D-`, `O-`, `P-` ou `E-`) avec ou sans sélection, sauf si le titre commence déjà par `^[A-Z]+-`. Un préfixe majuscule existant, même différent de celui du type, est conservé : `P-X` en Étape reste `P-X`. La casse est significative : `p-x` en Projet devient `P-p-x`. Routines, Topics et autres types n’obtiennent aucun préfixe GTD ; Log/Meeting/Decision gardent leur seul horodatage. Voir [[CONVENTIONS#Préfixes des noms de fiches GTD]].
5. La note est créée sous son nom final, sans ouverture anticipée. Le contrôle de doublon et le lien remplaçant la sélection utilisent ce nom final. Après la fin de l’insertion Templater, une sélection est remplacée par le lien généré par Obsidian, seulement si le contenu de la source est resté inchangé. L’enfant s’ouvre ensuite en édition, avec repositionnement du curseur Templater. Ne pas déplacer la sélection pendant l’attente de création : une autre sélection peut être effacée par l’insertion vide avant ce contrôle, limite connue et conservée. Les homonymes inter-dossiers possibles sont acceptés ; le contrôle de doublons existant n’est pas renforcé.

Le lanceur conserve le choix explicite du type ; il ne déduit plus Projet/Étape et ne crée pas de dossier projet, mais il renseigne la propriété GTD du parent selon la table de [[CONVENTIONS#Création GTD depuis une sélection]]. La sélection sert au titre, sans copie automatique dans le corps. Pour garder une case, des tags et des dates Tasks, sélectionner seulement le libellé. Les anciens lanceurs de page ou de lien enfant ont été retirés : utiliser uniquement `Script-CreateChildPage` pour une page enfant. `Ctrl+N` reste distinct.

Configuration, limites connues et touches à recréer : [[Configuration Obsidian pour reprise de r_templates]]. Mode d’emploi : [[GTD - Créer depuis la sélection]].

---


## Modèle de tâches

Décision du 13/12/2026 : une action suivie devient une **fiche de tâche**, `type: GTD-Tache`, rangée sous `bases/GTD.Taches/`. Les cases Markdown sans `#Todo` restent des checklists locales, sans statut de tâche ni rattachement.

### Fiche de tâche (`type: GTD-Tache`)

Le frontmatter de référence est `r_templates/templates/type_GTD-Tache.md` : `gtd_statut_tache`, `date` (création), `gtd_debut`, `gtd_echeance`, `gtd_fin`, `gtd_projet`, `gtd_etape`, `gtd_routine`, `topic`, `parent`, `tags`. Les modèles font foi ; ne pas créer de frontmatter à la main.

Les changements de statut passent par des **modèles de propriété simples**, `Props-Tache-Demarrer`, `Props-Tache-Terminer`, `Props-Tache-Transferer` et `Props-Tache-Annuler`, qui ne portent que le frontmatter à fusionner. Aucun script de workflow n’est créé pour les tâches. Le report se fait à la main sur `gtd_debut` ou `gtd_echeance`.

### Anciennes tâches en ligne (Tasks)

Les lignes `- [ ] #Todo …` restent lisibles et coexistent pendant la migration. Les tâches ouvertes migrent vers des fiches ; l’historique des journaux n’est pas réécrit. `Bloc-NewTask` n’insère plus de ligne `#Todo` : une case insérée reste une checklist locale. Une action suivie se crée comme note, à partir du modèle de type.

### Emplacement

`bases/GTD.Taches/`, avec la note de dossier `GTD.Taches.md` qui intègre `GTD.Taches.base`. Les tâches n’entrent ni au Portefeuille, ni au Sprint, ni dans la charge.

### Format minimal d’une fiche de tâche

```yaml
---
type: GTD-Tache
gtd_statut_tache: 1.a_faire
date: "[[YYYY-MM-DD]]"
gtd_debut:
gtd_echeance:
gtd_fin:
gtd_projet: []
gtd_etape: []
gtd_routine: []
topic: []
parent:
tags: []
---
```

Le nom de fichier porte le préfixe `T-`.

### Tags de priorité

| Tag | Sens | Limite |
|-----|------|--------|
| `#BigThree` | Priorité absolue du jour | ≤ 3 par jour |
| `#Next` | Important, pas urgent — à faire quand possible | ~10 max |

### Dates

| Propriété | Signification |
|---|---|
| `gtd_debut` | « pas avant » : date planifiée |
| `gtd_echeance` | « pas après » : échéance |
| `gtd_fin` | Date de clôture, posée par les modèles de transfert, de terminaison ou d’annulation |

Une date d’exécution fixe s’exprime en posant `gtd_debut` égale à `gtd_echeance`. Le report décale `gtd_debut` ou `gtd_echeance` sans clôturer l’action. Lors de la migration d’une ancienne ligne Tasks, `📅` devient `gtd_echeance` et `⏳` devient `gtd_debut`.

### Rattachement (si applicable)

`gtd_projet`, `gtd_etape` et `gtd_routine` reçoivent un lien vers la fiche concernée, en liste, sans hiérarchie inventée. `topic` et `parent` restent des rattachements documentaires. Une tâche sans aucun rattachement relève seulement de la vue `Inbox des tâches`. Le minimum documentaire `topic` OU `parent` de `pages/` ne s’applique pas aux fiches rangées sous `bases/`.

### Exemple complet

```yaml
---
type: GTD-Tache
gtd_statut_tache: 1.a_faire
date: "[[2026-12-13]]"
gtd_debut: 2026-05-24
gtd_echeance: 2026-05-30
gtd_projet: ["[[P-Exemple de projet]]"]
gtd_etape: []
gtd_routine: []
topic: []
parent:
tags: [Next]
---
```

Les tags de priorité restent des tags : `#BigThree` pour la priorité absolue du jour, au plus trois, `#Next` pour l’important non urgent.

### Statuts de tâche

Décision du 13/12/2026 : le statut est porté par `gtd_statut_tache`, champ dédié aux tâches, distinct des statuts projet, étape, objectif et routine. Référentiel : [[r_templates/resources/bases_properties/GTD/gtd_statut_tache/gtd_statut_tache|gtd_statut_tache]].

| Valeur | Sens | Ouverte |
|---|---|---|
| `1.a_faire` | À faire | oui |
| `2.en_cours` | En cours | oui |
| `3.en_attente` | En attente d’un tiers ou d’un événement | oui |
| `7.transfere` | Transférée à une autre personne ou équipe | non |
| `8.terminee` | Terminée | non |
| `9.annulee` | Annulée | non |

Les anciens symboles `[>]`, `[!]`, `[?]` et `[*]` ne sont pas des statuts : ils deviennent des tags ou une priorité. `[x]`, `[-]`, `[I]` et `[\"]` restent hors migration. Les symboles non qualifiés, dont `[f]`, restent hors du modèle de tâche.

### Vues de tâches et contrôles

`GTD.Taches.base` porte onze vues : `Aujourd'hui`, `Big Three`, `Next`, `En retard`, `À faire`, `Tâches actives` (toutes les tâches ouvertes, groupées par statut), `En attente`, `Planifiées`, `Inbox des tâches`, `Tâches de la page` et `Terminées récemment`. Le journal n'embarque que `Aujourd'hui`, `Big Three` et `Next`. La vue `Tâches de la page` remplace le callout `related-tasks` des fiches : elle remonte les tâches qui référencent la page par `gtd_projet`, `gtd_etape`, `gtd_routine`, `parent` ou `topic`, sans remontée indirecte.

[[GTD - Inbox#Tâches du journal à trier]] conserve la sélection documentaire de `GTD.Inbox.base` ; la vue `Inbox des tâches` de `GTD.Taches.base` la complète pour les fiches de tâche.

[[GTD - Contrôles#Tâches Tasks]] signale l’état factuel des contextes directs inactifs et les liens internes introuvables. Quatre contrôles ne sont pas exprimables dans une base : les cycles entre prédécesseurs, les liens introuvables, le type des cibles et la tâche récurrente d’une routine. Ils restent dans un script dédié, seul point de Dataview conservé par décision du 13/12/2026 ; le reste passe en base.

Les sources de tâches restent `pages/`, `journals/`, `fleeting/`, `bases/`, `briefings/`, hors `pages/4. Archives/`, tag `#archived` et types `hub`/`Hub`. Les modèles, ressources techniques, miroirs `r_*`, pièces jointes et corbeille sont exclus. Les symboles personnalisés non qualifiés restent visibles en liste séparée, sans état métier inventé.

Une fleeting de support reste possible pour une ancienne ligne de tâche en ligne : le support porte détails et preuves, avec un lien de retour vers le bloc source, sans seconde tâche. Réutiliser `Inline-FleetingNote`, sans réécrire un journal par un outil externe.

Les tests locaux sur sources exactes et données fictives, la publication et la relecture exacte, et la recette native Obsidian restent trois preuves distinctes. Rendu, clics, complétion et synchronisation entre appareils restent à valider par l’utilisateur.


---


**Images dans les tâches : cas exclu par décision.** Une ligne `#Todo` ne doit pas contenir de lien vers une image (décision du 30/11/2026). Le comportement des vues dans ce cas n'est pas spécifié et n'est pas à corriger : les tests R23/R24 (image comme rattachement, image absente signalée) sont classés hors périmètre, pas en défaut.

## Distinction tâches vs checklists

### Tâche (fiche `GTD-Tache`)

Un **élément de rappel** : quelque chose qui **doit** être fait, sous conditions (échéance, priorité, suivi). C'est une fiche `T-…` sous `bases/GTD.Taches/`, visible dans les vues de `GTD.Taches.base` (voir [[CONVENTIONS#Vues de tâches et contrôles]]). Il n'y a ni section `#Todo` ni tâche à écrire dans le journal : le journal se borne à embarquer des vues. Les lignes `- [ ] #Todo …` déjà présentes dans les notes sont un héritage lisible par `✅Tasks.md`, sans nouvelle création.

```yaml
---
type: GTD-Tache
gtd_statut_tache: 1.a_faire
gtd_echeance: 2026-06-01
gtd_projet: ["[[Projet XYZ]]"]
tags: [Next]
---
```

### Checklist locale

Une **liste de travail contextuelle** : étapes d'un projet, idées à explorer, liste de courses. N'apparaît dans aucune vue de tâches. Reste locale à la note.

```markdown
- [ ] Étape 1 du processus
- [ ] Étape 2 du processus
- [x] Étape déjà réalisée
```

### Checklists thématiques avec `#list/`

Pour les checklists réutilisables ou distribuées sur plusieurs notes, utiliser le tag `#list/Contexte`. Permet de regrouper toutes les checklists d'un même contexte depuis différentes pages.

```markdown
- [ ] Lampe frontale #list/Randonnee
- [ ] Gourde #list/Randonnee
- [ ] Perceuse #list/Bricolage
- [ ] Chevilles 8mm #list/Bricolage
```

Rechercher `#list/Bricolage` dans le vault affiche toutes les listes de ce contexte, même réparties sur plusieurs notes de projets différents.

---

## Typage des BDD

Décision du 25/11/2026. Cette section fait référence pour les objets migrés et remplace les anciennes classifications `BDD` et `gtd_type`. Les projets historiques `type: Projet` ne sont pas convertis implicitement ; leur reprise reste progressive.

### Identifiant unique

Le champ texte `type` contient `<PREFIXE>-<SousType>` : préfixe de **trois lettres majuscules**, tiret, sous-type en PascalCase sans accent. Il identifie à la fois la famille de BDD et l’objet. Exemples : `GTD-Projet`, `GTD-Etape`, `GTD-Routine`.

`type: BDD` n’est plus utilisé pour les objets migrés. `gtd_type` est supprimé des fiches, des modèles et des requêtes actives. Le type est une valeur unique. Chaque domaine est aussi systématiquement un Topic : il reste `type: GTD-Domaine` et se référence dans `topic`. Les domaines sont des cibles thématiques légitimes, pas seulement des cibles historiques tolérées ; ne pas leur ajouter un second type.

| Type | Objet |
|---|---|
| `GTD-RaisonDetre` | raison detre |
| `GTD-Vision` | vision |
| `GTD-Objectif` | objectif |
| `GTD-Domaine` | domaine |
| `GTD-Projet` | projet |
| `GTD-Etape` | etape |
| `GTD-ProjetMonolithe` | projet monolithe |
| `GTD-Routine` | routine |
| `GTD-Tache` | action suivie |

Le vault d’origine utilise aussi des familles hors noyau. Les familles personnelles (par exemple des comptes ou des recettes) ne font pas partie de ce modèle portable ; les modules optionnels Sources (`SRC-*`) et Splunk (`Splunk*`) y sont fournis et peuvent être omis. Une famille ajoutée suit le même format `<PREFIXE>-<SousType>` et son propre schéma sous `resources/bases_properties/<Schéma>/`.

Les propriétés métier sont conservées : liens `gtd_domaine`, `gtd_objectif`, `gtd_projet`, statuts `gtd_statut_*`, dates, auteurs, etc. Aucune seconde classification de BDD n’est maintenue.


### Modèles et bases

Les modèles sont la source du frontmatter. Chaque type possède un modèle complet `r_templates/templates/type_<Type>.md` ; le choix du type se fait par le modèle sélectionné.

Les bases sont centralisées sous `r_templates/resources/bases/` et filtrent la classification sur `type`, indépendamment de l’emplacement physique des fiches. Les projets monolithes restent inclus dans le portefeuille des projets et le sprint des étapes.

Chaque dossier de données possède une note Markdown du même nom, qui intègre la base correspondante. Cette note de dossier ne porte pas le type des données et n’apparaît pas dans les tableaux. Les chemins actuels choisis par l’utilisateur sont conservés ; un projet et ses étapes peuvent être rangés ensemble dans un dossier de projet sous `pages/`.

### Règles GTD et saisie

- Le formalisme GTD s’applique aux types du tableau, pas aux Topics ni aux notes ordinaires. Le type `GTD-Tache` suit le modèle de tâches décrit ci-dessus : ni ascendant GTD attendu, ni domaine, ni objectif, ni auto-parent.
- Un domaine se rattache à une vision par `gtd_vision` ou directement à une raison d’être par `gtd_raison_detre` ; les deux sont possibles. Son auto-lien et son auto-parent ne satisfont pas ce rattachement supérieur.
- Domaines et objectifs sont des liens fonctionnels, sans hiérarchie parent-enfant obligatoire.
- Un projet ou projet monolithe doit avoir au moins un domaine **ou** un objectif ; les deux sont autorisés. La revue signale l’absence des deux.
- Une étape peut être partagée entre plusieurs projets ; le lien `gtd_projet` accepte une liste.
- Une routine (`GTD-Routine`) tient le niveau d’un domaine : `gtd_domaine` obligatoire, `gtd_objectif` facultatif, `gtd_statut_routine`. Elle ne porte ni fréquence, ni échéance, ni prédécesseurs, ni statut de projet ou d’étape : sa fréquence est `gtd_recurrence` (format RRULE). Le projet ou monolithe qui l’installe se référence dans `gtd_projet` ; une routine n’est pas une étape et ne compte ni au Sprint ni dans la charge. Sa prochaine occurrence est une fiche `GTD-Tache` rattachée par `gtd_routine`, avec `gtd_debut` et `gtd_echeance` calculées depuis `gtd_recurrence` ; les anciennes lignes `#Todo 🔁` restent lues jusqu’à migration. Sa revue a lieu chaque mois au Portefeuille, sans propriété de date ni de verdict : la décision se consigne dans le journal des revues de la fiche.
- Les notes ordinaires n’ont ni lien GTD obligatoire ni règle de multirattachement GTD. Conserver leurs anciens liens sans les migrer ou supprimer au nom du formalisme. Les objets GTD gardent leurs liens propres, y compris domaine et objectif ensemble sur un projet.
- Le rattachement minimum sous `pages/`, hors archives, hubs et notes techniques, est `topic` OU `parent` renseigné ; un parent dispense de Topic additionnel. `relations` seul ne suffit pas. Hors `pages/`, ce minimum n’est pas imposé.
- Les contrôles structurels GTD restent indépendants : un objet GTD dans `bases/` reste contrôlé pour son ascendant et ses propriétés GTD attendues. L’auto-parent GTD remplit la présence du rattachement minimum générique, mais ne valide jamais un ascendant GTD structurel. Domaine → `gtd_vision` OU `gtd_raison_detre` reste notamment inchangé.
- Les critères de fin restent en texte et les dates ne changent pas. Les statuts modernes suivent le format numéro.description_snake_case défini ci-dessous.
- Le type natif Obsidian de la propriété `type` est Texte, configuré une seule fois pour le vault.
- Le corps d’une page commence par une ligne vide, après le frontmatter s’il existe. Chaque titre garde une ligne vide avant lui et une ligne prête à saisir après lui (vide, liste ou case à cocher suivant le cas).

Un outil d’écriture externe ne doit pas recréer les champs de classification supprimés.


`Deadline` reste hors GTD, comme `Topic` : une contrainte datée externe (renouvellement, contrôle, paiement), rattachée par `parent` (texte scalaire `"[[Nom exact]]"`) ou `topic`, sans statut, workflow ni contrôle structurel GTD. Elle peut porter un `gtd_domaine` facultatif pour la relier à un domaine, comme un `Topic`. Sa place dans les pages GTD est définie par les modèles et par le tableau « Vues intégrées » ci-dessous.


#### Préfixes des noms de fiches GTD

Décision du 05/12/2026. Le nom de fichier des fiches GTD porte un préfixe selon leur type :

- `RE-` : `GTD-RaisonDetre`
- `V-` : `GTD-Vision`
- `D-` : `GTD-Domaine`
- `O-` : `GTD-Objectif`
- `P-` : `GTD-Projet` et `GTD-ProjetMonolithe`
- `E-` : `GTD-Etape`
- `T-` : `GTD-Tache`

Les routines, Topics et autres types n’ont pas de préfixe. Renommer une fiche existante dans Obsidian pour que ses liens suivent ; ne jamais renommer par écriture directe de fichier. Les liens utilisent le nom préfixé, par exemple `gtd_projet: ["[[P-Exemple de projet]]"]`.

**Application dans `Script-CreateChildPage`, avec ou sans sélection :** après le choix du modèle, le basename exact `type_GTD-…` détermine le préfixe du tableau. Si le titre commence déjà par `^[A-Z]+-`, ne rien ajouter ni forcer, même si ce préfixe diffère du type : `P-X` en Étape reste `P-X`. La règle est sensible à la casse : `p-x` en Projet devient `P-p-x`. `Ma page` en Projet devient `P-Ma page`. Le contrôle de doublon et le lien de remplacement portent sur le nom final. Aucun préfixe GTD n’est ajouté aux routines, Topics, Log, Meeting, Decision ou autres types ; le fonctionnement horodaté de Log/Meeting/Decision reste inchangé. Cette règle propre au lanceur ne renomme aucune fiche existante et ne change pas les règles d’écriture par agent.

Évolution validée le 06/12/2026.


## Frontmatter

**Principe** : tout type de page est créé à partir d'un template (via le bouton de sélection de type disponible dans toute page classique, ou directement via Templater). Les templates sont la source de vérité pour le frontmatter — ne pas créer de frontmatter manuellement.

Les **valeurs autorisées** des propriétés historiques sont documentées dans `properties/`. Pour les familles de BDD codifiées, les définitions et valeurs fixes sont centralisées par schéma dans `r_templates/resources/bases_properties/`. Ne pas dupliquer ces valeurs ici : consulter les fichiers sous `properties/` pour connaître les valeurs valides par champ.

### Note projet historique (`type: Projet`)

Le type historique `Projet` n’a plus de modèle : ne pas en créer. Un nouveau projet se crée en `GTD-Projet` ou `GTD-ProjetMonolithe`. Les fiches `type: Projet` existantes restent lisibles par `🛠️Projets.base` ; leurs champs `statut` et `relations` suivent `properties/statut/`.

### Note classique (pages libres)

**Pas de formalisme GTD obligatoire.** Sous `pages/`, hors archives, hubs et notes techniques, renseigner `topic` OU `parent` ; une note déjà pourvue d’un parent n’a pas besoin de Topic additionnel. `relations` seul ne suffit pas. Hors `pages/`, cette obligation ne s’applique pas. `parent` direct, `relations`, `tags` et titre personnalisé restent libres selon le besoin. Le template `Page-DynHierarchy` est appliqué par défaut par Templater à toute nouvelle page classique. Il propose systématiquement le choix du type (même action que le bouton `button-applytype` / `Script_ApplyType`) : les propriétés du template `type_*` choisi sont fusionnées avec `parent:` dans un frontmatter unique. Échap = page sans type.


### Journal (`journals/YYYY-MM-DD.md`)

**Aucun frontmatter.** Le dossier `journals/` identifie suffisamment le type.

### Archivage

Appliquer le template `Props-Archived` (ajoute `tags: [archived]` en frontmatter). Cela masque la note des vues actives sans la supprimer.

### Rattachement au journal

Bouton `button-addjournal` (« Add to journal », présent sur les pages enfant via `Page-DynHierarchy`) : applique le template `Props-AddToJournal`, qui ajoute `date: "[[YYYY-MM-DD]]"` (date du jour) en frontmatter.

### Templates de type (`type_*`)
Un template `templates/type_<Type>.md` par type ; sa fiche décrit les mêmes propriétés et le même corps (les deux restent alignés). Les types codifiés GTD (et ceux d’une famille optionnelle ajoutée) sont documentés sous `r_templates/resources/bases_properties/<Schéma>/type/` ; les types hors de ces familles, dont `Topic`, restent sous `properties/type/`. Principe : **structurer juste assez**. Chaque type ne porte que les propriétés qui servent une vue ou une recherche :

- `topic:` liste de liens vers des fiches `Topic` ou `GTD-Domaine` jouant aussi ce rôle. Sous `pages/`, hors archives, hubs et notes techniques, le minimum est `topic` OU `parent` ; un parent dispense de Topic additionnel et `relations` seul ne suffit pas. Hors `pages/`, cette obligation ne s’applique pas ; définition unique : [[r_templates/resources/bases_properties/Commun/topic|topic]] ;
- `parent:` lien direct facultatif vers le projet, dossier logique, système ou application de rattachement ; ne pas recopier une chaîne d’ascendants. Proposé sur Changement, Deadline, Decision, Documentation, Concepts, EntretienTech, Etude, Idee, Incident, Learning, Log, Meeting, Memento, Procedure, Projet, Reference et Scratch. Les types autonomes (Briefing, Journal, Pensées, Person et Topic) ne proposent pas ce champ par défaut ; il peut être renseigné si la note est explicitement créée comme enfant. La création ordinaire ne reprend jamais automatiquement la page active ; elle conserve la convention `Parent @ Enfant`.
- `date: "[[YYYY-MM-DD]]"` (lien vers le journal du jour) sur les types datés : Briefing, Changement, Decision, EntretienTech, Incident, Journal, Log, Meeting, Pensées, Scratch ;
- `person:` (liens) seulement là où il y a des interlocuteurs : Meeting, EntretienTech (et Person, qui se référence elle-même) ;
- propriétés propres : Deadline (`next_due`, `recurrence`, `notice_days`, `action`), Projet historique (`statut`, `relations`), Learning (`rating` de 1 à 7), Person (`Anniversaire`).

**Ordre canonique du frontmatter.** Le modèle de référence est `type_Log` : le rattachement et le contexte en tête, les liens GTD et les tags en fin. Ordre : 1. `parent` ; 2. `type` ; 3. `date`, `time` ; 4. `topic` ; 5. `person`, `rating` ; 6. propriétés propres au type, dans leur ordre actuel (`next_due`, `recurrence`, `relations`, `statut`, `external reference`…) ; 7. `gtd_domaine`, `gtd_projet`, `gtd_etape`, `gtd_routine` ; 8. `tags`, `aliases`. On ne réordonne que les clés : ni valeur ni présence de clé ne changent (un `parent` absent d’un template reste absent), et `time` suit immédiatement `date`. L’ordre s’applique à tous les `type_*` hors schémas codifiés : les `type_GTD-*` et `type_SRC-*` gardent l’ordre de leur schéma (décision séparée si l’on veut `parent` avant `type` sur les GTD). Il vaut à la création de la page ; `Script_ApplyType` conserve l’ordre des clés d’une page déjà typée. Contrôle : créer une page de chaque type ; les valeurs Templater (`{{date}}`, `{{time}}`) sont toujours rendues.

Les templates `type_*` sont rendus par Templater (`tp.file.include`) avant fusion : ils peuvent donc contenir du code Templater. `type_Log`, `type_Meeting` et `type_Decision` ne portent pas de code de renommage : après le frontmatter, ils appellent l’include commun `templater/Inc-TimestampRename.md` par `<%* await tp.file.include("[[Inc-TimestampRename]]") -%>`. Cet include renomme la page en `YYYY-MM-DD HHhmm - ` (format Templater `HH[h]mm`), sans prompt de nommage ni reprise de l’ancien titre ; le suffixe reste vide, à compléter manuellement. Le parent éventuel du titre (`Parent @ …`) est conservé en propriété ; une page déjà horodatée n’est pas renommée (test sur le titre complet et sur la partie après `@`, suffixe vide admis) ; une Notice signale un échec. Le bloc de l’include se ferme par `-%>` sans retour à la ligne parasite et l’appel se place après le frontmatter, pour qu’Obsidian lise les propriétés. Ne pas dupliquer cette logique dans un autre template : l’appeler. `Script-CreateChildPage` crée directement la note avec le titre sélectionné ou saisi après l’horodatage. Ces templates s’appliquent via *Définir le type* ou à la création de page, pas via l’insertion de modèle du plugin de base. Un nouveau modèle ne porte pas de code Templater ; s’il en faut, il commence par une garde qui lève une erreur quand la page est sous `r_templates/`, car Templater exécute aussi les fichiers neufs reçus par synchronisation. L’include porte la même garde, et `type_Decision` aussi, dans le bloc de son appel.

Le corps éventuel du template (sections à remplir, vues intégrées) est placé par `Page-DynHierarchy` en bas de page, avant `## Notes` (ajouté seulement si le corps n’a ni `## Notes` ni `## Notes et artéfacts`), curseur sous la première section à remplir ; `Script_ApplyType` l’ajoute en fin de page après fusion du frontmatter, sans l’insérer au curseur ni dupliquer le corps existant.

Le script Templater `Script_GenerateTypeTemplates` crée `type_<Type>.md` pour chaque valeur de `type:` du vault qui n’a pas encore de template (aucun template existant n’est écrasé), dans le dossier du plugin de base « Modèles » (`templates/`). Contenu de départ minimal, à personnaliser : `type` (text) et `topic` (liens, multitext).


### Vues intégrées (Bases)

Comme dans le système de Kepano, les pages affichent les notes connexes par des vues Bases intégrées. Une vue précise s'intègre avec `![[Fichier.base#Nom de la vue]]` ; sans `#`, c'est la première vue. Dans ces vues, `this` désigne la page qui intègre la base. Les intégrations ci-dessous décrivent les modèles ; les fiches existantes ne sont migrées que sur liste validée.

| Base | Vue | Contenu | Intégrée dans |
|------|-----|---------|---------------|
| `Relations.base` | *All* (défaut) | notes pointant vers la page par les propriétés relationnelles, dont `parent`, `topic`, `relations`, `person`, `date` et les liens `gtd_*` ; fiche courante exclue | hub (dossiers de bases), Person (Liens), journal du jour ; accès historique conservé |
| `Relations.base` | *Meetings* | Meeting et EntretienTech, tri date décroissante ; vue réutilisée telle quelle | Person (Rencontres), Topic, Domaine ; fiches Projet, ProjetMonolithe et Étape créées avant la vue *Journal par type* |
| `Relations.base` | *Logs* | Log seul, tri date décroissante | Routine ; fiches Projet, ProjetMonolithe et Étape créées avant la vue *Journal par type* |
| `Relations.base` | *Réflexions* | Pensées | RaisonDetre, Vision, Domaine |
| `Relations.base` | *Knowledge* | Concepts, Documentation, Procedure, Reference, Memento, Etude, Learning | Topic et Domaine, sous le titre Connaissances |
| `Relations.base` | *Ops* | Incident, Changement et Log ; vue historique conservée | Topic uniquement ; pas de seconde vue Logs sur Topic |
| `Relations.base` | *Notes liées* | reste des supports, notes sans type comprises ; exclut seulement Meeting, EntretienTech et Log (déjà couverts par leurs vues), tout type commençant par `GTD` et Person ; plus de liste énumérée de types à maintenir | Topic et types GTD hors Projet, ProjetMonolithe et Étape ; fiches de ces trois types créées avant le Journal |
| `Relations.base` | *Journal par type* | éléments horodatés (Log, Meeting, EntretienTech, Decision, Incident, Changement, Briefing, Journal), groupés par type, tri `date`, `time`, nom décroissants ; archives comprises | Projet, ProjetMonolithe, Étape |
| `Relations.base` | *Journal chronologique* | mêmes éléments sans groupe, type en première colonne | par le sélecteur de la vue du Journal |
| `Relations.base` | *Notes liées hors journal* | *Notes liées* sans les types du Journal ni les pages de `journals/`, sans groupe, tri date de création décroissante | Projet, ProjetMonolithe, Étape |
| `Relations.base` | *Projects* | projets historiques Projet et Project | accès conservé via le sélecteur, pas le socle GTD |
| `Deadlines.base` | *Rattachées à la page* | Deadline dont `parent` OU `topic` contient le lien exact de la page, tri `next_due` | Topic, Objectif, Projet, ProjetMonolithe, Étape, Routine ; rattachement direct seulement |
| `Deadlines.base` | *Rattachées au domaine* | même sélection OU `gtd_domaine` facultatif de la Deadline, tri `next_due` | Domaine |
| `Deadlines.base` | *Topic*, *All*, *À venir* | vues historiques conservées ; Topic reste limité à `topic`, À venir applique le préavis | accès existants et sélecteur ; pas le nouveau défaut des Topics |
| `GTD.Visions.base` | *Visions de la raison d'être* | lien direct `gtd_raison_detre` | RaisonDetre |
| `GTD.Domaines.base` | *Domaines de la raison d'être*, *Domaines de la vision* | domaines directement liés, sans remontée indirecte | RaisonDetre, Vision |
| `GTD.Objectifs.base` | *Objectifs de la vision* | objectifs directement liés à la vision, tous états selon le filtre historique | Vision |
| `GTD.Objectifs.base` | *Objectifs actifs du domaine* | objectif `2.actif`, lien direct `gtd_domaine`, hors archives | Domaine ; Objectifs du domaine reste accessible pour les autres états |
| `GTD.Projets.base` | *Projets de l'objectif* | projets et monolithes contributifs par `gtd_objectif`, états historiques conservés | Objectif |
| `GTD.Projets.base` | *Projets engagés du domaine* | Projet ou ProjetMonolithe en `2.actif`, lien exact `gtd_domaine` OU `topic` ; les deux colonnes sont visibles, hors archives | Domaine ; Projets du domaine reste accessible pour les autres états |
| `GTD.Etapes.base` | *Étapes du projet - tableau* | étapes rattachées au projet, tableau groupé par statut ; avancement et validation restent distincts ; le kanban *Étapes du projet* reste au sélecteur | Projet seulement, jamais ProjetMonolithe |
| `GTD.Etapes.base` | *Successeurs directs* | Étape ou ProjetMonolithe non clos, non archivé, dont `gtd_predecesseurs` cite la page ; hors soi | Étape et ProjetMonolithe ; information de contexte, pas une alerte |
| `GTD.Taches.base` | *Tâches de la page* | fiches `GTD-Tache` référençant la page par `gtd_domaine`, `gtd_projet`, `gtd_etape`, `gtd_routine`, `parent` ou `topic`, tri `gtd_echeance` | Domaine, Projet, ProjetMonolithe, Étape et Routine ; rattachement direct, sans remontée indirecte |
| `GTD.Taches.base` | *Tâches actives (tout)* | toutes les fiches ouvertes (`1.a_faire`, `2.en_cours`, `3.en_attente`), toutes colonnes dont le parent proche et les champs de rattachement éditables, tri statut puis `gtd_echeance` | note de dossier `GTD.Taches` ; vue de travail exhaustive |
| `GTD.Taches.base` | *Aujourd'hui*, *En retard*, *À faire*, *En attente*, *Inbox des tâches*, *Terminées récemment* | sélections d'état sur `gtd_statut_tache` et les dates | note de dossier `GTD.Taches`, Inbox et contrôles |
| `GTD.Routines.base` | *Routines entretenues du domaine* | routine `1.en_essai` ou `2.active`, lien direct `gtd_domaine`, hors archives | Domaine ; Routines du domaine reste accessible pour les pauses et Revue mensuelle reste inchangée |
| `GTD.Topics.base` | *Topics du domaine* | parent direct OU domaine facultatif, hors soi | Domaine, en référence |

Dans les vues du Journal, un élément sans `time` (Incident, Changement, Briefing, anciens Logs) se classe après ceux du même jour qui en ont un. Le bouton d’ajout de ces vues préremplit `parent` et `type: Log` (mesuré sous Obsidian 1.16.2) : changer le type au besoin.

La liste des types horodatés est écrite dans *Journal par type*, *Journal chronologique* et *Notes liées hors journal* : ces trois vues se modifient ensemble (`tests/fiches-gtd.test.cjs` les compare).

**Callouts minimaux des modèles.** Les bases de travail et les liens de contexte des horizons sont dans un callout `[!abstract]+`, les Deadlines et successeurs dans `[!info]+`, les références (Journal, Meetings, Logs, Connaissances, Ops, Réflexions, Notes liées et Topics liés) dans `[!note]+`. Toutes les vues sont en callouts dépliés par défaut (`+`), y compris les références. Les callouts de rappel, qui ne contiennent pas de vue, restent repliés (`-`). Chaque intégration a son titre. Ce choix ne modifie pas les sections d’édition. Aucune réorganisation supplémentaire n’est prévue pour la mise en page ou les vues vides.

**Une seule liste dynamique de tâches.** Cible : Projet, ProjetMonolithe, Étape et Routine embarquent la vue `Tâches de la page` de `GTD.Taches.base` dans un callout `[!success]+`. Les modèles existants gardent provisoirement `related-tasks` jusqu'à la bascule de leurs fiches, décidée au lot des vues. Le bloc Tasks brut du modèle Étape reste retiré. La routine garde sa tâche récurrente à la source et son bloc Réalisation inchangé, sans seconde liste. Les horizons, domaines, objectifs et Topics n'ont pas de liste de tâches par défaut.

`Page-DynHierarchy` n'ajoute pas de deuxième liste aux dix modèles GTD/Topic. Le repli historique des autres types subsiste seulement si leur corps n'a pas déjà `related-tasks`. `Script_ApplyType` ajoute le corps sur une page neuve ; lorsqu'un même type GTD/Topic a déjà un corps, il le conserve plutôt que d'effectuer une migration implicite ou de recopier ses vues. `parent` reste un texte scalaire ; un parent réel est préservé, une ancienne liste singleton est normalisée, plusieurs parents interrompent l'application sans choix arbitraire.

Les nouvelles vues sont directes, sans `this.<propriété>` ni lecture transitive : seul le chemin du contexte sert à construire son lien exact. Elles ne fusionnent jamais Deadline, `gtd_echeance` et dates Tasks. Les vues historiques conservent leurs filtres antérieurs, qui ne signifient pas toutes « actif » et ne garantissent pas toutes l'exclusion des archives. Les notes existantes, leurs tâches et leurs rattachements ne changent pas avec cette livraison.

Décisions du 1er décembre 2026, avec une précision ultérieure : Meetings est réutilisée telle quelle, EntretienTech inclus, sur Person et sur Topic, Domaine, Projet, ProjetMonolithe et Étape. Aucune vue Réunions séparée n'est conservée. Notes liées exclut aussi EntretienTech, déjà couvert par Meetings. Depuis les vues du Journal, les nouvelles fiches Projet, ProjetMonolithe et Étape n’intègrent plus Meetings, Logs ni Notes liées ; les autres pages et les fiches existantes les gardent.

**Ordre des vues Domaine et Topic.** Le callout Deadlines est la première vue de la page, après le rappel et le contenu manuel initial nécessaire, avant toute autre vue. Le bloc est déplacé à l'identique, sans réordonner les sections manuelles. Décision du 2 décembre 2026.

**Pré-remplissage à la création dans les vues contextualisées (`this.file`).** Toute vue Bases filtrée sur la page courante inclut une clause autonome sans `list(...)` ni `||` composé, de la forme `<propriété>.contains(link(this.file.name))`, placée dans un bloc `or:` aux côtés du prédicat d'affichage existant. Cet ajout est neutre sur les résultats affichés, mais permet au bouton d'ajout natif d'Obsidian Bases de pré-remplir automatiquement la propriété lors de la création d'une note depuis la vue : propriété GTD univoque pour une vue dédiée (`gtd_domaine`, `gtd_projet`, `gtd_objectif`, `gtd_vision`, `gtd_raison_detre`, `gtd_predecesseurs`, `topic`), ou `parent` pour une vue polymorphe (`Tâches de la page`, `Relations.base`, `Deadlines.base#Rattachées à la page`, `Splunk.base`). Pré-remplir `parent` évite les notes orphelines et permet de reporter la valeur vers un champ GTD par glisser-déposer. Décision du 13 décembre 2026.


### Pastilles de statut dans les vues tableau

Pour lire l’état d’une liste d’un coup d’œil sans perdre l’édition en cellule, chaque propriété de statut a une **formule** qui ne renvoie que l’emoji de sa famille (chaîne vide si la propriété est vide) : `formula.statut_projet`, `statut_etape`, `statut_objectif`, `statut_routine`, `statut_tache` et `statut_source` (propriété `DB_SRC_statut`). Le CSS ne peut pas lire la valeur d’une cellule Bases, d’où la formule. Elle se fonde sur le **préfixe numérique** (`startsWith("2.")`…), pas sur le libellé, pour rester valable à l’ajout d’une valeur ; le sens d’un numéro dépend de la propriété, d’où une formule par propriété.

Dans chaque vue **tableau** qui affiche un statut, la colonne formule est insérée juste avant la propriété d’origine, qui reste affichée et modifiable. `displayName` de la formule : une espace (colonne sans titre) ; largeur courte (`40` dans `columnSize` de chaque vue concernée). Filtres, `groupBy` et colonnes Kanban restent sur la vraie propriété. Une clé de `columnSize` n’apparaît qu’une fois par vue (Obsidian refuse le fichier sinon) et une largeur négative est invalide. Bases concernées : `GTD.Projets`, `GTD.ProjetsMonolithes`, `GTD.Etapes`, `GTD.Objectifs`, `GTD.Routines`, `GTD.Taches` et `Sources`. Fiches des formules : `bases_properties/GTD/formula.statut_*.md` et `bases_properties/SRC/formula.statut_source.md`.

| Famille d’état | Emoji | Exemples |
|---|---|---|
| Cadrage | 🟣 | `0.cadrage_agent` |
| En attente, proposé, à l’essai | 🟡 | `1.en_attente`, `1.propose`, `1.en_essai` |
| Pas commencé | ⚪ | `2.a_demarrer`, `1.a_faire`, `1.a_consulter` |
| Actif, en cours | 🟢 | `2.actif`, `3.en_cours`, `2.active` |
| Pause, attente externe, validation | 🟠 | `3.en_pause`, `3.en_attente`, `7.validation` |
| Bloqué | 🔴 | `4.bloque`, `4.bloquee` |
| Délégation agent | 🤖 | `5.delegation_agent` |
| Délégué, transféré, référence | 🔵 | `6.delegue`, `7.transfere`, `3.reference` |
| Fait | ✅ | `8.termine`, `8.terminee`, `8.atteint` |
| Abandonné, annulé | ⚫ | `9.*` |

### Blocs d’affichage : Bases plutôt que DataviewJS

Les blocs réutilisables intègrent des vues Bases (plus rapides, éditables) au lieu de vues DataviewJS : `Bloc-ChildPages` insère un callout « Notes liées » (`Relations.base#Notes liées`) ; `Bloc-RelatedProjects` un callout « Projets liés » (`GTD.Projets.base#Projets du domaine`). `Page-FleetingNote` n’est pas modifié. `Page-Journal` s’organise en sections « Notes du jour », « Logs » et « Tasks », chaque vue dans un callout typé et repliable : Logs, Réunions, Réflexions et Tâches réalisées (via `Relations.base` et `GTD.Taches.base`), puis Aujourd’hui, Big Three, Next et Étapes ; les rubriques personnelles (« Better me », bouton add-log) sont retirées. Une vue embarquée dans un callout garde le préfixe `> ` sur chaque ligne. Les anciens scripts DataviewJS `child-pages` et `related-projects` sont supprimés.

### Indentation YAML des bases

Les fichiers `.base` suivent le format qu’écrit Obsidian : les listes sont **indentées sous leur clé** (`groupOrder:` puis ses éléments à +2 espaces, de même pour `filters:`/`and:`). Adopter ce format dans le dépôt évite des diffs de forme à chaque synchronisation avec le vault. `GTD.Inbox.base` exclut en outre `type == "Person"` de toutes ses vues : une fiche Person n’est pas un élément à trier.

### Pages Topic (`Script_CreateTopicPages`)

Le script Templater `Script_CreateTopicPages` relève toutes les valeurs de la propriété `topic:` du vault, puis :
- crée dans `pages/` une page `type: Topic` (template `type_Topic`) pour chaque Topic sans page. Un Topic dont le lien `[[Topic]]` se résout déjà vers un fichier, où qu'il soit, n'est pas recréé ;
- convertit en liens les valeurs écrites en texte brut (`topic: Vehicules` → `topic: "[[Vehicules]]"`).

Aucune page existante n'est écrasée ; les dossiers de templates sont ignorés.

---

## Plan, journal et décisions

Deux formes de fiche Projet, ProjetMonolithe et Étape coexistent. Les titres présents dans la note disent laquelle, pas sa date.

**Nouvelle fiche.**

- `## Quoi / Pourquoi`, puis `### Critères de fin / hypothèses` : le résultat visé.
- `## État`, puis `### Notes rapides / Blocages` : où on en est et ce qui bloque.
- `### Plan` : la route. Checklist locale ordonnée, détails en sous-cases indentées. Le plan se met à jour, il ne s'empile pas. Les vues de tâches et d'échéances suivent sous `#### Lots, tâches et échéances`, puis, sur un projet seulement, les étapes en tableau.
- `### Journal` : vue *Journal par type* des notes horodatées rattachées (Log, Meeting, Decision…), puis les notes liées.
- `## Notes et artéfacts` : texte libre, références et liens vers les livrables.
- **Décision** : une note `Decision` rattachée par `parent`. Une décision remplacée est conservée et renvoie à la nouvelle.

**Ancienne fiche** (décision du 18/12/2026, toujours valable pour elle).

- `## Objectifs` (étapes seulement, entre `## Blocage` et `## Plan`) : le résultat visé par l'étape et ses critères de fin, en quelques lignes.
- `## Plan` (ancien `## To-dos` des étapes créées avant le 18/12/2026) : la route.
- `## Journal` : ce qui s'est passé. Entrées `### <date> : <objet>`, ordre antichronologique.
- `## Décisions` : ce qui est tranché. Une ligne par décision, `- YYYY-MM-DD : <décision> — <raison en une phrase>`, la plus récente en tête de section. Une décision remplacée est barrée et renvoie à la nouvelle, jamais supprimée. Une entrée de journal qui contient une décision la remonte en une ligne ici ; le journal garde le détail.

---

## Écrire par un agent (fichiers, ligne de commande ou API)

Décision du 05/12/2026. Un agent qui écrit dans les fichiers du vault, par la ligne de commande Obsidian ou par une API les applique lui-même ; une écriture externe n’exécute pas Templater :

- **Création** : partir de `r_templates/templates/type_<Type>.md` (types GTD, Topic, Deadline) en remplaçant seulement `{{title}}`. Vérifier l'absence du fichier avant de créer et ne jamais écraser une note existante. Une étape va dans le dossier de son projet s'il existe, sinon dans `pages/1. Projets/` ; les autres types suivent la structure de `pages/` décrite ici.
- **Liens** : `parent` est un texte scalaire `"[[Nom]]"`, jamais une liste. Les autres liens structurants (`gtd_projet`, `gtd_predecesseurs`, `topic`, etc.) sont des listes de `"[[Nom]]"`, sans `.md`, avec le chemin `[[dossier/Nom]]` seulement si le nom est ambigu.
- **Types liés** : chaque lien vise le type attendu par le modèle, par exemple `gtd_projet` vers un `GTD-Projet` ou un `GTD-ProjetMonolithe`, `gtd_predecesseurs` vers une `GTD-Etape`.
- **Statuts** : utiliser une valeur exacte du catalogue `r_templates/resources/bases_properties/GTD/<propriété>/` (`gtd_statut_projet`, `gtd_statut_etape`, `gtd_statut_routine`, `gtd_statut_objectif`, `gtd_statut_tache`). Toute autre valeur est une erreur.
- **Tâches** : respecter la section « Modèle de tâches » ; une tâche hors de ce format est invisible pour les vues.
- **Modification** : relire la note juste avant d'écrire, ne changer que la partie visée et préserver frontmatter, corps et vues intégrées. Ne pas remplacer une section entière qui contient des vues. Sur une nouvelle fiche, ne remplacer ni `## État` (qui contient le Plan et le Journal) ni `### Plan` (qui contient les tâches et les échéances) ; sur une ancienne, attention à `## Plan` (ou `## To-dos`) d'une étape.
- **Zones interdites** : ne jamais écrire dans `.obsidian/`, `.git/` ni `.trash/` ; ne pas lire ni modifier une note taguée `confidentiel`.
- **Jalon, nouvelle fiche** : une note `Log` rattachée. Une entrée écrite dans la fiche prend un titre `####` sous `### Journal`, car `###` fermerait la section.
- **Jalon, ancienne fiche** : ordre antichronologique. Chaque nouvelle entrée `### <date> : <objet>` se place en tête de `## Journal`. Les journaux antérieurs au 05/12/2026 gardent leur ordre d'origine.
- **État ou blocage** : `### Notes rapides / Blocages` sur une nouvelle fiche ; `## État actuel` ou `## Blocage` sur une ancienne.
- **Livrable** : un lien dans `## Notes et artéfacts` sur une nouvelle fiche ; `## Livrables`, si elle existe, sur une ancienne.
- **Point nouveau** : il devient une sous-case sous la bonne ligne du plan, pas une nouvelle page. Sur une nouvelle fiche, modifier la ligne visée ou insérer en tête de `### Plan` (`prepend`) : un `append` écrirait sous les vues. Page de détail seulement si le sujet le justifie, liée depuis sa case. Voir [[CONVENTIONS#Plan, journal et décisions]].
- **Fin d'une étape de travail** : cocher le Plan et proposer une à trois décisions. N'enregistrer que ce que l'utilisateur a validé : note `Decision` sur une nouvelle fiche, ligne dans `## Décisions` sur une ancienne.
- **Reprise** : lire le plan et les décisions avant toute autre action (notes `Decision` rattachées, ou `## Décisions`).

Les dossiers cités ici (`pages/1. Projets/`, `.obsidian/`, `.trash/`) et le tag `confidentiel` sont des constantes du modèle : voir [[Configuration des dossiers]].

---

## Ressources clés

- `r_templates/resources/✅Tasks.md` : vue globale des anciennes lignes `#Todo` ; les actions suivies vivent dans `bases/GTD.Taches/` et `r_templates/resources/bases/GTD.Taches.base`.
- `r_templates/resources/bases/🛠️Projets.base` : base des projets historiques ; les projets modernes utilisent `GTD.Projets.base` et les modèles `type_GTD-*.md`.
- `r_templates/resources/GTD - Pilotage/GTD - Inbox.md` : tri quotidien des notes, avec `r_templates/resources/bases/GTD.Inbox.base` ; ce n'est pas un dossier de capture.
- `Props-Archived.md` : archivage ; `Props-AddToJournal.md` : lien vers le journal du jour.
- `Script_GenerateTypeTemplates.md` : génération des modèles de types manquants.
- `Relations.base` : notes connexes ; `Deadlines.base` : échéances.
- `Script_CreateTopicPages.md` : création des pages Topic manquantes et conversion des valeurs en liens.
- `Page-Journal.md` : modèle du journal quotidien.
- `properties/type/` : types historiques ; `r_templates/resources/bases_properties/` : schémas et types modernes.
- `README.md` : point d’entrée de migration ; `resources/Configuration des dossiers.md` : dossiers et constantes codés dans les scripts et les bases ; `resources/Configuration Obsidian pour reprise de r_templates.md` : plugins et réglages.


## Pages de pilotage GTD

Les pages sont regroupées dans `r_templates/resources/GTD - Pilotage/` ; la note `GTD - Pilotage.md` sert de note de dossier et de point d’entrée. Chaque page a un rôle unique : [[GTD - OnePager]] pour lire, [[GTD - Sprint]] et [[GTD - Portefeuille]] pour décider, [[GTD - Contrôles]] pour le détail des signalements. [[GTD - Portefeuille]] contient le kanban des projets (revue mensuelle), [[GTD - Sprint]] le kanban des étapes et monolithes liés à un projet actif (revue hebdomadaire). Le regroupement est fait sur les propriétés de statut éditables afin que le déplacement d’une carte mette à jour la fiche. Un agent qui accompagne ces revues suit `r_templates/skills/gtd-revues/SKILL.md`.

Le Portefeuille intègre aussi la vue `Revue mensuelle` de `GTD.Routines.base` (routines non abandonnées, groupées par domaine). Les contrôles des routines (domaine, tâche récurrente ouverte) figurent dans [[GTD - Contrôles#Objectifs, domaines et routines]] ; une routine en essai ou active compte comme engagement de son domaine.

Les bases restent centralisées dans `r_templates/resources/bases/`. Les vues de tableau antérieures restent disponibles avec le suffixe « - tableau ». Les projets monolithes participent aux deux kanbans ; une étape partagée figure une seule fois au sprint et reste éligible si au moins un parent est actif.

Charge : un seul nombre, projets et monolithes engagés plus étapes en charge ; un monolithe compte une fois, comme projet. Seuil d’alerte unique, 10 par défaut, réglé par la propriété `seuil_charge_gtd` de `GTD - Pilotage.md` (mode d’emploi : [[GTD - Régler le seuil d'alerte]]). Les dépassements sont signalés ; aucune limite ni transition de statut n’est appliquée automatiquement.

[[GTD - Contrôles]] regroupe sur une seule page les quatre familles de signalements (projets, étapes, objectifs, domaines et routines, rattachements et statuts) et utilise la vue Dataview en lecture seule `r_templates/scripts/gtd-review.js`. Le typage repose sur `type`, les rattachements sur les liens GTD explicites, et les objets archivés sont exclus du travail actif. Le contrôle des liens utilise la résolution de liens d’Obsidian, y compris les étapes partagées. Pour les seuls contrôles structurels GTD, les modèles et journaux ne sont pas considérés comme des données à contrôler. La section distincte « Tâches Tasks » examine aussi les lignes des journaux, seulement par leurs liens directs, sans modifier ces contrôles structurels.


Une `gtd_echeance` strictement antérieure à aujourd'hui (date locale) est signalée dans [[GTD - Contrôles]] pour un projet, monolithe ou étape non terminé ni abandonné et non archivé, avec la fiche, l'échéance et les jours de retard. Le monolithe utilise son statut projet ; les projets en attente ou en pause restent concernés par ce seul contrôle de date. Les objectifs, les préavis et les fiches `Deadline` sont hors de ce signalement.

## Fiches de propriétés des bases

Le catalogue est [[r_templates/resources/bases_properties/bases_properties|Schémas de propriétés]]. Organisation par **schéma général** : `Commun` et `GTD` dans ce modèle, plus `SRC` pour le module optionnel Sources ; une autre famille ajoute son propre schéma. Une propriété est définie une seule fois dans son schéma ; les bases et modèles qui l’utilisent s’y réfèrent. Les champs génériques sont définis dans `Commun`. Les fiches de types des familles codifiées sont centralisées dans le catalogue du schéma, sans copie parallèle dans `properties/type/` ; les types historiques hors BDD restent dans leur registre existant.

Une propriété sans pages enfants est une fiche directe `<Schéma>/<propriété>.md`. Un dossier `<Schéma>/<propriété>/` avec une note du même nom n’existe que lorsqu’il contient des pages enfants de valeurs fixes prévues par le schéma (types d’objets, statuts, supports de source). Aucun dossier supplémentaire n’est créé pour une simple fiche feuille.

Un sous-dossier propre à une base ne doit être créé qu’en présence d’une véritable extension spécifique non couverte par le schéma général. Une variante de formule d’affichage se documente dans la fiche commune de cette formule et ne justifie pas plusieurs définitions de la même propriété.

**Confidentialité : ne jamais créer de pages de valeurs propres à l’utilisateur.** Cela couvre notamment les comptes, catégories personnelles, moyens de paiement, personnes, libellés et autres valeurs relevées dans les données. Ne pas les collecter pour produire des exemples, listes observées ou suggestions dans les ressources. Les définitions structurelles des champs sont conservées ; leurs valeurs privées restent uniquement dans les données et réglages concernés.

Les pages de valeurs autorisées reproduisent le modèle existant : propriété et valeur fixe dans le frontmatter, puis définition. Les formules et propriétés de fichier sont en lecture seule. Le typage natif Obsidian reste un réglage global du vault ; la documentation ne le modifie pas.


## Format des statuts modernes

Les propriétés de statut modernes suivent `^\d+\.(?<description>[a-z_]+)$` : numéro, point littéral, description en minuscules sans accent avec underscores entre les mots. Exemples : `2.actif`, `3.en_cours`, `1.a_consulter`. Les clés de propriété restent inchangées.

Cette convention s’applique aux statuts GTD et à ceux des familles optionnelles, dans les données, modèles, fiches de valeurs, vues, kanbans et contrôles. Les champs historiques `statut` et `status` (ancien workflow) ainsi que `r_templates/properties/statut/` restent inchangés. Les champs métier privés qui ne sont pas des propriétés de statut, comme l’état d’une charge, ne sont pas recodés par cette migration.

Le numéro 0 sert au cadrage agent en GTD ; les états ouverts peuvent utiliser 1 à 7 selon le workflow, 8 une réussite et 9 un abandon. Routines : `1.en_essai`, `2.active`, `3.en_pause`, `9.abandonnee`. La distinction entre un essai en cours et un essai terminé est conservée.

Les définitions et noms des fiches de valeurs suivent le même format, au niveau de leur schéma partagé. Aucun catalogue de valeurs privées n’est créé.

Pour `gtd_statut_etape`, `1.en_attente` signifie « En attente » et `2.a_demarrer` « À démarrer », y compris sur les monolithes. Les modèles démarrent en `1.en_attente`. Le référentiel complet est [[r_templates/resources/bases_properties/GTD/gtd_statut_etape/gtd_statut_etape|gtd_statut_etape]]. Pour `gtd_statut_projet`, les valeurs sont `0.cadrage_agent`, `1.en_attente`, `2.actif`, `3.en_pause`, `4.bloque`, `7.transfere`, `8.termine` et `9.abandonne`. Le [[r_templates/resources/bases_properties/GTD/gtd_statut_projet/gtd_statut_projet|catalogue projet]] fait foi ; ne pas confondre `4.bloque` (projet) avec `4.bloquee` (étape).

`7.transfere` (projet confié à une autre personne ou équipe) est un statut **clos** : il sort le projet du portefeuille actif, de la charge et des étapes éligibles au Sprint sans le déclarer terminé ni abandonné, et ne déclenche aucune alerte de statut invalide. Partout où le code, les bases ou les filtres traitent `8.termine` et `9.abandonne` comme fermés, `7.transfere` l'est aussi (kanban Portefeuille, `GTD.Projets`, `GTD.ProjetsMonolithes`, `GTD.Etapes`, `gtd-review.js`, `task-contexts.js`). Il n'a pas d'équivalent pour `gtd_statut_etape` : les étapes n'ont pas de transfert. Les fiches de tâche ont leur propre `7.transfere`, clos lui aussi.

Pour `gtd_statut_tache`, les valeurs sont `1.a_faire`, `2.en_cours`, `3.en_attente`, `7.transfere`, `8.terminee` et `9.annulee` ; le [[r_templates/resources/bases_properties/GTD/gtd_statut_tache/gtd_statut_tache|catalogue des tâches]] fait foi.


## Cadrage et délégation aux agents

Projets : ajout de `0.cadrage_agent` seulement ; un projet se délègue par ses étapes, un monolithe par son statut d’étape. Étapes : ajout de `0.cadrage_agent` et `5.delegation_agent`. Les valeurs sont définies une seule fois dans les propriétés du schéma GTD.

Les projets `2.actif` comptent dans la charge et dans les liens parents actifs du Sprint. Le projet `4.bloque` reste ouvert et apparaît au Portefeuille ; il ne compte ni comme projet actif/engagé ni dans la charge projet et ne rend pas ses étapes éligibles au Sprint à lui seul. Aucun contrôle nouveau n’est attaché à ce statut. Les étapes `3.en_cours`, `5.delegation_agent`, `6.delegue` et `7.validation` comptent dans la charge. Un seul parent engagé suffit pour une étape partagée. Les états de cadrage 0 ne comptent pas dans la charge. Aucun statut de fiche existante n’est changé automatiquement.

**Déléguer une fiche tâche.** Une fiche `GTD-Tache` de `bases/GTD.Taches/` se délègue à un agent par le tag `Agent` dans ses `tags` (casse libre, forme exacte : `agent/x` ou `agents` ne comptent pas). Tant qu’elle est ouverte (`gtd_statut_tache` `1.a_faire`, `2.en_cours` ou `3.en_attente`), elle est une demande de tâche seule : exécution seulement, sans cadrage. Une fiche close (`7.transfere`, `8.terminee`, `9.annulee`) ou bloquée n’est plus une demande. L’agent accuse réception en ajoutant le tag `ack-agent/<ID>` à `tags`, sans retirer `Agent` ni les autres tags. Il ne clôt la fiche (`gtd_statut_tache: 8.terminee`, `gtd_fin`) que si tout est fait et vérifié ; sinon il laisse le statut et dit ce qui reste. Le tag `Agent` peut être posé à la création de la fiche, y compris par `create_task`. Une ligne `- [ ] #Todo #Agent` déjà présente dans une note reste une demande valide (héritage). Le tag indique le responsable : il n’étend pas le mandat de l’agent et ne contourne aucune garde.

Le dossier de pilotage est `r_templates/resources/GTD - Pilotage/`. Une seule ligne de liens dynamiques rappelle les projets engagés au-dessus du kanban Sprint et les objectifs actifs au-dessus du kanban Portefeuille. Ces rappels excluent les objets archivés et ne recopient aucune valeur utilisateur dans des fiches de propriétés.


## Dépendances et délégation des étapes

`gtd_predecesseurs` est une liste de liens, configurée comme Liste dans Obsidian et ajoutée aux modèles d’étape et de monolithe. Les fiches existantes reçoivent une liste vide si le champ est absent ; aucun lien n’est inventé. Les cibles autorisées sont des `GTD-Etape` ou `GTD-ProjetMonolithe`, y compris dans d’autres projets. Ce sont des dépendances, pas des parents hiérarchiques.

Une dépendance est satisfaite quand le prédécesseur est `8.terminee`. Les abandons, liens invalides, auto-dépendances et cycles sont à revoir. Les contrôles ne signalent pas une dépendance ouverte en elle-même, seulement les étapes déclarées « À démarrer » ou engagées trop tôt. Ils ne modifient jamais automatiquement les statuts. La propriété est définie une seule fois dans le schéma GTD, sans pages de valeurs privées.

Le statut d’étape `6.delegue` signifie délégué à une autre personne, de manière implicite. `5.delegation_agent` reste réservé aux agents. Les deux délégations comptent dans la charge en cours et nécessitent un projet parent actif. Aucun statut de délégation humaine n’est ajouté aux projets ; les statuts historiques sont conservés.

Le modèle de fiche Projet intègre la vue `Étapes du projet - tableau` de `GTD.Etapes.base`, un tableau groupé par statut d’étape, sous les deadlines rattachées. La vue `Étapes du projet`, un kanban par statut avec le même filtre de rattachement au projet courant, reste au sélecteur. Les dépendances restent visibles sans masquer automatiquement les cartes bloquées.

## Création GTD depuis une sélection
La commande unique `Script-CreateChildPage` crée désormais toute page enfant par le parcours décrit dans [[CONVENTIONS#Créer une page enfant sans `Parent @` dans son titre]]. Avec une sélection, son texte nettoyé donne directement le nom ; sans sélection, le titre est demandé comme avant. Le type reste choisi explicitement. Les champs et statuts initiaux sont ceux du modèle sélectionné ; `parent` désigne la page de départ. Quand le type choisi et le type de la note de départ sont tous deux GTD et forment un couple de la table ci-dessous, la propriété GTD correspondante de l’enfant reprend aussi le lien vers la note de départ (`- "[[Nom]]"`, en liste, sans retirer l’auto-lien du modèle ni créer de doublon). Table (enfant ← type de la source : propriété) : Étape ← Projet ou Monolithe : `gtd_projet` ; Projet et Monolithe ← Objectif : `gtd_objectif`, ← Domaine : `gtd_domaine` ; Objectif ← Vision : `gtd_vision`, ← Domaine : `gtd_domaine` ; Domaine ← Vision : `gtd_vision`, ← Raison d’être : `gtd_raison_detre` ; Vision ← Raison d’être : `gtd_raison_detre` ; Routine ← Domaine : `gtd_domaine` ; Tâche ← Projet ou Monolithe : `gtd_projet`, ← Étape : `gtd_etape`, ← Domaine : `gtd_domaine`, ← Routine : `gtd_routine`. Hors table, ou si la source n’est pas GTD, aucun rattachement métier n’est déduit.

La protection/restauration de la sélection, le refus des doublons et le remplacement sûr par un lien sont conservés de l’ancien convertisseur. La déduction automatique Projet/Étape du type, le rangement spécialisé et le transfert du texte dans le corps ne s’appliquent plus. Pour préserver les marqueurs et dates Tasks, sélectionner seulement le libellé. Mode d’emploi : [[GTD - Créer depuis la sélection]]. Réglages manuels, plugins et recette native : [[Configuration Obsidian pour reprise de r_templates]].

## Validation des étapes

`7.validation` signifie résultat produit, en attente de validation avant `8.terminee`. Cette valeur appartient au schéma partagé `gtd_statut_etape`, y compris pour le volet étape des monolithes ; aucun statut projet n’est ajouté. Elle est placée entre `6.delegue` et `8.terminee` dans le Sprint et le kanban des étapes du projet.

Une étape en validation reste ouverte, compte dans la charge et nécessite au moins un projet parent actif. Seule une étape `8.terminee` lève les dépendances. Les modèles gardent leurs statuts initiaux et aucune fiche existante ne change automatiquement de statut.

## Auto-liens des fiches GTD

Les fiches `GTD-RaisonDetre`, `GTD-Vision`, `GTD-Domaine`, `GTD-Objectif`, `GTD-Projet`, `GTD-ProjetMonolithe` et `GTD-Routine` portent leur auto-lien typé dans `gtd_raison_detre`, `gtd_vision`, `gtd_domaine`, `gtd_objectif`, `gtd_projet` (y compris monolithe) ou `gtd_routine`. La valeur est une liste avec `[[Nom exact de la fiche]]`. Aucun champ d’auto-lien typé n’est inventé pour les étapes.

Les **huit types GTD**, Étape comprise, préremplissent aussi `parent` avec le lien littéral `"[[{{title}}]]"` vers leur propre titre. Conserver les guillemets doubles, les auto-liens et tous les autres parents. Cet auto-parent est une identité de préremplissage, pas un ascendant réel ; il ne satisfait aucun rattachement supérieur attendu. Ne pas remplacer le placeholder par du code Templater dans le modèle.

Le seul auto-lien `gtd_projet` d’un monolithe est accepté comme identité ; il ne rend pas le monolithe parent d’étapes. Les auto-dépendances `gtd_predecesseurs` restent invalides.

Une note ordinaire peut conserver `gtd_routine` ou d’autres anciens liens GTD, ainsi que son `parent` existant. Aucun lien GTD n’est requis pour un Log et aucun contrôle de multirattachement GTD ne s’applique aux notes ordinaires. Les modèles et workflows GTD restent propres aux huit types.

Décision du 29 novembre 2026.

## Topics transversaux, hors GTD

Chaque domaine est systématiquement aussi un Topic : sa fiche garde l’unique `type: GTD-Domaine` et porte son propre lien dans `topic`, en conservant les autres Topics. Ce rôle transversal est légitime, pas seulement une compatibilité historique. Ne pas créer une seconde fiche ou ajouter un second type pour le matérialiser.

Le type `Topic` reste indépendant et hors GTD. L’identité thématique systématique des domaines ne transforme pas tous les Topics en objets GTD et n’élargit pas le signalement d’absence de Topic hors `pages/`.


Le type canonique est `Topic`, la propriété commune est `topic` et le modèle existant est `type_Topic.md`. Les Topics sont **hors GTD** et transversaux à toutes les notes. La base [[GTD.Topics.base]] garde son chemin historique ; son nom ne définit pas une appartenance GTD.

Sous `pages/`, hors archives, hubs et notes techniques, le rattachement minimum est **`topic` OU `parent` renseigné**. Une note avec un parent n’a pas besoin d’un Topic additionnel. **`relations` seul ne satisfait pas ce critère.** Hors `pages/`, notamment dans `fleeting/`, `bases/`, `briefings/` et `journals/`, cette obligation de rattachement minimum ne s’applique pas. Une note du périmètre générique reste à trier seulement si `topic` et `parent` sont tous deux absents, sans rattachement inventé ni suppression automatique.

Les contrôles structurels GTD restent indépendants : un objet GTD dans `bases/` reste contrôlé pour son ascendant et ses propriétés GTD attendues. L’auto-parent GTD remplit la présence du rattachement minimum générique, mais ne valide jamais un ascendant GTD structurel. Domaine → `gtd_vision` OU `gtd_raison_detre` reste notamment inchangé. Les loisirs, la curiosité et le plaisir sont des intérêts légitimes sans objectif productif.

Le domaine d’un Topic est **facultatif**. Son organisation peut utiliser un `parent` direct ; conserver les parents existants et un éventuel `gtd_domaine`, sans exiger ce dernier. L’auto-topic identifie la fiche mais n’est pas un rattachement à un domaine. L’absence de domaine n’est pas une incohérence GTD sur un Topic. La vue « Sans domaine », si conservée, reste une exploration facultative.

`topic` ne remplace ni un parent direct ni les liens GTD propres aux objets d’action. Il n’impose pas de lien GTD aux Log, Meeting, Pensées ou fleeting. Un Topic n’a pas de workflow d’action, ne compte ni au Sprint, ni dans la charge, ni comme engagement actif d’un domaine.

Références canoniques : [[r_templates/properties/type/Topic|Type Topic]] et [[r_templates/resources/bases_properties/Commun/topic|Propriété topic]]. Restaurer la clé en conservant l’union des liens ; préserver les anciennes cibles vers des domaines sans retyper ou dupliquer ces domaines.

La vue « À trier candidate » reste expérimentale, distincte de la règle normale ; sa définition courante se lit dans [[GTD.Inbox.base]]. Ce n’est pas une alerte d’absence de Topic hors `pages/`. Sortir de cette candidate ne prouve ni le rattachement minimum `topic` OU `parent` sous `pages/` ni la complétude structurelle d’un objet GTD.


### Décisions antérieures remplacées

La décision du 13 décembre 2026 remplace celle du 30 novembre 2026 sur les statuts de tâche et sur l’interdiction d’un type `GTD-Tache` : les actions suivies deviennent des fiches de tâche avec `gtd_statut_tache`, et seule la page des contrôles garde un script dédié. La migration ne porte que sur les tâches ouvertes ; l’historique des journaux reste en l’état.

La dernière décision du 29 novembre 2026 remplace l’obligation de Topic, même limitée à `pages/`, par le rattachement minimum `topic` OU `parent` sous `pages/`, hors archives, hubs et notes techniques. `relations` seul ne suffit pas. Hors `pages/`, ce minimum n’est pas imposé ; les contrôles structurels GTD restent indépendants.

Les décisions du 25 novembre 2026 et les décisions antérieures du 29 novembre 2026 qui intégraient les Topics dans la branche documentaire GTD, imposaient un domaine au Topic, utilisaient `GTD-Topic` / `gtd_topic`, ou exigeaient un rattachement métier unique sur les notes ordinaires sont remplacées par la décision ci-dessus. Elles ne sont pas présentées comme ayant toujours exprimé le modèle actuel.


## Hubs : pages de dossiers de bases uniquement

Le type exact `hub` est limité aux notes d'accueil de dossiers de bases, habituellement `bases/<Collection>/<Collection>.md`, et à leurs modèles sous `r_templates/resources/bases_folders/`. Il ne désigne plus une simple page de navigation, un projet ni un sujet. Cette règle remplace l'ancien usage générique de `Hub` et ses anciennes propriétés optionnelles.

Le modèle historique `type_Hub.md` produit maintenant `type: hub` et la base correspondant au titre. Les contenus et vues des notes de dossier existantes sont préservés. Tous les hubs sont exclus globalement des vues Inbox, y compris la candidate ; l'exclusion tolère aussi l'ancienne casse `Hub`.

Référence : [[Hub|Définition du hub]].
