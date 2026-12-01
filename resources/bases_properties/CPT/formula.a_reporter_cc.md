
Valeur « → report_cc suivant » calculée par la base. Ne pas la saisir dans le frontmatter.

## Type et rôle

- Propriété : `formula.a_reporter_cc`.
- Type attendu : **Calculée (lecture seule)**.
- Schéma : [[r_templates/resources/bases_properties/CPT/CPT|CPT]].

Utilisée par : `Comptes.Decomptes`.

Part du dispo brut non affectée ; nulle quand tout le résultat est affecté.

## Formule actuelle

### Comptes.Decomptes

```text
if(DB_CTE_DCT_av_budget.isEmpty(), null, (formula.dispo_brut - if(DB_CTE_DCT_affectation.isEmpty(), 0, DB_CTE_DCT_affectation)).round(2))
```
