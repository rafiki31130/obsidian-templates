---
type: GTD-Topic
---

## Définition

Un **Topic** est un sujet documentaire appartenant au modèle GTD : il catégorise les notes et informations qui ne constituent pas de l'action, et permet de rattacher leur intérêt à un domaine de vie.

Le type canonique est `GTD-Topic` et la propriété de contexte documentaire est [[r_templates/resources/bases_properties/GTD/gtd_topic|gtd_topic]]. Nommage aligné le 29 novembre 2026 sur décision de Christian, sans définition concurrente dans le registre des types historiques.

## Hiérarchie

`GTD-Domaine` → `GTD-Topic` → notes et informations via `gtd_topic`.

- Chaque Topic porte au moins un lien `gtd_domaine` vers un `GTD-Domaine` existant.
- Plusieurs domaines sont possibles si le sujet les traverse réellement.
- Des sous-topics peuvent conserver un `parent` vers un autre Topic ; garder aussi le domaine explicite pour le classement et les contrôles.
- L'auto-lien `gtd_topic` vers la fiche elle-même facilite les vues et la saisie, mais ne valide pas son rattachement à un domaine.
- Les cibles historiques de `gtd_topic` directement vers un domaine sont préservées ; les nouvelles notes documentaires choisissent un Topic identifié. Ne pas dupliquer une fiche de domaine en Topic pour satisfaire une nomenclature.

## Critère d'intérêt

Si une note d'information n'entre dans aucun Topic, examiner son utilité : soit elle n'est pas utile au système, soit le Topic ou le domaine pertinent reste à identifier. Ce constat appelle une décision humaine, pas une suppression automatique. Un sujet de loisir, de curiosité ou de plaisir peut être pleinement pertinent sans objectif de productivité.

## Propriétés et modèle

Modèle : `r_templates/templates/type_GTD-Topic.md`.

- `type: GTD-Topic`
- `gtd_domaine: []` à renseigner, sans domaine inventé.
- `gtd_topic:` auto-lien ; Topics parents conservés lorsque nécessaire.
- `parent` possible sur un sous-topic existant, sans remplacer `gtd_domaine`.

Le corps propose une justification d'intérêt dans le domaine, la vue `Relations.base` et les échéances `Deadlines.base#Topic`. Les noms humains Topic et les noms des vues restent inchangés.

## Différence avec les autres types

Un domaine est une responsabilité durable ; un Topic organise les connaissances utiles à ce domaine. Un projet produit un résultat, une routine entretient un niveau. Un Topic n'a ni statut d'action, ni échéance obligatoire, et ne compte ni au Sprint ni dans la charge. Le contexte `gtd_topic` peut coexister avec `gtd_projet` ou `gtd_routine` sans multirattachement métier. Le type `hub` est réservé aux pages de dossiers de bases.

[[r_templates/resources/bases_properties/GTD/type/type|Définition de la propriété type]]

Source de l'intégration documentaire, antérieure à l'alignement du nommage du 29 novembre 2026 : https://discord.com/channels/1570093649499525302/1575236812933169245/1576584470323138671
