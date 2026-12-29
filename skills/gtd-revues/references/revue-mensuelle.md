# Revue mensuelle

**Question du mois : est-ce que je suis engagé sur les bonnes choses ?** On choisit les projets avant d'entrer dans le détail des étapes. La revue hebdomadaire de la même semaine se fait après, pas avant : ses étapes dépendent des projets retenus ici.

Liste de référence : `GTD - Portefeuille`, section « Revue mensuelle ». Bases : `r_templates/resources/bases/`.

## 1. Regarder les domaines et les objectifs

| Lire | Décider |
|---|---|
| `GTD.Domaines.base`, vue `Pilotage actif` | Chaque responsabilité est-elle assez entretenue ? Un domaine sans projet, objectif ni routine actifs est à examiner, pas forcément à remplir |
| `GTD.Objectifs.base`, vue `Actifs` | L'objectif compte-t-il encore ? Un projet actif le sert-il ? Sinon : lancer un projet, ou le mettre en `3.en_pause` |

## 2. Arbitrer le portefeuille

Lire `GTD.Projets.base`, vue `Portefeuille - tableau`. Cette vue n'exclut pas les archives : écarter les fiches sous `4. Archives` ou taguées `archived`.

| Statut | Question à poser |
|---|---|
| `2.actif` | On le garde, on le met en pause, ou il est fini ? Le pourquoi et le critère de fin sont-ils écrits ? |
| `4.bloque` | Que faut-il pour le débloquer ? Sinon, pause ou abandon |
| `3.en_pause` | On le reprend ce mois-ci ? S'il ne reviendra pas : `9.abandonne` |
| `1.en_attente` (salle d'attente) | Lequel mérite d'entrer, si la charge le permet ? Lesquels n'ont plus d'intérêt ? |
| `0.cadrage_agent` | La proposition de cadrage est-elle arrivée ? Est-elle acceptée ? |

- **Un projet entre quand il y a de la place.** Charge au-dessus du seuil : pour chaque activation, demander ce qui sort. Vaut aussi pour un imprévu.
- **Monolithe dont l'étape est `8.terminee`** : proposer de le passer en `8.termine` au portefeuille. Ce n'est jamais automatique.
- **Projet fini** : vérifier qu'il ne reste pas d'étape ouverte, puis proposer la clôture.
- **Projet mis en pause** : ses étapes en cours reviennent à `2.a_demarrer`, sauf si un autre projet parent reste actif.

## 3. Revoir les routines

Lire `GTD.Routines.base`, vue `Revue mensuelle`. Pour chaque routine en essai, active ou en pause :

1. Compter ses tâches rattachées en `8.terminee` avec `gtd_fin` sur le mois : `GTD.Taches.base`, vue `Tâches de la page`, avec la routine comme contexte.
2. Comparer à l'attendu déduit de `gtd_recurrence`. Si la récurrence est absente, le taux n'est pas calculable : le dire et proposer d'en fixer une.
3. Demander : garder, ajuster ou abandonner ?
4. Consigner la décision dans « Journal des revues » de la fiche, et le statut s'il change.
5. Vérifier que la prochaine occurrence existe comme tâche ouverte.

Une seule nouvelle habitude à installer à la fois.

## 4. Vérifier la charge et la cohérence

Recalculer la charge **après** les arbitrages, selon [controles.md](controles.md). Passer les familles « Projets », « Échéances » et « Objectifs, domaines et routines ».

Puis écrire la trace et clore, comme décrit dans `SKILL.md`. Si la revue hebdomadaire tombe la même semaine, l'enchaîner ou la planifier.
