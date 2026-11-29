
Lien vers une fiche `GTD-Routine`, pour rattacher un Log ou une autre note à la routine suivie.

## Type et rôle

- Propriété : `gtd_routine`.
- Type attendu : **Liste de liens**.
- Cible : fiche de type `GTD-Routine`.
- Schéma : [[r_templates/resources/bases_properties/GTD/GTD|GTD]].

Sur une routine, ce champ contient son auto-lien d'identité. Sur une note satellite, il référence la routine suivie. Il ne remplace pas `gtd_domaine` sur une routine et n'est ni une fréquence ni un statut.

## Saisie

Le modèle Routine préremplit `- "[[{{title}}]]"`. Le modèle Log propose une liste vide à renseigner seulement si le log suit une routine. Préserver un `parent` existant ; ne pas recopier ses liens dans `gtd_projet` lorsque le parent est une routine.

L'Inbox reconnaît ce rattachement et Relations.base affiche les notes liées par ce champ. Les contrôles GTD vérifient que les cibles existent et sont des routines.

Décision : https://discord.com/channels/1570093649499525302/1575236812933169245/1576571672130097173
