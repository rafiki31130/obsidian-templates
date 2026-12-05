Test sync Tell [[2026-05-31]]
# Conventions du vault Obsidian

> Document de référence. Toute écriture manuelle ou automatisée (MCP, scripts) doit respecter ces conventions.
> Mis à jour : 2026-11-29.

---
## Structure du vault

```
vault/
├── pages/       ← notes libres, projets, documentations
├── journals/    ← daily notes (YYYY-MM-DD.md)
├── fleeting/    ← notes éphémères (FLT-YYYY.MM.DDThh.mm.ss.md)
├── templates/   ← templates Obsidian (lecture seule)
├── templater/   ← scripts Templater (lecture seule)
├── properties/  ← valeurs autorisées par propriété (lecture seule)
└── resources/   ← vues globales Tasks, Bases (lecture seule)
```

### Dossier `pages/`

Toutes les notes libres et projets. Pas de sous-dossiers obligatoires — la hiérarchie est exprimée par convention de nommage ou frontmatter.

### Dossier `journals/`

Daily notes uniquement. Nommage strict : `YYYY-MM-DD.md`. **Pas de frontmatter** dans les journals — le dossier les identifie.

### Dossier `fleeting/`

Notes éphémères — captures rapides, idées, fragments à trier plus tard. Nommage strict : `FLT-YYYY.MM.DDThh.mm.ss.md` (timestamp pour garantir l'unicité). Création canonique via le tool MCP custom `create_fleeting_note(content, tags=[])` — frontmatter `aliases` + `tags`.

### Concept "inbox note"

L’Inbox est une **vue de tri**, [[GTD - Inbox]], pas un dossier de capture. Les tâches restent dans le journal et les captures dans `pages/` ou `fleeting/`.

Sous `pages/`, hors archives, hubs et notes techniques, le rattachement minimum est **`topic` OU `parent` renseigné**. Une note avec un parent n’a pas besoin d’un Topic additionnel. **`relations` seul ne satisfait pas ce critère.** Hors `pages/`, notamment dans `fleeting/`, `bases/`, `briefings/` et `journals/`, cette obligation de rattachement minimum ne s’applique pas.

Une note ordinaire (Log, Meeting, Pensées, fleeting…) utilise librement `parent` et `relations`, sans formalisme GTD obligatoire. Préserver ses anciens liens `gtd_*`, sans migration destructive ni règle de multirattachement GTD sur ces notes. Ne pas inventer de Topic ou de parent pour faire sortir une note du tri.

Pour les huit types GTD, le rattachement structurel reste propre au type : Vision → `gtd_raison_detre` ; Domaine → `gtd_vision` **ou** `gtd_raison_detre` ; Objectif → `gtd_vision` ou `gtd_domaine` ; Projet/Monolithe → `gtd_objectif` ou `gtd_domaine` ; Étape → `gtd_projet` ; Routine → `gtd_domaine`. La raison d’être est racine.

Les contrôles structurels GTD restent indépendants : un objet GTD dans `bases/` reste contrôlé pour son ascendant et ses propriétés GTD attendues. L’auto-parent GTD remplit la présence du rattachement minimum générique, mais ne valide jamais un ascendant GTD structurel. Domaine → `gtd_vision` OU `gtd_raison_detre` reste notamment inchangé.

« À trier » réunit l’absence de `topic` **et** de `parent` dans le périmètre générique de `pages/` et, indépendamment, les objets GTD structurellement incomplets, y compris dans `bases/`. « GTD à rattacher » isole ces derniers. Le domaine d’un Topic reste facultatif. Les vues ne classent ni ne déplacent automatiquement les notes ; les filtres de [[GTD.Inbox.base]] définissent la portée effectivement sélectionnée.

Dernière décision de Christian, 29 novembre 2026 : https://discord.com/channels/1570093649499525302/1575236812933169245/1576615690066989251

---


## Hiérarchie des notes

Deux conventions équivalentes (choisir l'une ou l'autre par note) :

**Convention de nommage :**
```
Parent @ Enfant
Maison @ Cuisine @ Crédence
MCP Obsidian @ Phase 4 MVP
```

**Frontmatter :**
```yaml
parent: "[[Nom du parent]]"
```

`parent` désigne le ou les parents directs, pas la chaîne de tous les ascendants ; `relations` reste un lien libre. Concepts propose aussi un parent direct facultatif. Exception explicite pour les huit types GTD : `parent` peut contenir le lien littéral vers soi pour le préremplissage. Ce lien d’identité n’est pas un ascendant réel et ne remplace pas les liens GTD attendus ; les autres parents sont conservés.

La base `🛠️Projets.base` affiche tous les projets groupés par statut. La vue `pages/` du vault et les scripts `child-pages.js` / `related-projects.js` exploitent cette hiérarchie.

### Créer une page enfant sans `Parent @` dans son titre
Depuis la note parente en mode édition, lancer **Templater: Open insert template modal**, puis choisir `Script-CreateChildPage`. On peut associer un raccourci à sa commande d’insertion dans les réglages Templater. Ne pas utiliser « Créer une note à partir d’un modèle » : le lanceur s’exécute dans la source et crée lui-même l’enfant.

1. **Sans sélection**, saisir le titre ; Échap ou un titre vide annule. Le texte de la ligne du curseur n’est pas repris et aucune insertion n’est ajoutée à la source.
2. **Avec une sélection unique**, le texte entier donne le titre, sans invite de titre : caractères interdits de nom de note et contrôles remplacés par des espaces, espaces et sauts de ligne réduits, points finaux retirés. Une sélection ne donnant plus de titre, un nom réservé, des marqueurs Templater ou plusieurs sélections sont refusés sans perte. Un nom sélectionné déjà présent, même avec une autre casse, n’est pas recréé par le contrôle préalable.
3. Choisir le type par `Inline-ChoosePageType`. **Échap au titre ou au choix du type annule tout, avec ou sans sélection : aucune note ni lien créé et sélection d’origine restaurée telle quelle.** C’est le seul écart voulu par rapport à l’ancien parcours sans sélection. La disposition est celle de `Page-DynHierarchy`, avec un unique `parent` texte au format `[[Nom de la note parente.md]]`, sans chemin. Log et Meeting reçoivent le préfixe `YYYY-MM-DD HHhmm - ` s’il manque.
4. La note est créée sous son nom final, sans ouverture anticipée. Après la fin de l’insertion Templater, une sélection est remplacée par le lien généré par Obsidian, seulement si le contenu de la source est resté inchangé. L’enfant s’ouvre ensuite en édition, avec repositionnement du curseur Templater. Ne pas déplacer la sélection pendant l’attente de création : une autre sélection peut être effacée par l’insertion vide avant ce contrôle, limite connue et conservée. Les homonymes inter-dossiers possibles sont acceptés ; le contrôle de doublons existant n’est pas renforcé.

Le lanceur conserve le choix explicite du type ; il ne déduit plus Projet/Étape, n’hérite pas des liens GTD et ne crée pas de dossier projet. La sélection sert au titre, sans copie automatique dans le corps. Pour garder une case, des tags et des dates Tasks, sélectionner seulement le libellé. `Bloc-ChildPager` (lien `Parent @ Enfant`) et `Ctrl+N` ne changent pas.

Configuration, limites connues et touches à recréer : [[Configuration Obsidian pour reprise de r_templates]]. Mode d’emploi : [[GTD - Créer depuis la sélection]].

---


## Modèle de tâches

### Lieu de création par défaut

**Par défaut dans le journal du jour** : `journals/YYYY-MM-DD.md`, sous le titre `## Tasks`. `Bloc-NewTask`, appelé par `button-quicktask`, insère au curseur de la note active : il ne déplace pas la saisie dans le journal. Une insertion locale explicitement choisie est possible, notamment la tâche récurrente d’une routine dans sa fiche. Préserver tous les emplacements et tâches existants, sans déplacement silencieux.

### Format minimal obligatoire

```markdown
- [ ] #Todo description de la tâche
```

### Tags de priorité

| Tag | Sens | Limite |
|-----|------|--------|
| `#BigThree` | Priorité absolue du jour | ≤ 3 par jour |
| `#Next` | Important, pas urgent — à faire quand possible | ~10 max |

### Dates (obligatoirement en fin de ligne)

> **Important** : les dates placées ailleurs que **en fin de ligne** causent un bug d'affichage dans le plugin Tasks. Toujours les mettre après la description et les liens.

| Format | Signification |
|--------|---------------|
| `📅 YYYY-MM-DD` | Due date (échéance) |
| `⏳ YYYY-MM-DD` | Scheduled date (planifiée) |

### Lien projet (si applicable)

Dans `journals/`, un lien interne explicite sur la ligne fournit un contexte, sans exiger de projet : domaine, Topic, support ou autre fiche conviennent. Plusieurs liens sont autorisés, sans choix arbitraire du premier. Sans lien, la tâche ouverte relève seulement de l’Inbox. Hors journal, la page hôte suffit sans lien additionnel sur la ligne ; sa conformité documentaire est indépendante.

### Exemple complet

```markdown
- [ ] #Todo #Next Description de la tâche [[nom-du-projet]] 📅 2026-05-30
- [ ] #Todo #BigThree Tâche prioritaire du jour ⏳ 2026-05-24 📅 2026-05-25
- [ ] #Todo Tâche simple sans échéance
```

### Statuts de tâche

**Correspondances décidées pour les vues et contrôles, pas réglages du plugin Tasks.** Décision de Christian du 30 novembre 2026, option B : https://discord.com/channels/1570093649499525302/1575236812933169245/1577062533809045585. La configuration Tasks n’a été ni lue ni modifiée. Les vues lisent le caractère `task.status` ; toute tâche dont `task.completed` est vrai reste exclue, quel que soit son symbole.

| Symbole | Statut | Signification | Traitement par les vues |
|---------|--------|---------------|------------------------|
| `[ ]` | Open | À faire | Ouverte : vue liée via `dv.taskList`, Inbox du journal sans lien, contrôles de contexte inactif et de lien introuvable. |
| `[/]` | En cours | Action en cours | Ouverte, exactement comme `[ ]`. |
| `[>]` | Delegated | Transférée / déléguée active | Ouverte, exactement comme `[ ]`. |
| `[!]` | Importante | Action importante | Ouverte, exactement comme `[ ]`. |
| `[?]` | Question | Question | Ouverte, exactement comme `[ ]`. |
| `[*]` | Étoile | Étoile | Ouverte, exactement comme `[ ]`. |
| `[x]`, `[X]` | Done | Terminée | Ignorée partout, y compris dans le tableau des statuts non qualifiés. |
| `[-]` | Cancelled | Annulée | Ignorée partout, y compris dans le tableau des statuts non qualifiés. |
| `[I]` | Idea | Idée, note hors tâches, pas une action | Exclue partout, y compris du tableau non qualifié, comme les ignorées. |
| `["]` | Citation | Citation, note hors tâches, pas une action | Exclue partout, y compris du tableau non qualifié, comme les ignorées. |
| `[f]` | Blocked, repère historique NON qualifié | Ancien repère « bloquée par dépendance », sens non attribué par les vues | Tableau « Statuts Tasks non qualifiés » seulement ; ni case interactive ni contrôle supposant une tâche ouverte. |
| Tout autre symbole, par exemple `[<]`, `[b]` | Non qualifié | Aucun autre sens attribué | Tableau « Statuts Tasks non qualifiés » seulement ; ni case interactive ni contrôle supposant une tâche ouverte. |

### Vues directes, Inbox et contrôles Tasks

La vue de page `related-tasks` montre les tâches locales et celles qui pointent directement vers la page, une fois par chemin et ligne source. Aucune remontée depuis les étapes/descendants par nommage, `parent` ou `gtd_projet`. Les checklists sans `#Todo` restent locales. Le tag doit être exact, pas `#Todo/...`.

[[GTD - Inbox#Tâches du journal à trier]] sélectionne les tâches ouvertes `#Todo` des journaux sans lien interne explicite sur la ligne. Une absence de rattachement n’est jamais un contrôle de conformité. Hors journal, l’hôte suffit ; ne pas transposer aux lignes Tasks le minimum documentaire `topic` OU `parent` de `pages/`. La sélection documentaire de `GTD.Inbox.base` reste inchangée.

[[GTD - Contrôles#Tâches Tasks]] signale seulement l’état factuel des contextes directs inactifs et les liens internes introuvables, avec les dates existantes. Ni LLM, ni interprétation de contradictions entre liens, ni hiérarchie indirecte, ni modification des tâches. Une routine en pause conserve sa tâche et sa récurrence. Aucun type GTD-Tâche, propriété `gtd_etape` ou statut de tâche miroir n’est ajouté.

Aucune nouvelle règle de disponibilité ou de masquage selon `gtd_statut_*` n’est créée. Le filtre préexistant de la vue liée sur l’ancien `statut` des seules sources externes (`5. En pause`, `8. Terminé`, `9. Abandonné`) est conservé comme compatibilité, sans extension aux tâches locales, au GTD ou aux vues globales `✅Tasks`. Ce filtre historique n’est pas une prescription nouvelle de masquer les tâches à la pause.

Les sources de tâches sont `pages/`, `journals/`, `fleeting/`, `bases/`, `briefings/`, hors `pages/4. Archives/`, tag `#archived` et types `hub`/`Hub`. Les modèles, ressources techniques, miroirs `r_*`, pièces jointes et corbeille sont exclus. Les auto-parents ne sont pas parcourus. Les symboles personnalisés non qualifiés restent visibles en liste séparée, sans état métier inventé ; leur qualification complète est un blocage partiel, pas une raison de modifier les réglages.

Une fleeting de support est créée seulement sur demande. La tâche source garde seule case, dates et récurrence ; le support porte détails/preuves et un lien simple de retour vers le bloc source, sans seconde tâche ni hiérarchie implicite. Réutiliser `Inline-FleetingNote` au curseur avant les métadonnées et un identifiant de bloc unique si nécessaire, après les métadonnées finales Tasks. Ne pas réécrire un journal par MCP pour créer ce lien si aucune édition ciblée n’est autorisée. Parcours complet et limites : [[related-tasks#Fleeting de support sur demande, sans seconde tâche]].

Les tests locaux sur sources exactes et données fictives, la publication/relecture exacte et la recette native Obsidian sont trois preuves distinctes. Rendu, clics, complétion/récurrence Tasks, lien de bloc et sync mobile restent à valider par Christian. Aucun test ne crée de vraie fleeting ni ne modifie une tâche privée.

Décision de périmètre : https://discord.com/channels/1570093649499525302/1575236812933169245/1576635564755648654 ; réalisation déléguée : https://discord.com/channels/1570093649499525302/1575236812933169245/1576636061776613487

---



**Images dans les tâches : cas exclu par décision.** Une ligne `#Todo` ne doit pas contenir de lien vers une image (décision de Christian du 30/11/2026 : https://discord.com/channels/1570093649499525302/1575236812933169245/1577061062879219945). Le comportement des vues dans ce cas n'est pas spécifié et n'est pas à corriger : les tests R23/R24 (image comme rattachement, image absente signalée) sont classés hors périmètre, pas en défaut.

## Distinction tâches vs checklists

### Tâche (`- [ ] #Todo`)

Un **élément de rappel** : quelque chose qui **doit** être fait, sous conditions (échéance, priorité, suivi). Visible dans `✅Tasks.md` et filtrable dans toutes les vues Tasks.

```markdown
- [ ] #Todo #Next Acheter matériel pour le projet [[Projet XYZ]] 📅 2026-06-01
```

### Checklist locale (sans `#Todo`)

Une **liste de travail contextuelle** : étapes d'un projet, idées à explorer, liste de courses. N'apparaît pas dans les vues Tasks globales. Reste locale à la note.

```markdown
- [ ] Étape 1 du processus
- [ ] Étape 2 du processus
- [x] Étape déjà réalisée
```

### Checklists thématiques avec `#list/`

Pour les checklists réutilisables ou distribuées sur plusieurs notes, utiliser le tag `#list/Contexte`. Permet de regrouper toutes les checklists d'un même contexte depuis différentes pages.

```markdown
- [ ] Sac de couchage #list/MatosCamping
- [ ] Gourde #list/MatosCamping
- [ ] Perceuse #list/LeroyMerlin
- [ ] Chevilles 8mm #list/LeroyMerlin
```

Rechercher `#list/LeroyMerlin` dans le vault affiche toutes les listes de ce contexte, même réparties sur plusieurs notes de projets différents.

---

## Typage des BDD

Décision du 25/11/2026 — projet [[P-202611 Nouvelle structure Projets]]. Cette section fait référence pour les objets migrés et remplace les anciens exemples de classification `BDD`, `gtd_type`, `DB_SRC_type` et `Recette` décrits dans les sections historiques ci-dessous. Les projets historiques `type: Projet` ne sont pas convertis implicitement ; leur reprise reste progressive.

### Identifiant unique

Le champ texte `type` contient `<PREFIXE>-<SousType>` : préfixe de **trois lettres majuscules**, tiret, sous-type en PascalCase sans accent. Il identifie à la fois la famille de BDD et l’objet. Exemples : `GTD-Projet`, `GTD-Etape`, `RCT-Recette`, `CPT-PosteBudgetaire`, `SRC-Livre`.

`type: BDD` n’est plus utilisé pour les objets migrés. `gtd_type` et `DB_SRC_type` sont supprimés des fiches, des modèles et des requêtes actives. Le type est une valeur unique. Chaque domaine est aussi systématiquement un Topic : il reste `type: GTD-Domaine` et se référence dans `topic`. Les domaines sont des cibles thématiques légitimes, pas seulement des cibles historiques tolérées ; ne pas leur ajouter un second type.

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
| `RCT-Recette` | recette |
| `CPT-BudgetAnnuel` | budget annuel |
| `CPT-PosteBudgetaire` | poste du budget mensuel |
| `CPT-FraisMensuels` | frais mensuels |
| `CPT-Charges` | Comptes.Charges |
| `CPT-Decomptes` | Comptes.Decomptes |
| `SRC-Livre` | livre |
| `SRC-Chapitre` | chapitre |
| `SRC-Article` | article |
| `SRC-ArticlePresse` | article-presse |
| `SRC-These` | these |
| `SRC-Rapport` | rapport |
| `SRC-Norme` | norme |
| `SRC-Document` | document |
| `SRC-SiteWeb` | site-web |
| `SRC-Billet` | billet |
| `SRC-Forum` | forum |
| `SRC-Film` | film |
| `SRC-Serie` | serie |
| `SRC-Documentaire` | documentaire |
| `SRC-Emission` | emission |
| `SRC-Video` | video |
| `SRC-Podcast` | podcast |
| `SRC-Audio` | audio |
| `SRC-Formation` | formation |
| `SRC-Cours` | cours |
| `SRC-Conference` | conference |
| `SRC-Entretien` | entretien |
| `SRC-Logiciel` | logiciel |
| `SRC-OeuvreArt` | oeuvre-art |
| `SRC-Autre` | autre |

Les propriétés métier sont conservées : liens `gtd_domaine`, `gtd_objectif`, `gtd_projet`, statuts `gtd_statut_*`, dates, auteurs, etc. Les catégories budgétaires sont désormais intégrées au champ `type` : `CPT-BudgetAnnuel`, `CPT-PosteBudgetaire` et `CPT-FraisMensuels`. L’ancien champ `DB_CTE_BDG_type` est retiré des fiches, modèles et requêtes ; aucune seconde classification de BDD n’est maintenue.


### Modèles et bases

Les modèles sont la source du frontmatter. Chaque sous-type de source possède un modèle complet `r_templates/templates/type_SRC-<SousType>.md` ; le choix d’un livre, article, cours, etc. se fait par le modèle sélectionné. `Fiche-Source.md` reste un modèle générique de compatibilité, classé `SRC-Autre`.

Les bases sont centralisées sous `r_templates/resources/bases/` et filtrent la classification sur `type`, indépendamment de l’emplacement physique des fiches. La base Sources sélectionne le préfixe `SRC-`, puis ses vues filtrent les types précis. Les projets monolithes restent inclus dans le portefeuille des projets et le sprint des étapes.

Chaque dossier de données possède une note Markdown du même nom, qui intègre la base correspondante. Cette note de dossier ne porte pas le type des données et n’apparaît pas dans les tableaux. Les chemins actuels choisis par l’utilisateur sont conservés ; un projet et ses étapes peuvent être rangés ensemble dans un dossier de projet sous `pages/`.

### Règles GTD et saisie

- Le formalisme GTD s’applique uniquement aux huit types GTD du tableau, pas aux Topics ni aux notes ordinaires.
- Un domaine se rattache à une vision par `gtd_vision` ou directement à une raison d’être par `gtd_raison_detre` ; les deux sont possibles. Son auto-lien et son auto-parent ne satisfont pas ce rattachement supérieur.
- Domaines et objectifs sont des liens fonctionnels, sans hiérarchie parent-enfant obligatoire.
- Un projet ou projet monolithe doit avoir au moins un domaine **ou** un objectif ; les deux sont autorisés. La revue signale l’absence des deux.
- Une étape peut être partagée entre plusieurs projets ; le lien `gtd_projet` accepte une liste.
- Une routine (`GTD-Routine`) tient le niveau d’un domaine : `gtd_domaine` obligatoire, `gtd_objectif` facultatif, `gtd_statut_routine`. Elle ne porte ni fréquence, ni échéance, ni prédécesseurs, ni statut de projet ou d’étape : sa fréquence est celle de sa tâche récurrente. Le projet ou monolithe qui l’installe se référence dans `gtd_projet` ; une routine n’est pas une étape et ne compte ni au Sprint ni dans la charge. Elle porte sa tâche récurrente `#Todo 🔁` dans sa fiche (exception au journal du jour). Sa revue a lieu chaque mois au Portefeuille, sans propriété de date ni de verdict : la décision se consigne dans le journal des revues de la fiche.
- Les notes ordinaires n’ont ni lien GTD obligatoire ni règle de multirattachement GTD. Conserver leurs anciens liens sans les migrer ou supprimer au nom du formalisme. Les objets GTD gardent leurs liens propres, y compris domaine et objectif ensemble sur un projet.
- Le rattachement minimum sous `pages/`, hors archives, hubs et notes techniques, est `topic` OU `parent` renseigné ; un parent dispense de Topic additionnel. `relations` seul ne suffit pas. Hors `pages/`, ce minimum n’est pas imposé.
- Les contrôles structurels GTD restent indépendants : un objet GTD dans `bases/` reste contrôlé pour son ascendant et ses propriétés GTD attendues. L’auto-parent GTD remplit la présence du rattachement minimum générique, mais ne valide jamais un ascendant GTD structurel. Domaine → `gtd_vision` OU `gtd_raison_detre` reste notamment inchangé.
- Les critères de fin restent en texte et les dates ne changent pas. Les statuts modernes suivent le format numéro.description_snake_case défini ci-dessous.
- Le type natif Obsidian de la propriété `type` est Texte, configuré une seule fois pour le vault.
- Le corps d’une page commence par une ligne vide, après le frontmatter s’il existe. Chaque titre garde une ligne vide avant lui et une ligne prête à saisir après lui (vide, liste ou case à cocher suivant le cas).

La compatibilité des outils MCP avec ce schéma reste à adapter ; leur ancien contrat ne doit pas recréer les champs de classification supprimés.


`Deadline` reste hors GTD, comme `Topic` : une contrainte datée externe (renouvellement, contrôle, paiement), rattachée par `parent` (texte scalaire `"[[Nom exact]]"`) ou `topic`, sans statut, workflow ni contrôle structurel GTD. Elle peut porter un `gtd_domaine` facultatif pour la relier à un domaine, comme un `Topic`. Sa place dans les pages GTD sera traitée par [[Vues par défaut adaptées à chaque type GTD]] et [[Pages GTD structurées pour leur usage]].



#### Préfixes des noms de fiches GTD

Décisions de Christian du 05/12/2026 : https://discord.com/channels/1570093649499525302/1575236812933169245/1578818336320655463 et https://discord.com/channels/1570093649499525302/1575236812933169245/1578828713573748891. Le nom de fichier des fiches GTD porte un préfixe selon leur type :

- `RE-` : `GTD-RaisonDetre`
- `V-` : `GTD-Vision`
- `D-` : `GTD-Domaine`
- `O-` : `GTD-Objectif`
- `P-` : `GTD-Projet` et `GTD-ProjetMonolithe`
- `E-` : `GTD-Etape`

Les routines, Topics et autres types n'ont pas de préfixe. Renommer une fiche existante dans Obsidian pour que ses liens suivent ; ne jamais renommer par écriture directe de fichier. Les liens utilisent le nom préfixé, par exemple `gtd_projet: ["[[P-202611 Nouvelle structure Projets]]"]`.


## Frontmatter

**Principe** : tout type de page est créé à partir d'un template (via le bouton de sélection de type disponible dans toute page classique, ou directement via Templater). Les templates sont la source de vérité pour le frontmatter — ne pas créer de frontmatter manuellement.

Les **valeurs autorisées** des propriétés historiques sont documentées dans `properties/`. Pour les familles de BDD codifiées, les définitions et valeurs fixes sont centralisées par schéma dans `r_templates/resources/bases_properties/`. Ne pas dupliquer ces valeurs ici : consulter les fichiers sous `properties/` pour connaître les valeurs valides par champ.

### Note projet historique (`type: Projet`)

Toujours créer via le template `type_Props-Projet.md` (bouton de sélection de type ou commande Templater). Le frontmatter est pré-rempli par le template.

Champs principaux : `type`, `statut`, `relations`, `tags`. Valeurs autorisées → `properties/type/Projet.md` et `properties/statut/`.

### Note classique (pages libres)

**Pas de formalisme GTD obligatoire.** Sous `pages/`, hors archives, hubs et notes techniques, renseigner `topic` OU `parent` ; une note déjà pourvue d’un parent n’a pas besoin de Topic additionnel. `relations` seul ne suffit pas. Hors `pages/`, cette obligation ne s’applique pas. `parent` direct, `relations`, `tags` et titre personnalisé restent libres selon le besoin. Le template `Page-DynHierarchy` est appliqué par défaut par Templater à toute nouvelle page classique. Il propose systématiquement le choix du type (même action que le bouton `button-applytype` / `Script_ApplyType`) : les propriétés du template `type_*` choisi sont fusionnées avec `parent:` dans un frontmatter unique. Échap = page sans type.


### Journal (`journals/YYYY-MM-DD.md`)

**Aucun frontmatter.** Le dossier `journals/` identifie suffisamment le type.

### Archivage

Appliquer le template `Props-Archived` (ajoute `tags: [archived]` en frontmatter). Cela masque la note des vues actives sans la supprimer.

### Rattachement au journal

Bouton `button-addjournal` (« Add to journal », présent sur les pages enfant via `Page-DynHierarchy`) : applique le template `Props-AddToJournal`, qui ajoute `date: "[[YYYY-MM-DD]]"` (date du jour) en frontmatter.

### Templates de type (`type_*`)
Un template `templates/type_<Type>.md` par type ; sa fiche décrit les mêmes propriétés et le même corps (les deux restent alignés). Les types codifiés GTD, CPT, RCT et SRC sont documentés sous `r_templates/resources/bases_properties/<Schéma>/type/` ; les types hors de ces familles, dont `Topic`, restent sous `properties/type/`. Principe : **structurer juste assez**. Chaque type ne porte que les propriétés qui servent une vue ou une recherche :

- `topic:` liste de liens vers des fiches `Topic` ou `GTD-Domaine` jouant aussi ce rôle. Sous `pages/`, hors archives, hubs et notes techniques, le minimum est `topic` OU `parent` ; un parent dispense de Topic additionnel et `relations` seul ne suffit pas. Hors `pages/`, cette obligation ne s’applique pas ; définition unique : [[r_templates/resources/bases_properties/Commun/topic|topic]] ;
- `parent:` lien direct facultatif vers le projet, dossier logique, système ou application de rattachement ; ne pas recopier une chaîne d’ascendants. Proposé sur Changement, Deadline, Documentation, Concepts, EntretienTech, Etude, Incident, Learning, Log, Meeting, Memento, Procedure, Projet, Reference, Scratch et les quatre types Splunk. Les types autonomes (Briefing, Journal, Pensées, Person, Recette et Topic) ne proposent pas ce champ par défaut ; il peut être renseigné si la note est explicitement créée comme enfant. La création ordinaire ne reprend jamais automatiquement la page active ; elle conserve la convention `Parent @ Enfant`.
- `date: "[[YYYY-MM-DD]]"` (lien vers le journal du jour) sur les types datés : Briefing, Changement, EntretienTech, Incident, Journal, Log, Meeting, Pensées, Scratch ;
- `person:` (liens) seulement là où il y a des interlocuteurs : Meeting, EntretienTech (et Person, qui se référence elle-même) ;
- propriétés propres : Deadline (`next_due`, `recurrence`, `notice_days`, `action`), Projet (`statut`, `relations`), Recette (`DB_CUI_REC_*`), Splunk* (`external reference`), Learning (`rating` de 1 à 7), Person (`Anniversaire`).

Les templates `type_*` sont rendus par Templater (`tp.file.include`) avant fusion : ils peuvent donc contenir du code Templater. Dans le parcours ordinaire, `type_Log` et `type_Meeting` renomment automatiquement la page en `YYYY-MM-DD HHhmm - `, sans prompt de nommage ni reprise de l’ancien titre ; le suffixe reste vide, à compléter manuellement. Le parent éventuel du titre est conservé en propriété et une page déjà horodatée n’est pas renommée, même si son suffixe est encore vide. `Script-CreateChildPage` crée directement la note avec le titre sélectionné ou saisi après l’horodatage. Ces templates s’appliquent via *Définir le type* ou à la création de page, pas via l’insertion de modèle du plugin de base.

Le corps éventuel du template (sections à remplir, vues intégrées) est placé par `Page-DynHierarchy` en bas de page, avant `## Notes`, curseur sous la première section à remplir ; `Script_ApplyType` l’ajoute en fin de page après fusion du frontmatter, sans l’insérer au curseur ni dupliquer le corps existant.

Le script Templater `Script_GenerateTypeTemplates` crée `type_<Type>.md` pour chaque valeur de `type:` du vault qui n’a pas encore de template (aucun template existant n’est écrasé), dans le dossier du plugin de base « Modèles » (`templates/`). Contenu de départ minimal, à personnaliser : `type` (text) et `topic` (liens, multitext).


### Vues intégrées (Bases)

Comme dans le système de Kepano, les pages affichent les notes connexes par des vues Bases intégrées. Une vue précise s'intègre avec `![[Fichier.base#Nom de la vue]]` ; sans `#`, c'est la première vue. Dans ces vues, `this` désigne la page qui intègre la base. Les intégrations ci-dessous décrivent les modèles ; les fiches existantes ne sont migrées que sur liste validée.

| Base | Vue | Contenu | Intégrée dans |
|------|-----|---------|---------------|
| `Relations.base` | *All* (défaut) | notes pointant vers la page par les propriétés relationnelles, dont `parent`, `topic`, `relations`, `person`, `date` et les liens `gtd_*` ; fiche courante exclue | hub (dossiers de bases), Person (Liens), journal du jour ; accès historique conservé |
| `Relations.base` | *Meetings* | Meeting et EntretienTech, tri date décroissante ; vue réutilisée telle quelle | Person (Rencontres), Topic, Domaine, Projet, ProjetMonolithe, Étape |
| `Relations.base` | *Logs* | Log seul, tri date décroissante | Projet, ProjetMonolithe, Étape, Routine |
| `Relations.base` | *Réflexions* | Pensées | RaisonDetre, Vision, Domaine |
| `Relations.base` | *Knowledge* | Concepts, Documentation, Procedure, Reference, Memento, Etude, Learning | Topic et Domaine, sous le titre Connaissances |
| `Relations.base` | *Ops* | Incident, Changement et Log ; vue historique conservée | Topic uniquement ; pas de seconde vue Logs sur Topic |
| `Relations.base` | *Notes liées* | reste des supports, notes sans type comprises ; exclut les huit types GTD, Topic et les types des vues dédiées Meetings, Logs, Ops, Knowledge et Réflexions | huit types GTD et Topic |
| `Relations.base` | *Projects* | projets historiques Projet et Project | accès conservé via le sélecteur, pas le socle GTD |
| `Deadlines.base` | *Rattachées à la page* | Deadline dont `parent` OU `topic` contient le lien exact de la page, tri `next_due` | Topic, Objectif, Projet, ProjetMonolithe, Étape, Routine ; rattachement direct seulement |
| `Deadlines.base` | *Rattachées au domaine* | même sélection OU `gtd_domaine` facultatif de la Deadline, tri `next_due` | Domaine |
| `Deadlines.base` | *Topic*, *All*, *À venir* | vues historiques conservées ; Topic reste limité à `topic`, À venir applique le préavis | accès existants et sélecteur ; pas le nouveau défaut des Topics |
| `GTD.Visions.base` | *Visions de la raison d'être* | lien direct `gtd_raison_detre` | RaisonDetre |
| `GTD.Domaines.base` | *Domaines de la raison d'être*, *Domaines de la vision* | domaines directement liés, sans remontée indirecte | RaisonDetre, Vision |
| `GTD.Objectifs.base` | *Objectifs de la vision* | objectifs directement liés à la vision, tous états selon le filtre historique | Vision |
| `GTD.Objectifs.base` | *Objectifs actifs du domaine* | objectif `2.actif`, lien direct `gtd_domaine`, hors archives | Domaine ; Objectifs du domaine reste accessible pour les autres états |
| `GTD.Projets.base` | *Projets de l'objectif* | projets et monolithes contributifs par `gtd_objectif`, états historiques conservés | Objectif |
| `GTD.Projets.base` | *Projets engagés du domaine* | Projet ou ProjetMonolithe en `2.actif` ou `5.delegation_agent`, lien exact `gtd_domaine` OU `topic` ; les deux colonnes sont visibles, hors archives | Domaine ; Projets du domaine reste accessible pour les autres états |
| `GTD.Etapes.base` | *Étapes du projet* | étapes rattachées au projet, kanban par statut ; avancement et validation restent distincts | Projet seulement, jamais ProjetMonolithe |
| `GTD.Etapes.base` | *Successeurs directs* | Étape ou ProjetMonolithe non clos, non archivé, dont `gtd_predecesseurs` cite la page ; hors soi | Étape et ProjetMonolithe ; information de contexte, pas une alerte |
| `GTD.Routines.base` | *Routines entretenues du domaine* | routine `1.en_essai` ou `2.active`, lien direct `gtd_domaine`, hors archives | Domaine ; Routines du domaine reste accessible pour les pauses et Revue mensuelle reste inchangée |
| `GTD.Topics.base` | *Topics du domaine* | parent direct OU domaine facultatif, hors soi | Domaine, en référence |
| `Splunk.base` | *Application* | fiches Splunk dont `parent` est la page | SplunkApplication |
| `Splunk.base` | *Related* | fiches Splunk liées à la page dans un sens ou dans l'autre | SplunkDashboard, SplunkLookup, SplunkSavedsearch |
| `Splunk.base` | *All* | toutes les fiches Splunk, par type | accès conservé |

**Callouts minimaux des modèles.** Les bases de travail et les liens de contexte des horizons sont dans un callout `[!abstract]+`, les Deadlines et successeurs dans `[!info]+`, les références (Meetings, Logs, Connaissances, Ops, Réflexions, Notes liées et Topics liés) dans `[!note]+`. Toutes les vues sont en callouts dépliés par défaut (`+`), y compris les références. Les callouts de rappel, qui ne contiennent pas de vue, restent repliés (`-`). Chaque intégration a son titre. Ce choix ne refond pas les sections d'édition ; la mise en page fine et les vues vides relèvent de l'étape « Pages GTD structurées pour leur usage ». Décision de Christian : https://discord.com/channels/1570093649499525302/1575236812933169245/1577457818347511860.

**Une seule liste dynamique de tâches.** Projet, ProjetMonolithe et Étape embarquent `related-tasks` dans `[!success]+ Tâches liées (js)`. Chaque ligne du bloc `dataviewjs`, y compris ses clôtures, est préfixée `> `. Le bloc Tasks brut du modèle Étape est retiré. La routine garde sa tâche récurrente 🔁 à la source et son bloc Réalisation inchangé, sans seconde liste. Les horizons, domaines, objectifs et Topics n'ont pas de liste de tâches par défaut ; une vue directe déjà utilisée reste un choix local à examiner lors de la migration.

`Page-DynHierarchy` n'ajoute pas de deuxième liste aux neuf modèles GTD/Topic. Le repli historique des autres types subsiste seulement si leur corps n'a pas déjà `related-tasks`. `Script_ApplyType` ajoute le corps sur une page neuve ; lorsqu'un même type GTD/Topic a déjà un corps, il le conserve plutôt que d'effectuer une migration implicite ou de recopier ses vues. `parent` reste un texte scalaire ; un parent réel est préservé, une ancienne liste singleton est normalisée, plusieurs parents interrompent l'application sans choix arbitraire.

Les nouvelles vues sont directes, sans `this.<propriété>` ni lecture transitive : seul le chemin du contexte sert à construire son lien exact. Elles ne fusionnent jamais Deadline, `gtd_echeance` et dates Tasks. Les vues historiques conservent leurs filtres antérieurs, qui ne signifient pas toutes « actif » et ne garantissent pas toutes l'exclusion des archives. Les notes existantes, leurs tâches et leurs rattachements ne changent pas avec cette livraison.

Décisions de Christian, 1er décembre 2026 : https://discord.com/channels/1570093649499525302/1575236812933169245/1577433839981301973

Précision ultérieure de Christian : https://discord.com/channels/1570093649499525302/1575236812933169245/1577441762589286442. Meetings est réutilisée telle quelle, EntretienTech inclus, sur Person et sur Topic, Domaine, Projet, ProjetMonolithe et Étape. Aucune vue Réunions séparée n'est conservée. Notes liées exclut aussi EntretienTech, déjà couvert par Meetings.

**Ordre des vues Domaine et Topic.** Le callout Deadlines est la première vue de la page, après le rappel et le contenu manuel initial nécessaire, avant toute autre vue. Le bloc est déplacé à l'identique, sans réordonner les sections manuelles. Décision de Christian du 2 décembre 2026 : https://discord.com/channels/1570093649499525302/1575236812933169245/1577640987889504288.


### Pages Topic (`Script_CreateTopicPages`)

Le script Templater `Script_CreateTopicPages` relève toutes les valeurs de la propriété `topic:` du vault, puis :
- crée dans `pages/` une page `type: Topic` (template `type_Topic`) pour chaque Topic sans page. Un Topic dont le lien `[[Topic]]` se résout déjà vers un fichier, où qu'il soit, n'est pas recréé ;
- convertit en liens les valeurs écrites en texte brut (`topic: Vehicules` → `topic: "[[Vehicules]]"`).

Aucune page existante n'est écrasée ; les dossiers de templates sont ignorés.

---

## Conventions MCP / usage LLM

Cette section documente les comportements et contraintes spécifiques à l'utilisation du MCP `obsidian-vault` (plugin Local REST API v4.1.0, serveur MCP HTTP sur port 27125).

### Règle générale

Toute note créée ou modifiée via MCP **doit respecter les conventions de ce fichier** : frontmatter correct, nouvelles tâches au journal par défaut ou insertion locale explicite, liens utiles sans projet imposé, dates en fin de ligne (avant un éventuel identifiant de bloc).


### Lecture GTD par les vues Bases

Pour lire les projets, étapes et échéances GTD via MCP, utiliser les vues existantes avec `base_query_view`, sans recopier leurs filtres : `GTD.Projets.base#Portefeuille`, `GTD.Etapes.base#Sprint`, `GTD.Etapes.base#Étapes du projet - tableau` (avec `context_path` de la fiche), et `Deadlines.base#À venir` pour les notes Deadline, distinctes des dates Tasks et de `gtd_echeance`. Résoudre les chemins et noms exacts avec `bases_list` et `base_describe`. Suivre la pagination ; un refus ou un résultat incomplet ne prouve pas une absence de données. Le contrat métier de `get_project_tasks` est en cours d’adaptation ; ne pas supposer que la version déployée agrège déjà les étapes.

Discussion Discord : https://discord.com/channels/1570093649499525302/1575236812933169245/1577743949483872496

### Sync LiveSync après écriture

Le plugin LiveSync ne détecte pas automatiquement les fichiers créés via l'API REST (inotify non déclenché depuis l'extérieur du container Docker). Après toute écriture MCP, déclencher la sync manuellement :

```
command_execute: obsidian-livesync:livesync-scan-files
command_execute: obsidian-livesync:livesync-replicate
```

### Zone d'écriture MCP

| Dossier | Opérations autorisées |
|---------|----------------------|
| `pages/` | Créer, lire, modifier des notes et projets |
| `journals/` | Append uniquement (journal du jour) |
| `resources/` | Lecture ; modification des bases si nécessaire |
| Attachments | Écriture possible |
| Notes fleeting | Lecture et retouches possibles |
| `obsidian-templates/` | Lecture/écriture (sync git bidirectionnel — à configurer) |

### Arguments MCP corrects (plugin v4.1.0)

Différences par rapport à l'API REST standard :

**`vault_patch`**
```json
{
  "targetType": "heading",        // "heading", "block", ou "frontmatter"
  "target": "## Texte du titre",  // texte exact du heading cible
  "operation": "append",          // "replace", "prepend", ou "append"
  "content": "contenu à insérer"
}
```
Pas de `oldContent`/`newContent`.

> ⚠️ **`targetType: heading`, `operation: prepend`/`append`** : **non validé en v4.1.0** — comportement non fiable (insertion systématique en début de document, indépendamment du heading visé). Pour les insertions sous un heading, passer par le MCP custom (`create_task`, `log_to_daily`) qui applique un pattern read-modify-write côté serveur. `vault_patch` reste utile pour les autres usages (`targetType: frontmatter`, `targetType: block`).

**`vault_move`**
```json
{ "destination": "pages/nouveau-nom.md" }
```
Pas de `newPath`.

**`search_query`**
Le champ `query` est un **objet JsonLogic**, pas une string :
```json
{ "query": { ">=": [{"var": "stat.size"}, 1] } }
```

**`command_execute`**
```json
{ "commandId": "obsidian-livesync:livesync-scan-files" }
```
Arg obligatoire : `commandId` (pas `command`).

**`vault_get_document_map`** : non supporté (args inconnus en v4.1.0). Ne pas utiliser.

**`search_simple`** : fonctionne normalement avec une string.

### Créer une tâche via MCP

**Voie canonique** : tool `create_task` du **MCP custom `obsidian-mcp`** (port 27200, entrée `obsidian-custom` dans `~/.claude.json`). Il insère sous `### Overdued` du journal du jour avec un pattern read-modify-write fiable (le `vault_patch` natif avec `heading prepend` ciblant `### Overdued` insérait en début de document — voir ⚠️ ci-dessus).

Appel :

```json
{
  "description": "Texte de la tâche",
  "project": "nom-du-projet",         // optionnel — ajoute [[nom-du-projet]]
  "due_date": "YYYY-MM-DD",           // optionnel — ajoute 📅 YYYY-MM-DD en fin de ligne
  "tags": ["#Next"]                   // optionnel — #Todo est ajouté automatiquement
}
```

Structure cible du bloc `## Tasks` dans le journal :

```md

### Écrire sans MCP (fichiers ou ligne de commande)

Décision de Christian du 05/12/2026 : https://discord.com/channels/1570093649499525302/1575236812933169245/1578798601533132902. Le MCP applique ces règles automatiquement. Un agent qui écrit directement dans les fichiers du vault ou par la ligne de commande Obsidian les applique lui-même :

- **Création** : partir de `r_templates/templates/type_<Type>.md` (types GTD, Topic, Deadline) en remplaçant seulement `{{title}}`. Vérifier l'absence du fichier avant de créer et ne jamais écraser une note existante. Une étape va dans le dossier de son projet s'il existe, sinon dans `pages/1. Projets/` ; les autres types suivent la structure de `pages/` décrite ici.
- **Liens** : `parent` est un texte scalaire `"[[Nom]]"`, jamais une liste. Les autres liens structurants (`gtd_projet`, `gtd_predecesseurs`, `topic`, etc.) sont des listes de `"[[Nom]]"`, sans `.md`, avec le chemin `[[dossier/Nom]]` seulement si le nom est ambigu.
- **Types liés** : chaque lien vise le type attendu par le modèle, par exemple `gtd_projet` vers un `GTD-Projet` ou un `GTD-ProjetMonolithe`, `gtd_predecesseurs` vers une `GTD-Etape`.
- **Statuts** : utiliser une valeur exacte du catalogue `r_templates/resources/bases_properties/GTD/<propriété>/` (`gtd_statut_projet`, `gtd_statut_etape`, `gtd_statut_routine`, `gtd_statut_objectif`). Toute autre valeur est une erreur.
- **Tâches** : respecter la section « Modèle de tâches » ; une tâche hors de ce format est invisible pour les vues et le MCP.
- **Modification** : relire la note juste avant d'écrire, ne changer que la partie visée et préserver frontmatter, corps et vues intégrées. Ne pas remplacer une section entière qui contient des vues, comme `## To-dos` d'une étape.
- **Zones interdites** : ne jamais écrire dans `.obsidian/`, `.git/` ni `.trash/` ; ne pas lire ni modifier une note taguée `confidentiel`.
- **Journal d'étape** : ordre antichronologique. Chaque nouvelle entrée `### <date> : <objet>` se place en tête de `## Journal`. Les journaux antérieurs au 05/12/2026 gardent leur ordre d'origine.

## Tasks
- [i] [[✅Tasks|All tasks]] / [[🛠️Projets.base|All projects]]
`button-quicktask`

### Overdued
- [ ] #Todo #Next Description [[lien-projet]] 📅 YYYY-MM-DD   ← inséré ici
### Next
```

Puis déclencher LiveSync (voir ci-dessus).

### Créer une note projet via MCP

**Ne jamais créer une note projet en écrivant le frontmatter manuellement.** Toujours utiliser le template `type_Props-Projet.md` (dossier `templates/`).

Depuis l'interface Obsidian, utiliser le bouton de sélection de type (disponible sur toute page classique) ou lancer la commande Templater. Si une création via MCP est nécessaire, créer d'abord un fichier vide, puis déclencher l'application du template via `command_execute`.

---

## Ressources clés

- `r_templates/resources/✅Tasks.md` : vue globale des tâches `#Todo`.
- `r_templates/resources/🛠️Projets.base` : base des projets historiques ; les projets modernes utilisent `GTD.Projets.base`.
- `r_templates/resources/📥Inbox.md` : tri quotidien des notes, avec `r_templates/resources/bases/GTD.Inbox.base` ; ce n'est pas un dossier de capture.
- `type_Props-Projet.md` : ancien modèle projet ; modèles modernes `type_GTD-*.md`.
- `Props-Archived.md` : archivage ; `Props-AddToJournal.md` : lien vers le journal du jour.
- `Script_GenerateTypeTemplates.md` : génération des modèles de types manquants.
- `Relations.base` : notes connexes ; `Deadlines.base` : échéances ; `Splunk.base` : fiches Splunk.
- `Script_CreateTopicPages.md` : création des pages Topic manquantes et conversion des valeurs en liens.
- `Page-Journal.md` : modèle du journal quotidien.
- `properties/type/` : types historiques ; `r_templates/resources/bases_properties/` : schémas et types modernes.


## Pages de pilotage GTD

Les pages sont regroupées dans `r_templates/resources/GTD - Pilotage/` ; la note `GTD - Pilotage.md` sert de note de dossier et de point d’entrée. Chaque page a un rôle unique : [[GTD - OnePager]] pour lire, [[GTD - Sprint]] et [[GTD - Portefeuille]] pour décider, [[GTD - Contrôles]] pour le détail des signalements. [[GTD - Portefeuille]] contient le kanban des projets (revue mensuelle), [[GTD - Sprint]] le kanban des étapes et monolithes liés à un projet actif (revue hebdomadaire). Le regroupement est fait sur les propriétés de statut éditables afin que le déplacement d’une carte mette à jour la fiche.

Le Portefeuille intègre aussi la vue `Revue mensuelle` de `GTD.Routines.base` (routines non abandonnées, groupées par domaine). Les contrôles des routines (domaine, tâche récurrente ouverte) figurent dans [[GTD - Contrôles#Objectifs, domaines et routines]] ; une routine en essai ou active compte comme engagement de son domaine.

Les bases restent centralisées dans `r_templates/resources/bases/`. Les vues de tableau antérieures restent disponibles avec le suffixe « — tableau ». Les projets monolithes participent aux deux kanbans ; une étape partagée figure une seule fois au sprint et reste éligible si au moins un parent est actif.

Charge : un seul nombre, projets et monolithes engagés plus étapes en charge ; un monolithe compte une fois, comme projet. Seuil d’alerte unique, 10 par défaut, réglé par la propriété `seuil_charge_gtd` de `GTD - Pilotage.md` (mode d’emploi : [[GTD - Régler le seuil d'alerte]]). Les dépassements sont signalés ; aucune limite ni transition de statut n’est appliquée automatiquement.

[[GTD - Contrôles]] regroupe sur une seule page les quatre familles de signalements (projets, étapes, objectifs, domaines et routines, rattachements et statuts) et utilise la vue Dataview en lecture seule `r_templates/scripts/gtd-review.js`. Le typage repose sur `type`, les rattachements sur les liens GTD explicites, et les objets archivés sont exclus du travail actif. Le contrôle des liens utilise la résolution de liens d’Obsidian, y compris les étapes partagées. Pour les seuls contrôles structurels GTD, les modèles et journaux ne sont pas considérés comme des données à contrôler. La section distincte « Tâches Tasks » examine aussi les lignes des journaux, seulement par leurs liens directs, sans modifier ces contrôles structurels.


Une `gtd_echeance` strictement antérieure à aujourd'hui (date locale) est signalée dans [[GTD - Contrôles]] pour un projet, monolithe ou étape non terminé ni abandonné et non archivé, avec la fiche, l'échéance et les jours de retard. Le monolithe utilise son statut projet ; les projets en attente ou en pause restent concernés par ce seul contrôle de date. Les objectifs, les préavis et les fiches `Deadline` sont hors de ce signalement.

## Fiches de propriétés des bases

Le catalogue est [[r_templates/resources/bases_properties/bases_properties|Schémas de propriétés]]. Organisation par **schéma général** : `Commun`, `GTD`, `CPT`, `RCT`, `SRC`. Une propriété est définie une seule fois dans son schéma ; les bases et modèles qui l’utilisent s’y réfèrent. Les champs génériques sont définis dans `Commun`. Les fiches de types des familles codifiées sont centralisées dans le catalogue du schéma, sans copie parallèle dans `properties/type/` ; les types historiques hors BDD restent dans leur registre existant.

Une propriété sans pages enfants est une fiche directe `<Schéma>/<propriété>.md`. Un dossier `<Schéma>/<propriété>/` avec une note du même nom n’existe que lorsqu’il contient des pages enfants de valeurs fixes prévues par le schéma (types d’objets, statuts, supports de source). Aucun dossier supplémentaire n’est créé pour une simple fiche feuille.

Un sous-dossier propre à une base ne doit être créé qu’en présence d’une véritable extension spécifique non couverte par le schéma général. Une variante de formule d’affichage se documente dans la fiche commune de cette formule et ne justifie pas plusieurs définitions de la même propriété.

**Confidentialité : ne jamais créer de pages de valeurs propres à l’utilisateur.** Cela couvre notamment les comptes, catégories personnelles, moyens de paiement, personnes, libellés et autres valeurs relevées dans les données. Ne pas les collecter pour produire des exemples, listes observées ou suggestions dans les ressources. Les définitions structurelles des champs sont conservées ; leurs valeurs privées restent uniquement dans les données et réglages concernés.

Les pages de valeurs autorisées reproduisent le modèle existant : propriété et valeur fixe dans le frontmatter, puis définition. Les formules et propriétés de fichier sont en lecture seule. Le typage natif Obsidian reste un réglage global du vault ; la documentation ne le modifie pas.


## Format des statuts modernes

Les propriétés de statut modernes suivent `^\d+\.(?<description>[a-z_]+)$` : numéro, point littéral, description en minuscules sans accent avec underscores entre les mots. Exemples : `2.actif`, `3.en_cours`, `1.a_consulter`. Les clés de propriété restent inchangées.

Cette convention s’applique aux statuts GTD, Sources et Recettes, dans les données, modèles, fiches de valeurs, vues, kanbans et contrôles. Les champs historiques `statut` et `status` (ancien workflow/Operon) ainsi que `r_templates/properties/statut/` restent inchangés. Les champs métier privés qui ne sont pas des propriétés de statut, comme l’état d’une charge, ne sont pas recodés par cette migration.

Le numéro 0 sert au cadrage agent en GTD ; les états ouverts peuvent utiliser 1 à 7 selon le workflow, 8 une réussite et 9 un abandon. Sources : `1.a_consulter`, `2.en_cours`, `3.reference`, `8.termine`, `9.abandonne`. Recettes : `1.a_tester`, `2.en_test`, `3.teste`, `8.valide`, `9.abandonne`. Routines : `1.en_essai`, `2.active`, `3.en_pause`, `9.abandonnee`. La distinction entre un essai en cours et un essai terminé est conservée.

Les définitions et noms des fiches de valeurs suivent le même format, au niveau de leur schéma partagé. Aucun catalogue de valeurs privées n’est créé.

Pour `gtd_statut_etape`, `1.en_attente` signifie « En attente » et `2.a_demarrer` « À démarrer », y compris sur les monolithes. Les modèles démarrent en `1.en_attente`. Le référentiel complet est [[r_templates/resources/bases_properties/GTD/gtd_statut_etape/gtd_statut_etape|gtd_statut_etape]]. Pour `gtd_statut_projet`, les valeurs sont `0.cadrage_agent`, `1.en_attente`, `2.actif`, `3.en_pause`, `4.bloque`, `5.delegation_agent`, `8.termine` et `9.abandonne`. Le [[r_templates/resources/bases_properties/GTD/gtd_statut_projet/gtd_statut_projet|catalogue projet]] fait foi ; ne pas confondre `4.bloque` (projet) avec `4.bloquee` (étape).


## Cadrage et délégation aux agents

Projets : ajout de `0.cadrage_agent` et `5.delegation_agent`. Étapes : ajout de `0.cadrage_agent` et `5.delegation_agent`. Les valeurs sont définies une seule fois dans les propriétés du schéma GTD.

Les projets `2.actif` et `5.delegation_agent` comptent dans la charge et dans les liens parents actifs du Sprint. Le projet `4.bloque` reste ouvert et apparaît au Portefeuille ; il ne compte ni comme projet actif/engagé ni dans la charge projet et ne rend pas ses étapes éligibles au Sprint à lui seul. Aucun contrôle nouveau n’est attaché à ce statut. Les étapes `3.en_cours`, `5.delegation_agent`, `6.delegue` et `7.validation` comptent dans la charge. Un seul parent engagé suffit pour une étape partagée. Les états de cadrage 0 ne comptent pas dans la charge. Aucun statut de fiche existante n’est changé automatiquement.

Le dossier de pilotage est `r_templates/resources/GTD - Pilotage/`. Une seule ligne de liens dynamiques rappelle les projets engagés au-dessus du kanban Sprint et les objectifs actifs au-dessus du kanban Portefeuille. Ces rappels excluent les objets archivés et ne recopient aucune valeur utilisateur dans des fiches de propriétés.


## Dépendances et délégation des étapes

`gtd_predecesseurs` est une liste de liens, configurée comme Liste dans Obsidian et ajoutée aux modèles d’étape et de monolithe. Les fiches existantes reçoivent une liste vide si le champ est absent ; aucun lien n’est inventé. Les cibles autorisées sont des `GTD-Etape` ou `GTD-ProjetMonolithe`, y compris dans d’autres projets. Ce sont des dépendances, pas des parents hiérarchiques.

Une dépendance est satisfaite quand le prédécesseur est `8.terminee`. Les abandons, liens invalides, auto-dépendances et cycles sont à revoir. Les contrôles ne signalent pas une dépendance ouverte en elle-même, seulement les étapes déclarées « À démarrer » ou engagées trop tôt. Ils ne modifient jamais automatiquement les statuts. La propriété est définie une seule fois dans le schéma GTD, sans pages de valeurs privées.

Le statut d’étape `6.delegue` signifie délégué à une autre personne, de manière implicite. `5.delegation_agent` reste réservé aux agents. Les deux délégations comptent dans la charge en cours et nécessitent un projet parent actif ou délégué. Aucun statut de délégation humaine n’est ajouté aux projets ; les statuts historiques sont conservés.

La vue `Étapes du projet` de `GTD.Etapes.base` est un kanban par statut d’étape, avec le même filtre de rattachement au projet courant. L’ancienne vue reste disponible sous `Étapes du projet — tableau`. Les dépendances restent visibles sans masquer automatiquement les cartes bloquées.

## Création GTD depuis une sélection
La commande unique `Script-CreateChildPage` crée désormais toute page enfant par le parcours décrit dans [[CONVENTIONS#Créer une page enfant sans `Parent @` dans son titre]]. Avec une sélection, son texte nettoyé donne directement le nom ; sans sélection, le titre est demandé comme avant. Le type reste choisi explicitement. Les champs et statuts initiaux sont ceux du modèle sélectionné ; `parent` désigne la page de départ, et ne remplace aucun rattachement métier GTD attendu.

La protection/restauration de la sélection, le refus des doublons et le remplacement sûr par un lien sont conservés de l’ancien convertisseur. La déduction automatique Projet/Étape, l’héritage des liens GTD, le rangement spécialisé et le transfert du texte dans le corps ne s’appliquent plus. Pour préserver les marqueurs et dates Tasks, sélectionner seulement le libellé. Mode d’emploi : [[GTD - Créer depuis la sélection]]. Réglages manuels, plugins et recette native : [[Configuration Obsidian pour reprise de r_templates]].

## Validation des étapes

`7.validation` signifie résultat produit, en attente de validation avant `8.terminee`. Cette valeur appartient au schéma partagé `gtd_statut_etape`, y compris pour le volet étape des monolithes ; aucun statut projet n’est ajouté. Elle est placée entre `6.delegue` et `8.terminee` dans le Sprint et le kanban des étapes du projet.

Une étape en validation reste ouverte, compte dans la charge et nécessite au moins un projet parent actif ou délégué. Seule une étape `8.terminee` lève les dépendances. Les modèles gardent leurs statuts initiaux et aucune fiche existante ne change automatiquement de statut.

## Auto-liens des fiches GTD

Les fiches `GTD-RaisonDetre`, `GTD-Vision`, `GTD-Domaine`, `GTD-Objectif`, `GTD-Projet`, `GTD-ProjetMonolithe` et `GTD-Routine` portent leur auto-lien typé dans `gtd_raison_detre`, `gtd_vision`, `gtd_domaine`, `gtd_objectif`, `gtd_projet` (y compris monolithe) ou `gtd_routine`. La valeur est une liste avec `[[Nom exact de la fiche]]`. Aucun champ d’auto-lien typé n’est inventé pour les étapes.

Les **huit types GTD**, Étape comprise, préremplissent aussi `parent` avec le lien littéral `"[[{{title}}]]"` vers leur propre titre. Conserver les guillemets doubles, les auto-liens et tous les autres parents. Cet auto-parent est une identité de préremplissage, pas un ascendant réel ; il ne satisfait aucun rattachement supérieur attendu. Ne pas remplacer le placeholder par du code Templater dans le modèle.

Le seul auto-lien `gtd_projet` d’un monolithe est accepté comme identité ; il ne rend pas le monolithe parent d’étapes. Les auto-dépendances `gtd_predecesseurs` restent invalides.

Une note ordinaire peut conserver `gtd_routine` ou d’autres anciens liens GTD, ainsi que son `parent` existant. Aucun lien GTD n’est requis pour un Log et aucun contrôle de multirattachement GTD ne s’applique aux notes ordinaires. Les modèles et workflows GTD restent propres aux huit types.

Décision actuelle : https://discord.com/channels/1570093649499525302/1575236812933169245/1576601081838829621

## Topics transversaux, hors GTD

Chaque domaine est systématiquement aussi un Topic : sa fiche garde l’unique `type: GTD-Domaine` et porte son propre lien dans `topic`, en conservant les autres Topics. Ce rôle transversal est légitime, pas seulement une compatibilité historique. Ne pas créer une seconde fiche ou ajouter un second type pour le matérialiser.

Le type `Topic` reste indépendant et hors GTD. L’identité thématique systématique des domaines ne transforme pas tous les Topics en objets GTD et n’élargit pas le signalement d’absence de Topic hors `pages/`.

Décision sur le rôle des domaines : https://discord.com/channels/1570093649499525302/1575236812933169245/1576614789067571321

Le type canonique est `Topic`, la propriété commune est `topic` et le modèle existant est `type_Topic.md`. Les Topics sont **hors GTD** et transversaux à toutes les notes. La base [[GTD.Topics.base]] garde son chemin historique ; son nom ne définit pas une appartenance GTD.

Sous `pages/`, hors archives, hubs et notes techniques, le rattachement minimum est **`topic` OU `parent` renseigné**. Une note avec un parent n’a pas besoin d’un Topic additionnel. **`relations` seul ne satisfait pas ce critère.** Hors `pages/`, notamment dans `fleeting/`, `bases/`, `briefings/` et `journals/`, cette obligation de rattachement minimum ne s’applique pas. Une note du périmètre générique reste à trier seulement si `topic` et `parent` sont tous deux absents, sans rattachement inventé ni suppression automatique.

Les contrôles structurels GTD restent indépendants : un objet GTD dans `bases/` reste contrôlé pour son ascendant et ses propriétés GTD attendues. L’auto-parent GTD remplit la présence du rattachement minimum générique, mais ne valide jamais un ascendant GTD structurel. Domaine → `gtd_vision` OU `gtd_raison_detre` reste notamment inchangé. Les loisirs, la curiosité et le plaisir sont des intérêts légitimes sans objectif productif.

Le domaine d’un Topic est **facultatif**. Son organisation peut utiliser un `parent` direct ; conserver les parents existants et un éventuel `gtd_domaine`, sans exiger ce dernier. L’auto-topic identifie la fiche mais n’est pas un rattachement à un domaine. L’absence de domaine n’est pas une incohérence GTD sur un Topic. La vue « Sans domaine », si conservée, reste une exploration facultative.

`topic` ne remplace ni un parent direct ni les liens GTD propres aux objets d’action. Il n’impose pas de lien GTD aux Log, Meeting, Pensées ou fleeting. Un Topic n’a pas de workflow d’action, ne compte ni au Sprint, ni dans la charge, ni comme engagement actif d’un domaine.

Références canoniques : [[r_templates/properties/type/Topic|Type Topic]] et [[r_templates/resources/bases_properties/Commun/topic|Propriété topic]]. Restaurer la clé en conservant l’union des liens ; préserver les anciennes cibles vers des domaines sans retyper ou dupliquer ces domaines.

La vue « À trier candidate » reste expérimentale, distincte de la règle normale ; sa définition courante se lit dans [[GTD.Inbox.base]]. Ce n’est pas une alerte d’absence de Topic hors `pages/`. Sortir de cette candidate ne prouve ni le rattachement minimum `topic` OU `parent` sous `pages/` ni la complétude structurelle d’un objet GTD.

Décision actuelle de Christian, 29 novembre 2026 : https://discord.com/channels/1570093649499525302/1575236812933169245/1576601081838829621

### Décisions antérieures remplacées

Précision de portée initiale du 29 novembre 2026 : https://discord.com/channels/1570093649499525302/1575236812933169245/1576611348895371355

La dernière décision https://discord.com/channels/1570093649499525302/1575236812933169245/1576615690066989251 remplace l’obligation de Topic, même limitée à `pages/`, par le rattachement minimum `topic` OU `parent` sous `pages/`, hors archives, hubs et notes techniques. `relations` seul ne suffit pas. Hors `pages/`, ce minimum n’est pas imposé ; les contrôles structurels GTD restent indépendants.

Les décisions du 25 novembre 2026 et les décisions antérieures du 29 novembre 2026 qui intégraient les Topics dans la branche documentaire GTD, imposaient un domaine au Topic, utilisaient `GTD-Topic` / `gtd_topic`, ou exigeaient un rattachement métier unique sur les notes ordinaires sont remplacées par la décision ci-dessus. Elles ne sont pas présentées comme ayant toujours exprimé le modèle actuel.

Trace de la décision documentaire antérieure, désormais remplacée sur ces points : https://discord.com/channels/1570093649499525302/1575236812933169245/1576584470323138671


## Hubs : pages de dossiers de bases uniquement

Le type exact `hub` est limité aux notes d'accueil de dossiers de bases, habituellement `bases/<Collection>/<Collection>.md`, et à leurs modèles sous `r_templates/resources/bases_folders/`. Il ne désigne plus une simple page de navigation, un projet ni un sujet. Cette règle remplace l'ancien usage générique de `Hub` et ses anciennes propriétés optionnelles.

Le modèle historique `type_Hub.md` produit maintenant `type: hub` et la base correspondant au titre. Les contenus et vues des notes de dossier existantes sont préservés. Tous les hubs sont exclus globalement des vues Inbox, y compris la candidate ; l'exclusion tolère aussi l'ancienne casse `Hub`.

Référence : [[Hub|Définition du hub]]. Décision : https://discord.com/channels/1570093649499525302/1575236812933169245/1576583577544429661
