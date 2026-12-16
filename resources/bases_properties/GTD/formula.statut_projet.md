Pastille de statut projet calculée par la base : un seul emoji, ou une chaîne vide si `gtd_statut_projet` est vide. Ne pas la saisir dans le frontmatter.

## Type et rôle

- Propriété : `formula.statut_projet`.
- Type attendu : **Calculée (lecture seule)**.
- Schéma : [[r_templates/resources/bases_properties/GTD/GTD|GTD]].
- Propriété source : [[r_templates/resources/bases_properties/GTD/gtd_statut_projet/gtd_statut_projet|gtd_statut_projet]], qui reste la seule à saisir.

Utilisée par : `GTD.Projets`, `GTD.ProjetsMonolithes`.

Le CSS ne peut pas lire la valeur d’une cellule Bases : la formule transforme donc le statut en emoji, lisible d’un coup d’œil. Dans chaque vue tableau qui affiche le statut, la colonne `formula.statut_projet` est placée juste avant `gtd_statut_projet`, avec le titre « » (une espace) et une largeur de 40 px. La propriété d’origine reste affichée et modifiable en cellule. Les filtres, regroupements et colonnes Kanban restent sur `gtd_statut_projet`.

## Correspondance

La formule se fonde sur le préfixe numérique (`startsWith`), pas sur le libellé complet, pour rester robuste à l’ajout de valeurs. Un préfixe inconnu donne une chaîne vide. Code couleur commun : 🟣 cadrage, 🟡 en attente ou proposé ou à l’essai, ⚪ pas commencé, 🟢 actif ou en cours, 🟠 pause, attente externe ou validation, 🔴 bloqué, 🤖 délégation agent, 🔵 délégué, transféré ou référence, ✅ fait, ⚫ abandonné ou annulé.

| Pastille | Préfixe | Valeur du catalogue | Sens |
|---|---|---|---|
| 🟣 | `0.` | [[r_templates/resources/bases_properties/GTD/gtd_statut_projet/0.cadrage_agent|0.cadrage_agent]] | Cadrage |
| 🟡 | `1.` | [[r_templates/resources/bases_properties/GTD/gtd_statut_projet/1.en_attente|1.en_attente]] | En attente |
| 🟢 | `2.` | [[r_templates/resources/bases_properties/GTD/gtd_statut_projet/2.actif|2.actif]] | Actif |
| 🟠 | `3.` | [[r_templates/resources/bases_properties/GTD/gtd_statut_projet/3.en_pause|3.en_pause]] | En pause |
| 🔴 | `4.` | [[r_templates/resources/bases_properties/GTD/gtd_statut_projet/4.bloque|4.bloque]] | Bloqué |
| 🔵 | `7.` | [[r_templates/resources/bases_properties/GTD/gtd_statut_projet/7.transfere|7.transfere]] | Transféré |
| ✅ | `8.` | [[r_templates/resources/bases_properties/GTD/gtd_statut_projet/8.termine|8.termine]] | Terminé |
| ⚫ | `9.` | [[r_templates/resources/bases_properties/GTD/gtd_statut_projet/9.abandonne|9.abandonne]] | Abandonné |

## Formule actuelle

### GTD.Projets

```text
if(gtd_statut_projet, if(gtd_statut_projet.startsWith("0."), "🟣", if(gtd_statut_projet.startsWith("1."), "🟡", if(gtd_statut_projet.startsWith("2."), "🟢", if(gtd_statut_projet.startsWith("3."), "🟠", if(gtd_statut_projet.startsWith("4."), "🔴", if(gtd_statut_projet.startsWith("7."), "🔵", if(gtd_statut_projet.startsWith("8."), "✅", if(gtd_statut_projet.startsWith("9."), "⚫", "")))))))), "")
```

### GTD.ProjetsMonolithes

```text
if(gtd_statut_projet, if(gtd_statut_projet.startsWith("0."), "🟣", if(gtd_statut_projet.startsWith("1."), "🟡", if(gtd_statut_projet.startsWith("2."), "🟢", if(gtd_statut_projet.startsWith("3."), "🟠", if(gtd_statut_projet.startsWith("4."), "🔴", if(gtd_statut_projet.startsWith("7."), "🔵", if(gtd_statut_projet.startsWith("8."), "✅", if(gtd_statut_projet.startsWith("9."), "⚫", "")))))))), "")
```
