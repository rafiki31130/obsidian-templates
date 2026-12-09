---
type: Documentation
---

## Définition

**Documentation** technique ou fonctionnelle d'un système, d'un outil ou d'une application.

## Caractéristiques

Décrit l'existant : architecture, configuration, fonctionnement.

## Propriétés

Template d'application : `templates/type_Documentation.md`.

- `type: Documentation`
- `parent:` lien facultatif vers le projet, outil ou système documenté
- `topic:` classement transverse facultatif si un `parent` est renseigné. Minimum sous `pages/`, hors archives, hubs et notes techniques : `topic` OU `parent` ; `relations` seul ne suffit pas. Hors `pages/`, ce minimum n’est pas requis ; voir [[r_templates/resources/bases_properties/Commun/topic|topic]]

Corps : Présentation · Fonctionnement · Configuration · Liens.


## Différence avec les autres types

Une **Procedure** est un pas-à-pas pour réaliser une action ; la Documentation décrit l'état du système.
