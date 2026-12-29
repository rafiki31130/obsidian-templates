---
name: gtd-revues
description: "Conduire les revues et l'entretien d'un système GTD tenu dans un vault Obsidian équipé de r_templates : tri de l'Inbox, revue hebdomadaire (Sprint), revue mensuelle (Portefeuille), contrôle de cohérence. À utiliser quand l'utilisateur dit « revue hebdo », « revue mensuelle », « on fait la revue », « fais le tri », « où j'en suis », « est-ce que je suis surchargé », « vérifie que mon GTD est propre », ou demande ce que contient une revue."
version: 0.1.0
metadata:
  tags: [obsidian, gtd, revue]
  related_skills: [obsidian-notes, obsidian-gtd-tasks]
---

# Revues GTD : préparer, faire décider, appliquer

**L'agent fait le dépouillement, l'utilisateur prend les décisions.** La revue existe pour qu'une erreur de classement soit sans gravité : elle se corrige au passage suivant. Une revue courte et tenue vaut mieux qu'une revue complète et abandonnée.

Ce skill ne dépend d'aucun vault particulier : il ne cite ni projet, ni domaine, ni personne. Tout ce qui est propre à un vault se découvre à l'étape « Se situer ».

## Choisir la revue

| Demande | Guide à lire | Page du vault |
|---|---|---|
| Tri du jour, « vide mon Inbox » | [revue-hebdo.md](references/revue-hebdo.md), étape 1 seulement | `GTD - Inbox` |
| Revue de la semaine | [revue-hebdo.md](references/revue-hebdo.md) | `GTD - Sprint` |
| Revue du mois | [revue-mensuelle.md](references/revue-mensuelle.md) | `GTD - Portefeuille` |
| Cohérence, « est-ce que c'est propre ? » | [controles.md](references/controles.md) | `GTD - Contrôles` |

« Fais la revue » sans précision désigne la revue hebdomadaire. Si la mensuelle n'a pas été faite depuis plus d'un mois, le signaler et laisser choisir. Raisons d'être et visions n'ont pas de cadence fixée : les revoir à la demande.

Les pages de pilotage sont dans `r_templates/resources/GTD - Pilotage/`. Leurs listes à cocher disent **quoi** vérifier et font foi ; les guides de ce skill disent **comment** un agent s'y prend.

## Vocabulaire

| L'utilisateur dit | Il parle de |
|---|---|
| Sprint, la semaine | Étapes liées à un projet `2.actif`, et monolithes `2.actif` |
| Portefeuille, le mois | Projets, monolithes et routines |
| Salle d'attente, backlog | Projets en `1.en_attente` |
| Lot (ancien nom) | Étape : un état final vérifiable, pas une action |
| Monolithe | Petit projet sans étape, avec un statut projet **et** un statut étape |
| Domaine | Responsabilité entretenue sans date de fin |
| Routine | Geste répété qui tient un domaine ; revue au mois, hors charge |
| Orpheline | Tâche ou note sans rattachement |
| Tâche qui a grossi | Tâche qui demande plusieurs actions vers un résultat : à promouvoir |
| Charge | Projets et monolithes `2.actif` + étapes en `3`, `5`, `6` ou `7` |

Définitions complètes et statuts : `r_templates/CONVENTIONS.md`. En cas de désaccord entre un skill et ce fichier, le fichier l'emporte.

## Se situer dans le vault

1. Lire `r_templates/CONVENTIONS.md`, sections « Modèle de tâches », « Pages de pilotage GTD » et « Écrire par un agent ».
2. Relever les moyens disponibles : lecture d'une vue Bases, recherche par propriété, simple lecture de fichiers. Charger le skill local du vault s'il existe.
3. Lire le seuil de charge : propriété `seuil_charge_gtd` de `GTD - Pilotage` (10 à défaut).
4. Retrouver la revue précédente (voir « Trace ») pour savoir ce qui avait été décidé.
5. Obtenir la date du jour par un outil, jamais de tête.

**Les blocs `dataviewjs` ne s'exécutent pas hors d'Obsidian.** Un agent qui lit une page de pilotage n'y voit pas les résultats : ni la charge, ni les signalements. Il les recalcule avec [controles.md](references/controles.md).

| Capacité | Avec le MCP Obsidian | Sans lui |
|---|---|---|
| Lire une vue | `base_query_view(path, view)` | Lire le filtre de la vue dans le `.base`, puis l'appliquer aux frontmatters |
| Chercher par propriété | `search_query` | Recherche de texte dans les frontmatters |
| Créer une tâche | `create_task` | Copier `templates/type_GTD-Tache.md` |
| Changer un statut | `set_task_status` (tâche), `set_gtd_status` (étape), `patch_frontmatter` (projet, routine) | Modifier la seule propriété visée |

Une lecture refusée, tronquée ou marquée partielle n'est pas une absence : le dire, et ne pas annoncer « rien à signaler ». Ne pas lire une note taguée `confidentiel`.

## Conduire la revue

1. **Préparer sans rien modifier.** Faire toutes les lectures d'abord.
2. **Ouvrir par l'état**, en trois lignes au plus : charge sur seuil, nombre de points à décider, ce qui presse.
3. **Présenter un point à la fois**, du plus urgent au moins urgent : le fait, une proposition, la question. Regrouper les cas identiques en une seule décision. À l'oral, ne jamais lire un tableau.
4. **Accepter « plus tard ».** Un point reporté est noté ; il n'est pas reposé dans la même revue.
5. **Appliquer uniquement ce qui a été validé**, puis relire chaque fiche modifiée.
6. **Clore** : ce qui a changé, ce qui reste, la date de la prochaine revue.

Si le temps manque, garder dans l'ordre : retards et blocages, charge, orphelines. Le reste attend la semaine suivante.

### Ce que l'agent ne décide jamais seul

- Activer, mettre en pause, clore ou abandonner un projet, une étape, un objectif ou une routine.
- Passer une étape de `7.validation` à `8.terminee`.
- Archiver, supprimer, fusionner ou renommer une fiche.
- Inventer un rattachement, une échéance ou un critère de fin pour faire disparaître un signalement.

Un renommage se fait dans Obsidian, pour que les liens suivent. Le seuil de charge est une alerte, pas un plafond : proposer quoi mettre en pause, sans l'imposer.

## Trace

Une revue laisse une note `Log` courte, rattachée par `parent` à la routine de revue si elle existe, sinon au domaine qui porte l'organisation personnelle ; demander lequel la première fois. Titre : `<horodatage> - Revue hebdo` ou `- Revue mensuelle`. Contenu : charge constatée, décisions prises, points reportés.

**Ne rien écrire dans `r_templates/`** pendant une revue : ni coche, ni note sous « Notes de revue ». Ce dossier est un modèle partagé entre plusieurs vaults et ne reçoit aucune donnée personnelle.

## Entretenir le système lui-même

Une revue peut révéler un défaut du modèle plutôt qu'une fiche mal rangée : une même question qui revient, une règle toujours contournée, deux documents qui se contredisent. Le noter dans la trace et le proposer à l'utilisateur. Ne pas corriger `r_templates/` pendant la revue : c'est un travail séparé, sur accord explicite, car il touche tous les vaults.
