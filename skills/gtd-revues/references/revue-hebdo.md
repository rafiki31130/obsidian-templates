# Revue hebdomadaire

**Question de la semaine : qu'est-ce qui avance, et quel est le prochain geste ?** On ne rouvre pas le choix des projets : c'est l'objet de la revue mensuelle. Repère de durée : un quart d'heure avec l'utilisateur, préparation de l'agent non comprise. Le créneau est propre à chaque utilisateur : agenda ou skill local.

Liste de référence : `GTD - Sprint`, section « Revue hebdomadaire ». Bases : `r_templates/resources/bases/`.

## 1. Trier ce qui est entré

| Lire | Décider |
|---|---|
| `GTD.Taches.base`, vue `Inbox des tâches` | À quel domaine, projet, étape ou routine rattacher la tâche |
| `GTD.Inbox.base`, vue `À trier` | `topic` ou `parent` pour une note ; lien GTD manquant pour un objet GTD |

Proposer un rattachement seulement s'il se déduit du contenu ; sinon, poser la question. Une note sans intérêt durable peut être archivée, sur accord.

## 2. Traiter les tâches

| Lire (`GTD.Taches.base`) | Décider |
|---|---|
| `En retard` | Faite, à reporter (nouvelle date), à annuler |
| `En attente` | Relancer qui, ou reprendre la main |
| `Tâches actives` | Repérer les tâches qui ont grossi |

**Une tâche a grossi** quand elle demande plusieurs actions, traîne parce que le premier geste n'est pas clair, ou vise un résultat plutôt qu'une action. Trois sorties :

- elle appartient à un projet existant : en faire une étape, nommée par son état final ;
- elle est isolée mais tient en une seule suite d'actions : projet monolithe ;
- elle demande plusieurs résultats intermédiaires : projet avec étapes.

Un nouveau projet naît en `1.en_attente`. L'activer est une décision distincte, à prendre au regard de la charge. Une fois la promotion faite, clore la tâche d'origine pour ne pas suivre deux fois la même chose.

## 3. Passer les étapes en revue

Lire `GTD.Etapes.base`, vue `Sprint - tableau`, en ignorant `8.terminee` et `9.abandonnee`. Suivre cet ordre :

| Statut | Question à poser |
|---|---|
| `7.validation` | Le résultat convient-il ? Oui : `8.terminee`. Non : que manque-t-il ? |
| `4.bloquee` | Qu'est-ce qui bloque ? La cause est-elle écrite dans la page ? Qui peut débloquer ? |
| `3.en_cours` | Est-ce que ça a bougé ? Quel est le prochain geste ? |
| `5.delegation_agent`, `6.delegue` | A-t-on un retour ? Faut-il relancer ? |
| `2.a_demarrer` | Le premier geste est-il évident ? On la démarre cette semaine ? |
| `1.en_attente` | Rien, sauf si ce qu'elle attendait est arrivé |

Projet actif sans aucune étape ouverte : soit il est fini, soit il manque la suite. Le demander.

## 4. Vérifier la charge et la cohérence

- Calculer la charge selon [controles.md](controles.md). Au-dessus du seuil : proposer une ou deux choses à mettre en pause, pas une liste.
- Passer les contrôles des familles « Étapes », « Échéances » et « Rattachements et statuts ».
- Projet mis en pause : ses étapes en cours reviennent à `2.a_demarrer`, sauf si un autre projet parent reste actif.

## 5. Choisir la semaine

Demander les quelques résultats qui comptent d'ici la prochaine revue. Vérifier que chacun a une tâche ouverte avec un premier geste clair ; créer celles qui manquent. Tag `Next` pour l'important non urgent (une dizaine au plus). `BigThree` se pose au jour le jour, pas en revue.

Puis écrire la trace et clore, comme décrit dans `SKILL.md`.
