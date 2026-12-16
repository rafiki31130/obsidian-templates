Pastille de statut étape calculée par la base : un seul emoji, ou une chaîne vide si `gtd_statut_etape` est vide. Ne pas la saisir dans le frontmatter.

## Type et rôle

- Propriété : `formula.statut_etape`.
- Type attendu : **Calculée (lecture seule)**.
- Schéma : [[r_templates/resources/bases_properties/GTD/GTD|GTD]].
- Propriété source : [[r_templates/resources/bases_properties/GTD/gtd_statut_etape/gtd_statut_etape|gtd_statut_etape]], qui reste la seule à saisir.

Utilisée par : `GTD.Etapes`, `GTD.ProjetsMonolithes`.

Le CSS ne peut pas lire la valeur d’une cellule Bases : la formule transforme donc le statut en emoji, lisible d’un coup d’œil. Dans chaque vue tableau qui affiche le statut, la colonne `formula.statut_etape` est placée juste avant `gtd_statut_etape`, avec le titre « » (une espace) et une largeur de 40 px. La propriété d’origine reste affichée et modifiable en cellule. Les filtres, regroupements et colonnes Kanban restent sur `gtd_statut_etape`.

## Correspondance

La formule se fonde sur le préfixe numérique (`startsWith`), pas sur le libellé complet, pour rester robuste à l’ajout de valeurs. Un préfixe inconnu donne une chaîne vide. Code couleur commun : 🟣 cadrage, 🟡 en attente ou proposé ou à l’essai, ⚪ pas commencé, 🟢 actif ou en cours, 🟠 pause, attente externe ou validation, 🔴 bloqué, 🤖 délégation agent, 🔵 délégué, transféré ou référence, ✅ fait, ⚫ abandonné ou annulé.

| Pastille | Préfixe | Valeur du catalogue | Sens |
|---|---|---|---|
| 🟣 | `0.` | [[r_templates/resources/bases_properties/GTD/gtd_statut_etape/0.cadrage_agent|0.cadrage_agent]] | Cadrage |
| 🟡 | `1.` | [[r_templates/resources/bases_properties/GTD/gtd_statut_etape/1.en_attente|1.en_attente]] | En attente |
| ⚪ | `2.` | [[r_templates/resources/bases_properties/GTD/gtd_statut_etape/2.a_demarrer|2.a_demarrer]] | Pas commencé |
| 🟢 | `3.` | [[r_templates/resources/bases_properties/GTD/gtd_statut_etape/3.en_cours|3.en_cours]] | En cours |
| 🔴 | `4.` | [[r_templates/resources/bases_properties/GTD/gtd_statut_etape/4.bloquee|4.bloquee]] | Bloquée |
| 🤖 | `5.` | [[r_templates/resources/bases_properties/GTD/gtd_statut_etape/5.delegation_agent|5.delegation_agent]] | Délégation agent |
| 🔵 | `6.` | [[r_templates/resources/bases_properties/GTD/gtd_statut_etape/6.delegue|6.delegue]] | Délégué |
| 🟠 | `7.` | [[r_templates/resources/bases_properties/GTD/gtd_statut_etape/7.validation|7.validation]] | Validation |
| ✅ | `8.` | [[r_templates/resources/bases_properties/GTD/gtd_statut_etape/8.terminee|8.terminee]] | Terminée |
| ⚫ | `9.` | [[r_templates/resources/bases_properties/GTD/gtd_statut_etape/9.abandonnee|9.abandonnee]] | Abandonnée |

## Formule actuelle

### GTD.Etapes

```text
if(gtd_statut_etape, if(gtd_statut_etape.startsWith("0."), "🟣", if(gtd_statut_etape.startsWith("1."), "🟡", if(gtd_statut_etape.startsWith("2."), "⚪", if(gtd_statut_etape.startsWith("3."), "🟢", if(gtd_statut_etape.startsWith("4."), "🔴", if(gtd_statut_etape.startsWith("5."), "🤖", if(gtd_statut_etape.startsWith("6."), "🔵", if(gtd_statut_etape.startsWith("7."), "🟠", if(gtd_statut_etape.startsWith("8."), "✅", if(gtd_statut_etape.startsWith("9."), "⚫", "")))))))))), "")
```

### GTD.ProjetsMonolithes

```text
if(gtd_statut_etape, if(gtd_statut_etape.startsWith("0."), "🟣", if(gtd_statut_etape.startsWith("1."), "🟡", if(gtd_statut_etape.startsWith("2."), "⚪", if(gtd_statut_etape.startsWith("3."), "🟢", if(gtd_statut_etape.startsWith("4."), "🔴", if(gtd_statut_etape.startsWith("5."), "🤖", if(gtd_statut_etape.startsWith("6."), "🔵", if(gtd_statut_etape.startsWith("7."), "🟠", if(gtd_statut_etape.startsWith("8."), "✅", if(gtd_statut_etape.startsWith("9."), "⚫", "")))))))))), "")
```
