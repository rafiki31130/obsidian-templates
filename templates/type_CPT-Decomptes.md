---
type: CPT-Decomptes
tags:
topic: []
DB_CTE_SLD_bpoc_cc:
DB_CTE_SLD_bpoc_cj:
DB_CTE_SLD_bpoc_ldd:
DB_CTE_SLD_bpoc_parts:
DB_CTE_SLD_ftno_cc:
DB_CTE_SLD_ftno_la:
DB_CTE_SLD_sum_cc:
DB_CTE_SLD_sum_chg_ann:
DB_CTE_SLD_sum_frs_ann:
DB_CTE_SLD_sum_epargne:
DB_CTE_SLD_sum_budgets:
DB_CTE_SLD_bunq_cc:
DB_CTE_SLD_ntx_pee:
DB_CTE_SLD_ntx_per:
DB_CTE_DCT_av_budget: 1355
DB_CTE_DCT_av_cartes:
DB_CTE_DCT_av_virements: 0
DB_CTE_DCT_bdg_bunq: 800
DB_CTE_DCT_bdg_perso: 450
DB_CTE_DCT_reserve: 1000
DB_CTE_DCT_report_cc:
DB_CTE_DCT_tricount_solde:
DB_CTE_DCT_raz_variables: true
DB_CTE_DCT_lst_percus: []
DB_CTE_DCT_lst_imprevus: []
DB_CTE_DCT_lst_a_verifier: []
DB_CTE_DCT_affectation:
DB_CTE_DCT_note:
---

> [!info] À remplir dans l'ordre — détail pas à pas : [[Comptes#How to]]
> 1. **Relevé** : soldes `DB_CTE_SLD_*` ; `tricount_solde` (+ Julie te doit, − tu lui dois) ; ce qui n'est pas encore passé (`av_budget`, `av_cartes`, `av_virements`) ; `report_cc` (0 en temps normal).
> 2. **Pointage** : `lst_percus` et `lst_imprevus` en « montant libellé » (`83.34 Carburant`) ; ce qui reste à identifier dans `lst_a_verifier`, signé comme sur le relevé (`-59.99 PayPal 25/08`).
> 3. **Contrôle** : vue *Mois*, `Non expliqué` proche de 0 et `lst_a_verifier` vide.
> 4. **Équilibrage** : écrête Bunq et Perso à `bdg_bunq` / `bdg_perso` et coche `raz_variables` ; vire le *Résultat du mois* vers l'épargne et note-le dans `affectation`.

> [!abstract]- Valeurs pré-remplies (au 2026-11-21) — à mettre à jour ici si le budget change
> | Propriété | Valeur | Source |
> | --- | --: | --- |
> | `av_budget` | 1 355 | Poste *Charges mensuelles* (total « Ma part » de la vue *Mensuelles*) |
> | `av_virements` | 0 | Provisions déjà parties au relevé (sinon : 2 110,14) |
> | `bdg_bunq` | 800 | Poste *Frais mensuels communs* |
> | `bdg_perso` | 450 | Poste *Dépenses (Perso)* |
> | `reserve` | 1 000 | Matelas du compte courant |
>
> | Budget | Montant |
> | --- | --: |
> | Salaire | 3 105 |
> | Remboursement est. Julie | 365 |
> | Charges mensuelles | −1 355 |
> | Frais mensuels communs (Bunq) | −800 |
> | Dépenses (Perso) | −450 |
> | Épargne | −500 |
> | Frais annuels (BA) | −300 |
> | Charges annuelles | −60,14 |
> | **Solde** | **+4,86** |

## Suivis


### Remboursement effectué
- 

### A Annuler
- [ ] 

### Modifier le compte de prélèvement
- [ ] 

### A optimiser
- [ ] 

### A vérifier dans Tricount
- [ ] 

## Notes

