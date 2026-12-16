Pastille de statut source calculée par la base : un seul emoji, ou une chaîne vide si `DB_SRC_statut` est vide. Ne pas la saisir dans le frontmatter.

## Type et rôle

- Propriété : `formula.statut_source`.
- Type attendu : **Calculée (lecture seule)**.
- Schéma : [[r_templates/resources/bases_properties/SRC/SRC|SRC]].
- Propriété source : [[r_templates/resources/bases_properties/SRC/DB_SRC_statut/DB_SRC_statut|DB_SRC_statut]], qui reste la seule à saisir.

Utilisée par : `Sources`.

Le CSS ne peut pas lire la valeur d’une cellule Bases : la formule transforme donc le statut en emoji, lisible d’un coup d’œil. Dans chaque vue tableau qui affiche le statut, la colonne `formula.statut_source` est placée juste avant `DB_SRC_statut`, avec le titre « » (une espace) et une largeur de 40 px. La propriété d’origine reste affichée et modifiable en cellule. Les filtres, regroupements et colonnes Kanban restent sur `DB_SRC_statut`.

## Correspondance

La formule se fonde sur le préfixe numérique (`startsWith`), pas sur le libellé complet, pour rester robuste à l’ajout de valeurs. Un préfixe inconnu donne une chaîne vide. Code couleur commun : 🟣 cadrage, 🟡 en attente ou proposé ou à l’essai, ⚪ pas commencé, 🟢 actif ou en cours, 🟠 pause, attente externe ou validation, 🔴 bloqué, 🤖 délégation agent, 🔵 délégué, transféré ou référence, ✅ fait, ⚫ abandonné ou annulé.

| Pastille | Préfixe | Valeur du catalogue | Sens |
|---|---|---|---|
| ⚪ | `1.` | [[r_templates/resources/bases_properties/SRC/DB_SRC_statut/1.a_consulter|1.a_consulter]] | À consulter |
| 🟢 | `2.` | [[r_templates/resources/bases_properties/SRC/DB_SRC_statut/2.en_cours|2.en_cours]] | En cours |
| 🔵 | `3.` | [[r_templates/resources/bases_properties/SRC/DB_SRC_statut/3.reference|3.reference]] | Référence |
| ✅ | `8.` | [[r_templates/resources/bases_properties/SRC/DB_SRC_statut/8.termine|8.termine]] | Terminé |
| ⚫ | `9.` | [[r_templates/resources/bases_properties/SRC/DB_SRC_statut/9.abandonne|9.abandonne]] | Abandonné |

## Formule actuelle

### Sources

```text
if(DB_SRC_statut, if(DB_SRC_statut.startsWith("1."), "⚪", if(DB_SRC_statut.startsWith("2."), "🟢", if(DB_SRC_statut.startsWith("3."), "🔵", if(DB_SRC_statut.startsWith("8."), "✅", if(DB_SRC_statut.startsWith("9."), "⚫", ""))))), "")
```
