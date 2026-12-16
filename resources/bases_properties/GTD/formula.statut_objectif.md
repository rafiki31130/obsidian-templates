Pastille de statut objectif calculée par la base : un seul emoji, ou une chaîne vide si `gtd_statut_objectif` est vide. Ne pas la saisir dans le frontmatter.

## Type et rôle

- Propriété : `formula.statut_objectif`.
- Type attendu : **Calculée (lecture seule)**.
- Schéma : [[r_templates/resources/bases_properties/GTD/GTD|GTD]].
- Propriété source : [[r_templates/resources/bases_properties/GTD/gtd_statut_objectif/gtd_statut_objectif|gtd_statut_objectif]], qui reste la seule à saisir.

Utilisée par : `GTD.Objectifs`.

Le CSS ne peut pas lire la valeur d’une cellule Bases : la formule transforme donc le statut en emoji, lisible d’un coup d’œil. Dans chaque vue tableau qui affiche le statut, la colonne `formula.statut_objectif` est placée juste avant `gtd_statut_objectif`, avec le titre « » (une espace) et une largeur de 40 px. La propriété d’origine reste affichée et modifiable en cellule. Les filtres, regroupements et colonnes Kanban restent sur `gtd_statut_objectif`.

## Correspondance

La formule se fonde sur le préfixe numérique (`startsWith`), pas sur le libellé complet, pour rester robuste à l’ajout de valeurs. Un préfixe inconnu donne une chaîne vide. Code couleur commun : 🟣 cadrage, 🟡 en attente ou proposé ou à l’essai, ⚪ pas commencé, 🟢 actif ou en cours, 🟠 pause, attente externe ou validation, 🔴 bloqué, 🤖 délégation agent, 🔵 délégué, transféré ou référence, ✅ fait, ⚫ abandonné ou annulé.

| Pastille | Préfixe | Valeur du catalogue | Sens |
|---|---|---|---|
| 🟡 | `1.` | [[r_templates/resources/bases_properties/GTD/gtd_statut_objectif/1.propose|1.propose]] | Proposé |
| 🟢 | `2.` | [[r_templates/resources/bases_properties/GTD/gtd_statut_objectif/2.actif|2.actif]] | Actif |
| 🟠 | `3.` | [[r_templates/resources/bases_properties/GTD/gtd_statut_objectif/3.en_pause|3.en_pause]] | En pause |
| ✅ | `8.` | [[r_templates/resources/bases_properties/GTD/gtd_statut_objectif/8.atteint|8.atteint]] | Atteint |
| ⚫ | `9.` | [[r_templates/resources/bases_properties/GTD/gtd_statut_objectif/9.abandonne|9.abandonne]] | Abandonné |

## Formule actuelle

### GTD.Objectifs

```text
if(gtd_statut_objectif, if(gtd_statut_objectif.startsWith("1."), "🟡", if(gtd_statut_objectif.startsWith("2."), "🟢", if(gtd_statut_objectif.startsWith("3."), "🟠", if(gtd_statut_objectif.startsWith("8."), "✅", if(gtd_statut_objectif.startsWith("9."), "⚫", ""))))), "")
```
