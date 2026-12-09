---
type: SplunkLookup
---

## Définition

Fiche d'un **lookup Splunk** (fichier CSV ou KV store) : contenu, champs, alimentation, usages.

## Caractéristiques

Indique comment le lookup est alimenté (manuel, recherche planifiée…) et quelles recherches l'utilisent.

## Propriétés

Template d'application : `templates/type_SplunkLookup.md`.

- `type: SplunkLookup`
- `parent:` lien facultatif vers l’application ou le projet de rattachement
- `topic:` classement transverse facultatif si un `parent` est renseigné. Minimum sous `pages/`, hors archives, hubs et notes techniques : `topic` OU `parent` ; `relations` seul ne suffit pas. Hors `pages/`, ce minimum n’est pas requis ; voir [[r_templates/resources/bases_properties/Commun/topic|topic]]
- `external reference:` nom ou URL de l'objet dans Splunk

Corps : Summary · Fields (tableau) · Populated by · Related `![[Splunk.base#Related]]` (recherches et dashboards qui citent le lookup).
