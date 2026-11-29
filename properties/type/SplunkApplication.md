---
type: SplunkApplication
---

## Définition

Fiche d'une **application Splunk** (app ou add-on) : rôle, version, objets fournis, déploiement.

## Caractéristiques

Parent naturel des fiches SplunkDashboard, SplunkLookup et SplunkSavedsearch qu'elle contient.

## Propriétés

Template d'application : `templates/type_SplunkApplication.md`.

- `type: SplunkApplication`
- `parent:` lien facultatif vers le projet ou système de rattachement de l’application
- `topic:` classement transverse facultatif si un `parent` est renseigné. Minimum sous `pages/`, hors archives, hubs et notes techniques : `topic` OU `parent` ; `relations` seul ne suffit pas. Hors `pages/`, ce minimum n’est pas requis ; voir [[r_templates/resources/bases_properties/Commun/topic|topic]]
- `external reference:` nom ou URL de l'objet dans Splunk

Corps : Summary · Deployment · Objects `![[Splunk.base#Application]]` (fiches Splunk dont `parent:` est l'application, groupées par type).
