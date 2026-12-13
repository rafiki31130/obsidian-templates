---
type: GTD-Tache
---

## Définition

Type de la famille `GTD`, dédié aux actions suivies. Voir [[CONVENTIONS#Typage des BDD]] pour la définition et les règles communes.

Exception explicite au formalisme GTD : une tâche porte `gtd_domaine` pour sortir de l’Inbox (distinct de `topic`, qui reste facultatif), mais n’a ni objectif, ni auto-lien, ni auto-parent d’identité. Elle n’entre ni au Portefeuille, ni au Sprint, ni dans la charge.

## Modèle

`r_templates/templates/type_GTD-Tache.md`.

## Propriétés propres

`gtd_statut_tache`, `gtd_debut`, `gtd_fin`, et `gtd_etape` pour rattacher l’action à une étape.

[[r_templates/resources/bases_properties/GTD/type/type|Définition de la propriété]]
