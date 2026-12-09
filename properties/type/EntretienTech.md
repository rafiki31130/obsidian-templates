---
type: EntretienTech
---

## Définition

**Entretien technique** : échange avec un interlocuteur sur un sujet technique (entretien de recrutement, point d'expertise, revue avec un éditeur…).

## Caractéristiques

Trace la date, les participants (`person:`), les questions abordées et les conclusions.

## Propriétés

Template d'application : `templates/type_EntretienTech.md`.

- `type: EntretienTech`
- `parent:` lien facultatif vers le projet ou dossier auquel l’entretien se rattache
- `date:` lien vers le journal du jour de création (`"[[YYYY-MM-DD]]"`)
- `topic:` classement transverse facultatif si un `parent` est renseigné. Minimum sous `pages/`, hors archives, hubs et notes techniques : `topic` OU `parent` ; `relations` seul ne suffit pas. Hors `pages/`, ce minimum n’est pas requis ; voir [[r_templates/resources/bases_properties/Commun/topic|topic]]
- `person:` lien(s) vers le ou les interlocuteurs

Corps : Contexte · Points abordés · Conclusion.


## Différence avec les autres types

Un **Meeting** est une réunion d'équipe générale ; un EntretienTech est centré sur l'évaluation ou l'approfondissement technique.
