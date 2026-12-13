
Identifie le sous-type de fiche dans le schéma GTD. Une seule valeur est portée par la propriété type.

## Type et rôle

- Propriété : `type`.
- Type attendu : **Texte**.
- Schéma : [[r_templates/resources/bases_properties/GTD/GTD|GTD]].
- Type natif actuellement enregistré : Texte.

Utilisée par : `GTD.Domaines`, `GTD.Etapes`, `GTD.Objectifs`, `GTD.Projets`, `GTD.ProjetsMonolithes`, `GTD.RaisonsDetre`, `GTD.Routines`, `GTD.Taches`, `GTD.Visions`.

## Valeurs prévues par le schéma

- [[r_templates/resources/bases_properties/GTD/type/GTD-Domaine|GTD-Domaine]]
- [[r_templates/resources/bases_properties/GTD/type/GTD-Etape|GTD-Etape]]
- [[r_templates/resources/bases_properties/GTD/type/GTD-Objectif|GTD-Objectif]]
- [[r_templates/resources/bases_properties/GTD/type/GTD-Projet|GTD-Projet]]
- [[r_templates/resources/bases_properties/GTD/type/GTD-ProjetMonolithe|GTD-ProjetMonolithe]]
- [[r_templates/resources/bases_properties/GTD/type/GTD-RaisonDetre|GTD-RaisonDetre]]
- [[r_templates/resources/bases_properties/GTD/type/GTD-Routine|GTD-Routine]]
- [[r_templates/resources/bases_properties/GTD/type/GTD-Tache|GTD-Tache]]
- [[r_templates/resources/bases_properties/GTD/type/GTD-Vision|GTD-Vision]]

## Types hors GTD

Un domaine reste l’unique type `GTD-Domaine` tout en remplissant systématiquement le rôle transversal Topic, avec son propre lien dans `topic`. Ce rôle ne crée ni second type ni double typage. Le type `Topic` reste indépendant et hors GTD.

Le formalisme des propriétés et workflows GTD s’applique aux neuf types listés ci-dessus. `GTD-Tache` en est l’exception explicite : ni ascendant GTD attendu, ni domaine, ni objectif, ni auto-parent, avec un statut qui lui est propre. Il ne s’étend pas à une note ordinaire parce qu’elle est reliée à un objet GTD.

Le type [[r_templates/properties/type/Topic|Topic]] et la propriété [[r_templates/resources/bases_properties/Commun/topic|topic]] sont transversaux, hors GTD. `GTD.Topics.base` conserve seulement son chemin historique. Un domaine sur un Topic est facultatif.

`hub` reste réservé aux pages d’accueil des dossiers de bases, hors objets métier et hors Inbox ; voir [[Hub|Hub]].


Décision sur le rôle des domaines, 29 novembre 2026.
