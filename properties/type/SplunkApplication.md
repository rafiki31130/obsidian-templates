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
- `gtd_topic:` lien(s) vers les Topics concernés (`GTD-Topic`) ; voir [[r_templates/resources/bases_properties/GTD/gtd_topic|gtd_topic]]
- `external reference:` nom ou URL de l'objet dans Splunk

Corps : Summary · Deployment · Objects `![[Splunk.base#Application]]` (fiches Splunk dont `parent:` est l'application, groupées par type).
