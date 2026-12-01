
Valeur « Dispo CC brut » calculée par la base. Ne pas la saisir dans le frontmatter.

## Type et rôle

- Propriété : `formula.dispo_brut`.
- Type attendu : **Calculée (lecture seule)**.
- Schéma : [[r_templates/resources/bases_properties/CPT/CPT|CPT]].

Utilisée par : `Comptes.Decomptes`.

Solde du compte courant, plus le surplus des comptes budgétés si l'écrêtage est coché, moins les sorties à venir et la réserve.

## Formule actuelle

### Comptes.Decomptes

```text
if(DB_CTE_DCT_av_budget.isEmpty(), null, (DB_CTE_SLD_bpoc_cc + if(DB_CTE_DCT_raz_variables, formula.surplus, 0) - formula.a_venir - if(DB_CTE_DCT_reserve.isEmpty(), 1000, DB_CTE_DCT_reserve)).round(2))
```
