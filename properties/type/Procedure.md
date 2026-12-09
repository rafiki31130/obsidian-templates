---
type: Procedure
---

## Définition

**Mode opératoire** pas à pas pour réaliser une action reproductible.

## Caractéristiques

Étapes numérotées, prérequis, vérifications.

## Propriétés

Template d'application : `templates/type_Procedure.md`.

- `type: Procedure`
- `parent:` lien facultatif vers le projet ou système auquel la procédure s’applique
- `topic:` classement transverse facultatif si un `parent` est renseigné. Minimum sous `pages/`, hors archives, hubs et notes techniques : `topic` OU `parent` ; `relations` seul ne suffit pas. Hors `pages/`, ce minimum n’est pas requis ; voir [[r_templates/resources/bases_properties/Commun/topic|topic]]

Corps : Prérequis · Étapes (liste numérotée) · Vérification.


## Différence avec les autres types

Une **Documentation** décrit un système ; une Procedure dit comment agir dessus.
