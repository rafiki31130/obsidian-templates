
Valeur « Surplus Bunq + Perso (vs budget) » calculée par la base. Ne pas la saisir dans le frontmatter.

## Type et rôle

- Propriété : `formula.surplus`.
- Type attendu : **Calculée (lecture seule)**.
- Schéma : [[r_templates/resources/bases_properties/CPT/CPT|CPT]].

Utilisée par : `Comptes.Decomptes`.

Écart des comptes budgétés Bunq et Perso par rapport à leur budget mensuel (`DB_CTE_DCT_bdg_bunq`, `DB_CTE_DCT_bdg_perso`) ; négatif en cas de déficit. Ajouté au dispo brut seulement si `DB_CTE_DCT_raz_variables` est coché.

## Formule actuelle

### Comptes.Decomptes

```text
if(DB_CTE_DCT_av_budget.isEmpty(), null, ((if(DB_CTE_SLD_bunq_cc.isEmpty(), 0, DB_CTE_SLD_bunq_cc) - if(DB_CTE_DCT_bdg_bunq.isEmpty(), 800, DB_CTE_DCT_bdg_bunq)) + (if(DB_CTE_SLD_sum_cc.isEmpty(), 0, DB_CTE_SLD_sum_cc) - if(DB_CTE_DCT_bdg_perso.isEmpty(), 450, DB_CTE_DCT_bdg_perso))).round(2))
```
