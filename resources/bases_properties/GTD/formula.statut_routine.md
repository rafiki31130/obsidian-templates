Pastille de statut routine calculée par la base : un seul emoji, ou une chaîne vide si `gtd_statut_routine` est vide. Ne pas la saisir dans le frontmatter.

## Type et rôle

- Propriété : `formula.statut_routine`.
- Type attendu : **Calculée (lecture seule)**.
- Schéma : [[r_templates/resources/bases_properties/GTD/GTD|GTD]].
- Propriété source : [[r_templates/resources/bases_properties/GTD/gtd_statut_routine/gtd_statut_routine|gtd_statut_routine]], qui reste la seule à saisir.

Utilisée par : `GTD.Routines`.

Le CSS ne peut pas lire la valeur d’une cellule Bases : la formule transforme donc le statut en emoji, lisible d’un coup d’œil. Dans chaque vue tableau qui affiche le statut, la colonne `formula.statut_routine` est placée juste avant `gtd_statut_routine`, avec le titre « » (une espace) et une largeur de 40 px. La propriété d’origine reste affichée et modifiable en cellule. Les filtres, regroupements et colonnes Kanban restent sur `gtd_statut_routine`.

## Correspondance

La formule se fonde sur le préfixe numérique (`startsWith`), pas sur le libellé complet, pour rester robuste à l’ajout de valeurs. Un préfixe inconnu donne une chaîne vide. Code couleur commun : 🟣 cadrage, 🟡 en attente ou proposé ou à l’essai, ⚪ pas commencé, 🟢 actif ou en cours, 🟠 pause, attente externe ou validation, 🔴 bloqué, 🤖 délégation agent, 🔵 délégué, transféré ou référence, ✅ fait, ⚫ abandonné ou annulé.

| Pastille | Préfixe | Valeur du catalogue | Sens |
|---|---|---|---|
| 🟡 | `1.` | [[r_templates/resources/bases_properties/GTD/gtd_statut_routine/1.en_essai|1.en_essai]] | À l’essai |
| 🟢 | `2.` | [[r_templates/resources/bases_properties/GTD/gtd_statut_routine/2.active|2.active]] | Active |
| 🟠 | `3.` | [[r_templates/resources/bases_properties/GTD/gtd_statut_routine/3.en_pause|3.en_pause]] | En pause |
| ⚫ | `9.` | [[r_templates/resources/bases_properties/GTD/gtd_statut_routine/9.abandonnee|9.abandonnee]] | Abandonnée |

## Formule actuelle

### GTD.Routines

```text
if(gtd_statut_routine, if(gtd_statut_routine.startsWith("1."), "🟡", if(gtd_statut_routine.startsWith("2."), "🟢", if(gtd_statut_routine.startsWith("3."), "🟠", if(gtd_statut_routine.startsWith("9."), "⚫", "")))), "")
```
