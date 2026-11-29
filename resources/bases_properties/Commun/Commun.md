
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

Sous `pages/`, hors archives, hubs et notes techniques, le rattachement minimum est **`topic` OU `parent` renseigné**. Une note avec un parent n’a pas besoin d’un Topic additionnel. **`relations` seul ne satisfait pas ce critère.** Hors `pages/`, notamment dans `fleeting/`, `bases/`, `briefings/` et `journals/`, cette obligation de rattachement minimum ne s’applique pas. Référence de la dernière décision : https://discord.com/channels/1570093649499525302/1575236812933169245/1576615690066989251

Chaque domaine est systématiquement aussi un Topic : sa fiche garde l’unique `type: GTD-Domaine` et porte son propre lien dans `topic`, en conservant les autres Topics. Ce rôle transversal est légitime, pas seulement une compatibilité historique. Ne pas créer une seconde fiche ou ajouter un second type pour le matérialiser.

Le type `Topic` reste indépendant et hors GTD. L’identité thématique systématique des domaines ne transforme pas tous les Topics en objets GTD et n’élargit pas le signalement d’absence de Topic hors `pages/`.

Décision sur le rôle des domaines, 29 novembre 2026 : https://discord.com/channels/1570093649499525302/1575236812933169245/1576614789067571321

Dernière décision de rattachement, 29 novembre 2026 : https://discord.com/channels/1570093649499525302/1575236812933169245/1576615690066989251
