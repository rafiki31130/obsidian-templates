---
type: Documentation
---

# Configuration des dossiers

**Cette note regroupe les dossiers, notes et tags que les scripts et les bases du modèle supposent.** Ils sont écrits en dur dans plusieurs fichiers : il n'existe pas encore de constante unique. Avant d'utiliser le modèle dans un autre vault, soit créer exactement ces dossiers, soit modifier chaque fichier listé ci-dessous. Relevé fait le 2026-12-08 sur l'édition portable.

## Valeurs attendues

| Constante | Valeur du modèle | Rôle |
|---|---|---|
| Dossier du modèle | `r_templates/` | Emplacement de ce modèle. Les vues `dv.view("r_templates/scripts/…")` et les lanceurs Templater l'utilisent. |
| Notes libres | `pages/` | Notes, projets et Topics. Seul périmètre du contrôle « Pages sans Topic ni parent ». |
| Archives | `pages/4. Archives/` | Sous-dossier exclu des vues actives. |
| Dossier de projets par défaut | `pages/1. Projets/` | Destination d'une étape sans dossier de projet, pour un agent qui écrit hors Obsidian. |
| Journaux | `journals/` | Notes quotidiennes `YYYY-MM-DD.md`, sans frontmatter. Source de l'Inbox des tâches. |
| Notes éphémères | `fleeting/` | Créées par `Inline-FleetingNote`. |
| Collections | `bases/` | Fiches des collections (par exemple `bases/GTD.Projets/`). |
| Briefings | `briefings/` | Source de tâches facultative, lue par `task-contexts.js`. |
| Corbeille | `.trash/` | Exclue de toutes les vues. |
| Autres miroirs exclus | `r_wiki/`, `r_knowledge_base_pro/` | Dossiers propres au vault d'origine, exclus des vues GTD. Sans effet s'ils n'existent pas ; à remplacer par vos propres dossiers à exclure. |
| Note de pilotage | `GTD - Pilotage` | Porte la propriété `seuil_charge_gtd` (10 par défaut). |
| Note des contrôles | `GTD - Contrôles` | Cible des liens du tableau de synthèse. |
| Tag d'archivage | `archived` | Masque une note des vues actives. |
| Tag de confidentialité | `confidentiel` | Convention d'usage : un agent ne lit ni ne modifie ces notes. Aucun script ne le lit. |
| Tag de tâche | `#Todo` | Filtre global du plugin Tasks et des vues de tâches. |

## Fichiers à modifier si une valeur change

**Scripts Dataview (JavaScript).**

- `scripts/gtd-review.js` : `r_templates`, `r_wiki`, `r_knowledge_base_pro`, `.trash`, `journals` (exclusions, ligne 8) ; `4. Archives` et `archived` (ligne 6) ; `pages/` (ligne 129) ; `GTD - Pilotage` et `seuil_charge_gtd` (lignes 155-156) ; `GTD - Contrôles` (ligne 180).
- `scripts/task-contexts.js` : `pages`, `journals`, `fleeting`, `bases`, `briefings`, `4. Archives`, `#archived` (lignes 58-61) ; `journals/` (lignes 74 et 94).
- `scripts/related-tasks.js` : chemin `r_templates/scripts/task-contexts`.
- `scripts/child-pages.js` et `scripts/related-projects.js` : tag `archived` (constante `TAG_ARCHIVED`).

**Lanceurs Templater.**

- `templater/Inline-FleetingNote.md` : dossier `fleeting` et chemin `r_templates/templater/Page-FleetingNote.md`.
- `templater/Page-DynHierarchy.md` : chemins `r_templates/scripts/related-tasks`, `related-projects`, `child-pages`.
- `templater/Script_CreateTopicPages.md` : dossier `pages` (constante `TOPIC_DIR`).

**Bases (`resources/bases/*.base`).** Les filtres YAML ne savent pas lire une variable : chaque fichier doit être modifié.

- `pages/4. Archives`, `archived`, `r_templates`, `r_wiki`, `r_knowledge_base_pro`, `.trash`, selon le fichier : `Deadlines`, `GTD.Domaines`, `GTD.Etapes`, `GTD.Inbox`, `GTD.Objectifs`, `GTD.Projets`, `GTD.ProjetsMonolithes`, `GTD.RaisonsDetre`, `GTD.Routines`, `GTD.Topics`, `GTD.Visions`, `Relations` et `🛠️Projets`.
- `pages`, `bases`, `fleeting`, `journals` : `GTD.Inbox.base` (périmètre de tri).

**Pages et modèles.**

- `resources/GTD - Pilotage/GTD - OnePager.md` : `GTD - Pilotage`, `seuil_charge_gtd`, `journals`, `archived`, exclusions `r_*` et `.trash`.
- Pages de pilotage, `Boutons.md`, `scripts/*.md` et modèles `type_GTD-Etape`, `type_GTD-Projet`, `type_GTD-ProjetMonolithe` : chemin `r_templates/scripts/…` dans les blocs `dataviewjs`.
- Réglages Templater du vault : dossier `r_templates/templater` et règles de dossier (voir [[Configuration Obsidian pour reprise de r_templates]]).

## Pourquoi pas de constante unique pour l'instant

**Une constante dans les scripts ne suffirait pas.** Treize des vingt et un fichiers de code concernés sont des bases, qui ne peuvent pas lire une valeur partagée. Les scripts pourraient lire cette note avec `dv.page("Configuration des dossiers")`, mais ce changement modifierait des vues en production et demanderait une recette native complète. Il est proposé comme évolution séparée, après validation. En attendant, garder les noms de dossiers ci-dessus est la voie la plus simple.

## Vérifier après adaptation

1. Rechercher l'ancienne valeur dans `r_templates/` : aucun résultat ne doit rester.
2. Lancer `node --test tests/` depuis `r_templates/` : tous les tests doivent passer.
3. Ouvrir [[GTD - Pilotage]], [[GTD - Contrôles]] et [[GTD - Inbox]] : elles doivent s'afficher sans erreur.
