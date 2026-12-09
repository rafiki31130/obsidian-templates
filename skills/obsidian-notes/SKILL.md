---
name: obsidian-notes
description: Interagir avec un vault Obsidian organisé selon le modèle GTD de r_templates — lire, écrire, retrouver et capitaliser tout type de note (fiches GTD, pages libres, Topics, fleeting notes, tâches, checklists, listes `#list/`, logs et journal). Déclenche ce skill dès que l'utilisateur demande de noter, consigner, capturer, mettre à jour, retrouver ou synthétiser quelque chose dans ses notes, y compris implicitement (« mets ça dans la note », « on en est où sur X », « ajoute une tâche », « note cette idée », « ajoute ça à ma liste »). À utiliser avant toute lecture ou écriture dans le vault pour choisir le bon objet, le bon geste et le bon emplacement.
---

# Vault Obsidian GTD

Ce skill dit **quel objet choisir, avec quelle granularité, et dans quel ordre opérer pour ne rien écraser**. Il ne décrit ni le transport (serveur, API, fichiers), ni la synchronisation, ni les droits : ces points relèvent du **skill local du vault**, à charger avec celui-ci s'il existe. En cas d'écart, le skill local prime.

Source de vérité : `r_templates/README.md` puis `r_templates/CONVENTIONS.md`. Dossiers et constantes : `r_templates/resources/Configuration des dossiers.md`.

## Choisir l'objet avant l'outil

| Nature de l'information | Objet |
|---|---|
| Résultat à atteindre avec une fin identifiable | Fiche `GTD-Projet` (ou `GTD-ProjetMonolithe` si une seule étape) |
| Lot de travail d'un projet | Fiche `GTD-Etape` liée par `gtd_projet` |
| Activité récurrente sans fin | Fiche `GTD-Routine` |
| Sujet durable (domaine, pièce, thème) | Page `Topic` |
| Documentation, note de fond | Page libre sous `pages/` |
| Capture rapide, inventaire, idée à trier | Fleeting note |
| Action suivie ou datée | Tâche `#Todo` au journal du jour |
| Étapes locales d'une note, sans suivi global | Checklist locale `- [ ]` sans `#Todo` |
| Item réutilisable par contexte | Liste `#list/<Contexte>` |
| Événement daté, observation ponctuelle | Log du journal |

Le journal du jour est la destination par défaut d'une tâche, d'un log ou d'un item de liste sans hub évident. Ne pas créer une fiche pour « ranger » une phrase.

## Règles générales

- **Situer avant d'écrire.** Retrouver les projets actifs (`GTD-Projet` et `GTD-ProjetMonolithe` au statut ouvert) et la fiche exacte. Le basename est la clé des wikilinks.
- **Vérifier avant de créer.** La plupart des créations ne sont pas idempotentes : rejouer produit un doublon. Après un résultat incertain, relire avant toute relance.
- **Écrire au plus étroit.** Cartographier la note (titres, blocs), puis patcher une section ; ne jamais réécrire un fichier existant entier.
- **Ne jamais inventer un frontmatter.** Les modèles `r_templates/templates/type_<Type>.md` sont la source. Une écriture hors Obsidian n'exécute pas Templater : recopier le modèle et remplacer `{{title}}`. Modifier une propriété par fusion ciblée.
- **Première ligne du corps vide** après le `---` de fermeture.
- **Ne jamais lire ni modifier une note taguée `confidentiel`.** Ne pas écrire dans `r_templates/`.
- **Rendre compte** en une ligne : objet, fichier, liens, avec un lien `obsidian://open?file=<chemin encodé>`.

## Rattachement

| Propriété | Sens |
|---|---|
| `gtd_projet`, `gtd_domaine`, `gtd_objectif`, … | Liens métier GTD (listes de wikilinks) |
| `parent` | Hiérarchie structurelle, texte scalaire `"[[Nom exact]]"` ; sur une fiche GTD, l'auto-parent n'est pas un ascendant |
| `topic` | Sujet transversal ; lister le Topic enfant et ses parents |
| `relations` | Lien transversal entre sujets ; jamais un substitut à `gtd_*` ou `topic` |

Un projet satisfait son rattachement avec `gtd_domaine` **ou** `gtd_objectif`. Ne pas créer d'objet `GTD-Tâche` ni de propriété `gtd_etape`.

## Fiches GTD

**Créer** depuis le modèle `type_GTD-<Type>.md`, nom conforme à « Préfixes des noms de fiches GTD » dans CONVENTIONS. **Statuts** : valeurs de « Format des statuts modernes » dans CONVENTIONS ; un agent ne pose jamais un statut ou un tag de délégation sans demande explicite. **Corps** : conserver les boutons et vues intégrées du modèle ; ajouter le contenu sous des titres de niveau 2 parlants. **Avancement** remplacé, **décisions** empilées.

Le type historique `Projet` (champ `statut`) reste lisible mais ne se crée plus.

## Page Topic

`type: Topic`, `topic` = la page puis ses Topics parents, `parent` si enfant. Corps : `![[Relations.base]]`, puis `## Notes`, `## Reste à faire` (checklist locale, renvois `→ [[Projet]]`), `## Idées / plus tard`.

## Fleeting note

Fichier sous `fleeting/` avec un alias parlant ; lien retour vers la page hôte dès qu'elle existe. S'enrichit, ne se recrée pas.

## Tâche

Ligne `- [ ] #Todo <action> [[lien]] 📅 YYYY-MM-DD` dans `## Tasks` du journal du jour, date en fin de ligne. N'ajouter d'échéance que si elle est propre à l'action. Pour choisir entre checklist, tâche et liste, charger `obsidian-gtd-tasks`.

## Checklist locale et liste `#list/`

Checklist : `- [ ]` sans `#Todo` dans la section concernée. Liste : `- [ ] <item> #list/<Contexte>`, au journal par défaut. Les deux ne deviennent jamais des tâches en parallèle.

## Journal et logs

`journals/YYYY-MM-DD.md`, sans frontmatter, structure `## Logs` / `## Tasks`. Log : ``- `HH:MM` - …`` inséré juste après le bouton d'ajout (ordre antéchronologique). Ne jamais réécrire un journal entier.

## Placement

Zones et dossiers : voir `Configuration des dossiers`. Hiérarchie par titre `Parent @ Enfant` ou par `parent`, pas par sous-dossiers de sujet. Les limites d'écriture propres à l'outil d'accès sont dans le skill local.
