
Valeur « Non expliqué » calculée par la base. Ne pas la saisir dans le frontmatter.

## Type et rôle

- Propriété : `formula.non_explique`.
- Type attendu : **Calculée (lecture seule)**.
- Schéma : [[r_templates/resources/bases_properties/CPT/CPT|CPT]].

Utilisée par : `Comptes.Decomptes`.

Contrôle du pointage du compte courant : le surplus des comptes budgétés en est exclu.

## Formule actuelle

### Comptes.Decomptes

```text
if(DB_CTE_DCT_av_budget.isEmpty(), null, (formula.dispo_cc - if(DB_CTE_DCT_raz_variables, formula.surplus, 0) - formula.attendu).round(2))
```
