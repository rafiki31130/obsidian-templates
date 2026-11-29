---
type: Topic
---

## Définition

Un **Topic** est un sujet documentaire appartenant au modèle GTD étendu : il catégorise les notes et informations qui ne constituent pas de l'action, et permet de rattacher leur intérêt à un domaine de vie.

Le nom de type `Topic` et la propriété `topic` sont conservés pour la compatibilité des liens, modèles et bases. Aucun second type `GTD-Topic` ni propriété `gtd_topic` n'est ajouté.

## Hiérarchie

`GTD-Domaine` → `Topic` → notes et informations via `topic`.

- Chaque Topic porte au moins un lien `gtd_domaine` vers un `GTD-Domaine` existant.
- Plusieurs domaines sont possibles si le sujet les traverse réellement.
- Des sous-topics peuvent conserver un `parent` vers un autre Topic ; garder aussi le domaine explicite pour le classement et les contrôles.
- L'auto-lien `topic` vers la fiche elle-même facilite les vues et la saisie, mais ne valide pas sa parentalité GTD.
- Les anciens liens `topic` directement vers un domaine sont préservés ; les nouvelles notes documentaires choisissent un Topic identifié. Ne pas dupliquer une fiche de domaine en Topic pour satisfaire une nomenclature.

## Critère d'intérêt

Si une note d'information n'entre dans aucun Topic, examiner son utilité : soit elle n'est pas utile au système, soit le Topic ou le domaine pertinent reste à identifier. Ce constat appelle une décision humaine, pas une suppression automatique. Un sujet de loisir, de curiosité ou de plaisir peut être pleinement pertinent sans objectif de productivité.

## Propriétés et modèle

Modèle : `r_templates/templates/type_Topic.md`.

- `type: Topic`
- `gtd_domaine: []` à renseigner, sans parent inventé.
- `topic:` auto-lien ; Topics parents conservés lorsque nécessaire.
- `parent` possible sur un sous-topic existant, sans remplacer `gtd_domaine`.

Le corps propose une justification d'intérêt dans le domaine, la vue `Relations.base` et les échéances `Deadlines.base#Topic`.

## Différence avec les autres types

Un domaine est une responsabilité durable ; un Topic organise les connaissances utiles à ce domaine. Un projet produit un résultat, une routine entretient un niveau. Un Topic n'a ni statut d'action, ni échéance obligatoire, et ne compte pas dans la charge. Le type `hub` est réservé aux pages de dossiers de bases.

Décision : https://discord.com/channels/1570093649499525302/1575236812933169245/1576584470323138671
