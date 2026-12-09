---
type: Learning
---

## Définition

**Apprentissage** en cours : formation, cours, certification, montée en compétence.

## Caractéristiques

Contient objectifs, supports, notes de cours et progression.

## Propriétés

Template d'application : `templates/type_Learning.md`.

- `type: Learning`
- `parent:` lien facultatif vers le projet auquel l’apprentissage contribue
- `topic:` classement transverse facultatif si un `parent` est renseigné. Minimum sous `pages/`, hors archives, hubs et notes techniques : `topic` OU `parent` ; `relations` seul ne suffit pas. Hors `pages/`, ce minimum n’est pas requis ; voir [[r_templates/resources/bases_properties/Commun/topic|topic]]
- `rating:` note de 1 à 7 (échelle de Kepano : 7 exceptionnel, 6 excellent, 5 bon, 4 passable, 3 mauvais, 2 à éviter, 1 à fuir)

Corps : Objectif · Supports · Notes de cours · À retenir.


## Différence avec les autres types

Un **Concepts** est la connaissance acquise ; un Learning est le parcours pour l'acquérir.
