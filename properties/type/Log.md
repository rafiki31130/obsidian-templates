---
type: Log
---

## Définition

**Journal de bord** chronologique d'un sujet précis (entrées datées successives).

## Caractéristiques
Chaque entrée est datée ; le contenu s’accumule dans le temps.

Nommage automatique, commun avec Meeting et Decision : `YYYY-MM-DD HHhmm - ` (ex. `2026-11-16 14h05 - ` ; `:` est interdit dans un nom de fichier). À l’application du type (création de page ou *Définir le type*), la page est renommée avec la date et l’heure du moment, sans prompt de nommage et sans reprendre son ancien titre. Le suffixe après ` - ` reste vide, à compléter manuellement. Un titre `Parent @ …` est conservé en `parent:`. Une page déjà horodatée conserve son titre et son heure, même si le suffixe est encore vide.

Avec `Script-CreateChildPage`, le titre sélectionné (nettoyé) ou demandé devient le suffixe et `parent:` est rempli avec la page de départ, sans ajouter son nom au titre. La sélection est remplacée par le lien seulement après création réussie ; voir [[Configuration Obsidian pour reprise de r_templates]].

## Propriétés

Template d'application : `templates/type_Log.md` (appelle l'include Templater `templater/Inc-TimestampRename.md`, partagé avec Meeting et Decision, après le frontmatter : l'appliquer via *Définir le type* ou à la création de page, pas via l'insertion de modèle du plugin de base). Le code de renommage vit uniquement dans cet include ; le template n'en contient pas de copie.

Ordre des propriétés dans le template : `parent`, `type`, `date`, `time`, `topic`, `person`, `rating`, `gtd_domaine`, `gtd_projet`, `gtd_etape`, `gtd_routine`, `tags`.

- `parent:` lien facultatif vers le projet ou page dont le Log suit l’activité
- `type: Log`
- `date:` lien vers le journal du jour de création (`"[[YYYY-MM-DD]]"`)
- `time:` heure de création (`HH[h]mm`)
- `topic:` classement transverse facultatif si un `parent` est renseigné. Minimum sous `pages/`, hors archives, hubs et notes techniques : `topic` OU `parent` ; `relations` seul ne suffit pas. Hors `pages/`, ce minimum n’est pas requis ; voir [[r_templates/resources/bases_properties/Commun/topic|topic]]
- `person:` lien(s) vers les personnes concernées
- `rating:` note de 1 à 7
- `tags:`
- `gtd_routine:` lien(s) facultatif(s) vers une routine (`GTD-Routine`), sans remplacer le contexte documentaire ni le `parent` existant

Corps : aucun (page libre, section Notes).


## Différence avec les autres types

Le **Journal** suit une journée ; un Log suit un sujet sur plusieurs jours.
