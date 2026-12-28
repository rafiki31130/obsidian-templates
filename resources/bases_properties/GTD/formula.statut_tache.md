Pastille de statut tâche calculée par la base : un seul emoji, ou une chaîne vide si `gtd_statut_tache` est vide. Ne pas la saisir dans le frontmatter.

## Type et rôle

- Propriété : `formula.statut_tache`.
- Type attendu : **Calculée (lecture seule)**.
- Schéma : [[r_templates/resources/bases_properties/GTD/GTD|GTD]].
- Propriété source : [[r_templates/resources/bases_properties/GTD/gtd_statut_tache/gtd_statut_tache|gtd_statut_tache]], qui reste la seule à saisir.

Utilisée par : `GTD.Taches`.

Le CSS ne peut pas lire la valeur d’une cellule Bases : la formule transforme donc le statut en emoji, lisible d’un coup d’œil. Dans chaque vue tableau qui affiche le statut, la colonne `formula.statut_tache` est placée juste avant `gtd_statut_tache`, avec le titre « » (une espace) et une largeur de 40 px. La propriété d’origine reste affichée et modifiable en cellule. Les filtres, regroupements et colonnes Kanban restent sur `gtd_statut_tache`.

## Correspondance

La formule se fonde sur le préfixe numérique (`startsWith`), pas sur le libellé complet, pour rester robuste à l’ajout de valeurs. Un préfixe inconnu donne une chaîne vide. Code couleur commun : 🟣 cadrage, 🟡 en attente ou proposé ou à l’essai, ⚪ pas commencé, 🟢 actif ou en cours, 🟠 pause, attente externe ou validation, 🔴 bloqué, 🤖 délégation agent, 🔵 délégué, transféré ou référence, ✅ fait, ⚫ abandonné ou annulé.

| Pastille | Préfixe | Valeur du catalogue | Sens |
|---|---|---|---|
| ⚪ | `1.` | [[r_templates/resources/bases_properties/GTD/gtd_statut_tache/1.a_faire|1.a_faire]] | À faire |
| 🟢 | `2.` | [[r_templates/resources/bases_properties/GTD/gtd_statut_tache/2.en_cours|2.en_cours]] | En cours |
| 🟠 | `3.` | [[r_templates/resources/bases_properties/GTD/gtd_statut_tache/3.en_attente|3.en_attente]] | En attente |
| 🔵 | `7.` | [[r_templates/resources/bases_properties/GTD/gtd_statut_tache/7.transfere|7.transfere]] | Transférée |
| ✅ | `8.` | [[r_templates/resources/bases_properties/GTD/gtd_statut_tache/8.terminee|8.terminee]] | Terminée |
| ⚫ | `9.` | [[r_templates/resources/bases_properties/GTD/gtd_statut_tache/9.annulee|9.annulee]] | Annulée |

## Formule actuelle

### GTD.Taches

```text
if(gtd_statut_tache, if(gtd_statut_tache.startsWith("1."), "⚪", if(gtd_statut_tache.startsWith("2."), "🟢", if(gtd_statut_tache.startsWith("3."), "🟠", if(gtd_statut_tache.startsWith("7."), "🔵", if(gtd_statut_tache.startsWith("8."), "✅", if(gtd_statut_tache.startsWith("9."), "⚫", "")))))), "")
```
