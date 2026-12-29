---
type: Decision
---

## Définition

**Décision** : un choix arrêté, avec sa raison. Une décision remplacée est conservée et renvoie à la nouvelle.

## Caractéristiques
Une note par décision. Elle apparaît dans le Journal des fiches auxquelles elle se rattache.

Nommage automatique, commun avec Log et Meeting : `YYYY-MM-DD HHhmm - ` (ex. `2026-11-16 14h05 - ` ; `:` est interdit dans un nom de fichier). À l’application du type (création de page ou *Définir le type*), la page est renommée avec la date et l’heure du moment, sans prompt de nommage et sans reprendre son ancien titre. Le suffixe après ` - ` reste vide, à compléter manuellement. Un titre `Parent @ …` est conservé en `parent:`. Une page déjà horodatée conserve son titre et son heure, même si le suffixe est encore vide.

Avec `Script-CreateChildPage`, le titre sélectionné (nettoyé) ou demandé devient le suffixe et `parent:` est rempli avec la page de départ, sans ajouter son nom au titre. La sélection est remplacée par le lien seulement après création réussie ; voir [[Configuration Obsidian pour reprise de r_templates]].

## Propriétés

Template d'application : `templates/type_Decision.md` (appelle l'include Templater `templater/Inc-TimestampRename.md`, partagé avec Log et Meeting, après le frontmatter : l'appliquer via *Définir le type* ou à la création de page, pas via l'insertion de modèle du plugin de base). Le code de renommage vit uniquement dans cet include ; le template n'en contient pas de copie.

Ordre des propriétés dans le template : `parent`, `type`, `date`, `time`, `topic`, `person`, `rating`, `gtd_domaine`, `gtd_projet`, `gtd_etape`, `gtd_routine`, `tags`.

- `parent:` lien facultatif vers le projet ou la page que la décision concerne
- `type: Decision`
- `date:` lien vers le journal du jour de création (`"[[YYYY-MM-DD]]"`)
- `time:` heure de création (`HH[h]mm`)
- `topic:` classement transverse facultatif si un `parent` est renseigné. Minimum sous `pages/`, hors archives, hubs et notes techniques : `topic` OU `parent` ; `relations` seul ne suffit pas. Hors `pages/`, ce minimum n’est pas requis ; voir [[r_templates/resources/bases_properties/Commun/topic|topic]]
- `person:` lien(s) vers les personnes concernées
- `rating:` note de 1 à 7
- `tags:`

Corps : aucun (page libre). Y écrire le choix, sa raison et, le cas échéant, le lien vers la décision qui le remplace.


## Différence avec les autres types

Un **Log** raconte ce qui s'est passé ; une Decision fixe ce qui a été tranché.
