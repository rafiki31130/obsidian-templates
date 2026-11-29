---
type: GTD-Domaine
---

## Définition

Responsabilité durable de la famille `GTD`. Rattachement supérieur attendu : au moins `gtd_vision` **ou** `gtd_raison_detre` ; les deux sont possibles. L’auto-lien `gtd_domaine` et le `parent` vers soi sont des identités de préremplissage, pas des ascendants réels. Préserver les autres parents.

Le classement transverse `topic` reste distinct. Voir [[CONVENTIONS#Typage des BDD]] et [[r_templates/resources/bases_properties/Commun/topic|topic]].

## Rôle transversal Topic

Chaque domaine est systématiquement aussi un Topic : sa fiche garde l’unique `type: GTD-Domaine` et porte son propre lien dans `topic`, en conservant les autres Topics. Ce rôle transversal est légitime, pas seulement une compatibilité historique. Ne pas créer une seconde fiche ou ajouter un second type pour le matérialiser.

Le champ `topic` contient le lien de la fiche vers elle-même, en plus de ses autres Topics éventuels. Il ne remplace ni l’auto-lien `gtd_domaine`, ni `gtd_vision` ou `gtd_raison_detre` pour l’ascendant structurel.

Le type `Topic` reste indépendant et hors GTD. L’identité thématique systématique des domaines ne transforme pas tous les Topics en objets GTD et n’élargit pas le signalement d’absence de Topic hors `pages/`.

## Modèle

`r_templates/templates/type_GTD-Domaine.md`.


[[r_templates/resources/bases_properties/GTD/type/type|Définition de la propriété]]

Décision sur le rôle des domaines, 29 novembre 2026 : https://discord.com/channels/1570093649499525302/1575236812933169245/1576614789067571321
