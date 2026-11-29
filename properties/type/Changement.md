---
type: Changement
---

## Définition

**Changement** planifié sur un système (mise en production, migration, modification de configuration).

## Caractéristiques

Décrit le périmètre, le plan de mise en œuvre, le plan de retour arrière et le résultat.

## Propriétés

Template d'application : `templates/type_Changement.md`.

- `type: Changement`
- `parent:` lien facultatif vers le projet ou système concerné
- `date:` lien vers le journal du jour de création (`"[[YYYY-MM-DD]]"`) — à corriger en date de mise en œuvre
- `topic:` au moins un Topic pour une note de contenu sous `pages/`, hors archives, hubs et notes techniques ; facultatif hors `pages/`, sans signalement d’absence ; classement transverse hors GTD ; voir [[r_templates/resources/bases_properties/Commun/topic|topic]]

Corps : Objectif et périmètre · Plan (checklist) · Retour arrière · Résultat.


## Différence avec les autres types

Un **Incident** subit une perturbation imprévue ; un Changement est voulu et planifié.
