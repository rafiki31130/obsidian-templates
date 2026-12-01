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

> [!info] Saisie — [[Comptes#How to]] · [[Comptes @ Dispositif]]
> - `report_cc` : recopier la colonne « → report_cc suivant » de la note précédente (vue *Mois*) ; 0 si tout le dispo a été affecté.
> - `tricount_solde` : solde à l'équilibre, **+ on me doit / − je dois**. Compté uniquement dans le patrimoine.
> - `lst_percus` / `lst_imprevus` : une entrée par ligne, « montant libellé » (`173.5 Urssaf`). La base additionne le premier nombre de chaque entrée.
> - `lst_a_verifier` : liste de travail pour ce que tu n'as pas encore identifié (`-59.99 PayPal BPOC 25/08`). Montant **signé comme sur le relevé** (− débit, + crédit). Une fois identifié : déplacer vers `lst_imprevus` (montant positif) ou `lst_percus`, ou supprimer si c'est une charge du catalogue. À clore vide.
> - Règlement Tricount reçu ou versé ce mois-ci : une ligne dans `lst_percus` (`+120 Tricount` / `-80 Tricount`).
> - `raz_variables` : `true` si Bunq et Perso sont écrêtés à leur budget (`bdg_bunq`, `bdg_perso`) avant l'équilibrage, le surplus étant viré sur BPOC (ou le déficit comblé depuis BPOC) ; `false` si tu ne fais pas l'écrêtage, notamment quand le relevé précède l'arrivée des provisions.
> - `affectation` : montant viré de BPOC vers l'épargne (+) ou pris sur l'épargne (−). Affecter tout le « Résultat du mois » laisse un report nul.

> [!abstract]- Références pré-remplies (valeurs au 2026-11-21 — à corriger ici et dans le template si le budget change)
> | Propriété | Valeur | Source |
> | --- | --: | --- |
> | `av_budget` | 1 355 | Poste *Charges Mensuelles* = total « Ma part » de la vue *Mensuelles* |
> | `av_virements` | 0 | Provisions déjà parties au relevé de fin de mois ; total des provisions si elles ne sont pas encore passées : 2 110,14 |
> | `reserve` | 1 000 | Matelas du CC |
> | `bdg_bunq` | 800 | Poste *Frais mensuels communs* (budget gardé sur Bunq à l'écrêtage) |
> | `bdg_perso` | 450 | Poste *Dépenses (Perso)* (budget gardé sur Perso à l'écrêtage) |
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

