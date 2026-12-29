# r_templates : modèle GTD pour Obsidian

**Ce dossier définit comment fonctionne un vault Obsidian organisé en GTD.** Il contient les modèles de notes, les lanceurs Templater, les vues (Bases et Dataview), les pages de pilotage et les règles qu'un agent doit suivre pour écrire correctement dans le vault. Il ne contient aucune donnée personnelle et ne dépend d'aucun serveur.

**Commencer ici, puis lire [[CONVENTIONS]].** Ce README dit quoi copier, dans quel ordre, quoi adapter et comment vérifier. CONVENTIONS donne les règles détaillées.

## Ce que contient le modèle

| Partie | Contenu | Statut |
|---|---|---|
| Noyau GTD | 8 types GTD (raison d'être, vision, domaine, objectif, projet, projet monolithe, étape, routine), Topic, Deadline, Hub ; bases `GTD.*`, `Deadlines`, `Relations` ; pages `resources/GTD - Pilotage/` ; schémas `resources/bases_properties/Commun` et `GTD` | Indispensable |
| Socle | Journal du jour, archivage, boutons, vue Tasks, lanceurs `templater/`, vues `scripts/`, tests `tests/` | Indispensable |
| Notes ordinaires | Types Log, Meeting, Decision, Person, Concepts, Documentation, Procedure, Reference, etc. (`templates/type_*.md`, `properties/type/`) | Optionnel, générique |
| Skills agent | `skills/obsidian-notes`, `skills/obsidian-gtd-tasks` : choix de l'objet et écriture correcte par un agent ; `skills/gtd-revues` : conduite des revues (Inbox, hebdomadaire, mensuelle, contrôles) | Indispensable pour un agent |
| Module Sources (SRC) | Fiches de sources bibliographiques (livre, article, cours, film, podcast, etc.) : `templates/type_SRC-*.md`, `templates/Fiche-Source.md`, base `resources/bases/Sources.base`, schéma `resources/bases_properties/SRC/` | Optionnel : ne pas copier si inutile |
| Module Splunk | Quatre types de fiches (application, dashboard, lookup, recherche sauvegardée) : `templates/type_Splunk*.md`, `properties/type/Splunk*.md`, base `resources/bases/Splunk.base` | Optionnel : ne pas copier si inutile |
| Historique | Ancien champ `statut` (`properties/statut/`) et base `🛠️Projets.base` | Optionnel, lu par les vues historiques |

**Ce qui n'est pas dans ce modèle.** Les modules personnels du vault d'origine (comptes, recettes, listes de voyage, réglages de navigation) en ont été retirés. Les modules Sources et Splunk sont conservés comme **optionnels** : ils ne servent pas au noyau GTD et peuvent être omis sans effet sur lui. Le serveur MCP, sa configuration et la synchronisation du vault sont hors périmètre : un agent les découvre dans son propre environnement.

## Prérequis

Obsidian récent avec le cœur **Bases** activé. Plugins tiers à installer (relever les versions testées dans le vault d'origine avant diffusion : *à compléter*) :

| Plugin | Usage | Obligatoire |
|---|---|---|
| Templater | lanceurs, choix du type, page enfant, fleeting | oui |
| Dataview, requêtes JavaScript activées | vues `scripts/*.js`, contrôles GTD, tâches liées | oui |
| Tasks | tâches `#Todo`, statuts, récurrences | oui |
| Buttons | boutons de `Boutons.md` (type, archivage, journal, tâche) | oui |
| Extension fournissant la vue `kanban` des Bases | kanbans Sprint, Portefeuille, Étapes | non (vues tableau en repli) |

Plugins de base à activer : Modèles (Templates), Notes quotidiennes (Daily notes).

Node.js 20 ou plus est utile pour lancer les tests, pas pour utiliser le vault.

## Ordre d'installation

1. **Sauvegarder le vault cible**, ou travailler d'abord dans un vault de test.
2. **Copier `r_templates/`** à la racine du vault, sans changer son nom (voir « Adapter »).
3. **Créer les dossiers de données** : `pages/`, `pages/4. Archives/`, `journals/`, `fleeting/`, `bases/` et les collections GTD sous `bases/` (`GTD.RaisonsDetre`, `GTD.Visions`, `GTD.Domaines`, `GTD.Objectifs`, `GTD.Projets`, `GTD.ProjetsMonolithes`, `GTD.Etapes`, `GTD.Routines`). Copier dans chaque collection la note de dossier de `resources/bases_folders/<Collection>/`.
4. **Installer et activer les plugins** ci-dessus.
5. **Régler les plugins** selon [[Configuration Obsidian pour reprise de r_templates]] : dossier Modèles `r_templates/templates`, dossier Templater `r_templates/templater`, règles de dossier, commandes d'insertion, filtre Tasks `#Todo`, notes quotidiennes `journals/` avec `Page-Journal`.
6. **Déclarer les types de propriétés** : `parent` en Texte, liens multiples (`topic`, `relations`, `gtd_*`, `gtd_predecesseurs`) en Liste, `type` et statuts en Texte, `gtd_echeance` en Date.
7. **Créer une première fiche de chaque niveau** avec le bouton « Définir le type » ou `Script-CreateChildPage`, jamais en écrivant le frontmatter à la main.

## Adapter

**Les noms de dossiers sont écrits en dur.** La liste complète et les fichiers à modifier sont dans [[Configuration des dossiers]]. Le plus simple est de garder les mêmes noms.

**À adapter dans tous les cas.**

- Le modèle de journal `templates/Page-Journal.md` : sections à votre goût.
- Le seuil d'alerte de charge : propriété `seuil_charge_gtd` de [[GTD - Pilotage]].
- Les dossiers exclus `r_wiki/` et `r_knowledge_base_pro/` dans les vues : propres au vault d'origine, sans effet s'ils n'existent pas.

## Vérifier que la migration a réussi

1. `node --test tests/` depuis `r_templates/` : tous les tests passent.
2. Vault vide : [[GTD - Pilotage]], [[GTD - Contrôles]] et [[GTD - Inbox]] s'affichent sans erreur et sans signalement.
3. Créer cinq fiches fictives (raison d'être, domaine, projet, étape, routine) liées entre elles : elles apparaissent au Portefeuille et au Sprint ; une étape sans projet apparaît dans les contrôles.
4. Créer `- [ ] #Todo essai [[<projet fictif>]] 📅 <date passée>` dans le journal du jour : la tâche apparaît dans la fiche du projet et dans « Overdued ».
5. Tester les symboles Tasks `[/]`, `[>]`, `[x]`, `[-]` : les ouverts restent visibles, les terminés disparaissent.
6. Archiver une fiche avec `Props-Archived` : elle sort des vues actives.
7. Supprimer les fiches fictives.

## Ce qui ne se migre pas

- Les données (notes, journaux, tâches) : seul le modèle est copié.
- Les réglages d'interface : raccourcis, thème, réglages des plugins sont à refaire à la main.
- La synchronisation entre appareils et tout serveur d'accès (MCP, API) : à choisir et configurer dans l'environnement cible.
- Les liens de décisions internes du vault d'origine : les dates sont conservées dans CONVENTIONS, pas les discussions.

## Pour un agent

Charger les skills portables `skills/obsidian-notes/SKILL.md` et `skills/obsidian-gtd-tasks/SKILL.md`, plus un skill local décrivant l'accès au vault (outil, droits, synchronisation). Lire dans cet ordre : ce README, [[CONVENTIONS]] (sections « Modèle de tâches », « Typage des BDD », « Écrire par un agent »), [[GTD - Modèle de délégation aux agents]], puis [[GTD - Procédure de migration Obsidian vers GTD pour LLM]] pour migrer un vault existant. Pour accompagner l'utilisateur dans une revue hebdomadaire, mensuelle ou un contrôle de cohérence, charger `skills/gtd-revues/SKILL.md`. Ne jamais lire ni modifier une note taguée `confidentiel`. Une écriture hors Obsidian n'exécute pas Templater : partir du modèle `type_<Type>.md` et remplacer `{{title}}`.
