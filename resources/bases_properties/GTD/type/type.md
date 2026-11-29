
Identifie le sous-type de fiche dans le schéma GTD. Une seule valeur est portée par la propriété type.

## Type et rôle

- Propriété : `type`.
- Type attendu : **Texte**.
- Schéma : [[r_templates/resources/bases_properties/GTD/GTD|GTD]].
- Type natif actuellement enregistré : Texte.

Utilisée par : `GTD.Domaines`, `GTD.Etapes`, `GTD.Objectifs`, `GTD.Projets`, `GTD.ProjetsMonolithes`, `GTD.RaisonsDetre`, `GTD.Routines`, `GTD.Topics`, `GTD.Visions`.

## Valeurs prévues par le schéma

- [[r_templates/resources/bases_properties/GTD/type/GTD-Domaine|GTD-Domaine]]
- [[r_templates/resources/bases_properties/GTD/type/GTD-Etape|GTD-Etape]]
- [[r_templates/resources/bases_properties/GTD/type/GTD-Objectif|GTD-Objectif]]
- [[r_templates/resources/bases_properties/GTD/type/GTD-Projet|GTD-Projet]]
- [[r_templates/resources/bases_properties/GTD/type/GTD-ProjetMonolithe|GTD-ProjetMonolithe]]
- [[r_templates/resources/bases_properties/GTD/type/GTD-RaisonDetre|GTD-RaisonDetre]]
- [[r_templates/resources/bases_properties/GTD/type/GTD-Routine|GTD-Routine]]
- [[r_templates/resources/bases_properties/GTD/type/GTD-Topic|GTD-Topic]]
- [[r_templates/resources/bases_properties/GTD/type/GTD-Vision|GTD-Vision]]

## Extension documentaire

- `GTD-Topic` est le type canonique des sujets documentaires, enfants d'un domaine par `gtd_domaine`. La base `GTD.Topics` le sélectionne ; les notes s'y relient par [[r_templates/resources/bases_properties/GTD/gtd_topic|gtd_topic]].
- `hub` reste un type structurel réservé aux pages de dossiers de bases, hors objets métier et hors Inbox ; voir [[r_templates/properties/type/Hub|Hub]].
