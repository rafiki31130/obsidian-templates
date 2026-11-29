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
- `topic:` au moins un Topic pour une note de contenu sous `pages/`, hors archives, hubs et notes techniques ; facultatif hors `pages/`, sans signalement d’absence ; classement transverse hors GTD ; voir [[r_templates/resources/bases_properties/Commun/topic|topic]]
- `external reference:` nom ou URL de l'objet dans Splunk

Corps : Summary · Deployment · Objects `![[Splunk.base#Application]]` (fiches Splunk dont `parent:` est l'application, groupées par type).
