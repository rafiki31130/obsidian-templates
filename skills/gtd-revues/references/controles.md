# Contrôles de cohérence, sans Dataview

`GTD - Contrôles` affiche ses signalements par le script `r_templates/scripts/gtd-review.js`, qui ne tourne que dans Obsidian. Ce guide permet à un agent de les retrouver par lecture. **Le script fait foi** : en cas d'écart, suivre le script.

Un signalement est un point à examiner, pas une faute à corriger d'office.

## Périmètre

Exclure : `r_templates/`, les miroirs `r_*`, `.trash/`, `journals/`, les hubs, les fiches sous `4. Archives` ou taguées `archived`. Exception : un domaine archivé qui porte encore des projets ou routines actifs reste signalé.

Projets et monolithes en `1.en_attente` ou `3.en_pause` : ne signaler que l'échéance dépassée. Leurs étapes restent contrôlées.

## Charge

Charge = **A + B**, comparée à `seuil_charge_gtd` (alerte si strictement supérieure).

- **A** : fiches `GTD-Projet` et `GTD-ProjetMonolithe` en `gtd_statut_projet: 2.actif`. Lecture directe : `GTD.Projets.base`, vue `Pilotage actif`, nombre total de lignes.
- **B** : fiches `GTD-Etape` seulement, en `3.en_cours`, `5.delegation_agent`, `6.delegue` ou `7.validation`, même si leur projet n'est pas actif.

Un monolithe compte une seule fois, dans A. Routines, Topics et tâches ne comptent pas. Exemple : 6 projets actifs, 2 monolithes actifs et 3 étapes en cours font 11.

## Projets

| Signalement | Condition |
|---|---|
| Sans rattachement | Ni `gtd_domaine` ni `gtd_objectif` valide |
| Sans étape | `GTD-Projet` ouvert qu'aucune étape ne cite dans `gtd_projet` |
| Terminé avec étapes ouvertes | Projet `8.termine`, étape ni `8.terminee` ni `9.abandonnee` |
| Monolithe à clôturer | Étape `8.terminee`, projet pas encore `8.termine` |
| Rattaché à une ressource | `gtd_domaine` ou `gtd_objectif` vise une note de `3. Ressources` qui n'est ni un domaine ni un objectif |

## Étapes

| Signalement | Condition |
|---|---|
| Sans projet | `gtd_projet` ne mène à aucun `GTD-Projet` (un monolithe n'a pas d'étapes) |
| En cours sans projet actif | Statut `3`, `5`, `6` ou `7`, aucun parent en `2.actif` ; un seul parent actif suffit |
| Engagée trop tôt | Statut `2`, `3`, `5`, `6` ou `7` avec un prédécesseur pas encore `8.terminee` |
| Prédécesseur invalide | Introuvable, mauvais type, ou l'étape elle-même |
| Cycle | En suivant `gtd_predecesseurs`, on revient à une étape déjà rencontrée |

Aide : `GTD.Etapes.base`, vue `Dépendances`, liste les étapes qui ont un prédécesseur ouvert. Y figurer n'est pas une anomalie tant que l'étape est en `1.en_attente`.

## Échéances

`gtd_echeance` strictement antérieure à aujourd'hui sur un projet, un monolithe ou une étape encore ouverts. Les tâches en retard se lisent dans `GTD.Taches.base`, vue `En retard`. Les fiches `Deadline` (contrôle technique, renouvellement…) sont un autre objet : `Deadlines.base`, vue `À venir`.

## Objectifs, domaines et routines

| Signalement | Condition |
|---|---|
| Vision sans raison d'être | `gtd_raison_detre` absent ou invalide |
| Domaine sans rattachement | Ni `gtd_vision` ni `gtd_raison_detre` valide |
| Objectif sans rattachement | Ni `gtd_vision` ni `gtd_domaine` valide |
| Objectif actif sans projet | `2.actif`, aucun projet `2.actif` ne le cite |
| Domaine sans engagement | Aucun projet actif, objectif actif, ni routine en essai ou active |
| Domaine archivé encore actif | Il porte des projets ou routines actifs |
| Routine sans domaine | `gtd_domaine` absent ou invalide |
| Routine sans récurrence | En essai ou active, `gtd_recurrence` vide et pas d'ancienne tâche 🔁 |

Aide : `GTD.Inbox.base`, vue `GTD à rattacher`, réunit les rattachements manquants de tous les types.

## Rattachements et statuts

- Lien `gtd_*` vers une fiche introuvable, ou d'un autre type que celui attendu.
- Statut vide ou hors catalogue : `r_templates/resources/bases_properties/GTD/gtd_statut_*/`.
- Note sous `pages/` sans `topic` ni `parent`.

Un lien d'une fiche vers elle-même est normal (préremplissage du modèle), sauf dans `gtd_predecesseurs`. Il ne compte jamais comme rattachement supérieur.

## Rendre compte

Donner le nombre par famille, puis les cas, les plus gênants d'abord. Préciser ce qui n'a pas pu être vérifié. Pour le détail visuel, renvoyer à `GTD - Contrôles` dans Obsidian.
