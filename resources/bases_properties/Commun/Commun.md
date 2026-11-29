
[[r_templates/resources/bases_properties/bases_properties|Catalogue des schémas]]

Définitions communes du schéma **Commun**. Chaque propriété est définie une seule fois, quel que soit le nombre de bases qui l’affichent.

## Propriétés

| Propriété | Type attendu |
|---|---|
| [[r_templates/resources/bases_properties/Commun/aliases|aliases]] | **Liste** |
| [[r_templates/resources/bases_properties/Commun/file.name|file.name]] | **Fichier (lecture seule)** |
| [[r_templates/resources/bases_properties/Commun/tags|tags]] | **Tags** |
| [[r_templates/resources/bases_properties/Commun/topic|topic]] | **Liste de liens** |

Une propriété sans pages enfants est une fiche directe. Un dossier et une note de dossier ne sont conservés que lorsqu’il existe des fiches enfants de valeurs fixes du schéma. Aucune valeur personnelle n’est cataloguée.

Le classement transverse [[r_templates/resources/bases_properties/Commun/topic|topic]] est commun à toutes les notes de contenu, y compris GTD. Le type [[r_templates/properties/type/Topic|Topic]] est hors du schéma GTD ; son domaine est facultatif.

L’obligation d’au moins un `topic` concerne uniquement les notes de contenu sous `pages/`, hors archives, hubs et notes techniques. Hors `pages/`, notamment dans `fleeting/`, `bases/`, `briefings/` et `journals/`, `topic` est facultatif ; son absence ne doit pas être signalée. Référence de portée : https://discord.com/channels/1570093649499525302/1575236812933169245/1576611348895371355
