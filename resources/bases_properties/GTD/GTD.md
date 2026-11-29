
[[r_templates/resources/bases_properties/bases_properties|Catalogue des schémas]]

Définitions communes du schéma **GTD**. Chaque propriété est définie une seule fois, quel que soit le nombre de bases qui l’affichent.

Champs génériques : [[r_templates/resources/bases_properties/Commun/Commun|Schéma commun]].

Bases : `GTD.Domaines`, `GTD.Etapes`, `GTD.Objectifs`, `GTD.Projets`, `GTD.ProjetsMonolithes`, `GTD.RaisonsDetre`, `GTD.Routines`, `GTD.Topics`, `GTD.Visions`.

## Propriétés

| Propriété | Type attendu |
|---|---|
| [[r_templates/resources/bases_properties/GTD/gtd_predecesseurs|gtd_predecesseurs]] | **Liste de liens** |
| [[r_templates/resources/bases_properties/GTD/formula.nombre_predecesseurs_bloquants|formula.nombre_predecesseurs_bloquants]] | **Calculée (lecture seule)** |
| [[r_templates/resources/bases_properties/GTD/formula.projet_actif|formula.projet_actif]] | **Calculée (lecture seule)** |
| [[r_templates/resources/bases_properties/GTD/gtd_domaine|gtd_domaine]] | **Texte ou liste de liens** |
| [[r_templates/resources/bases_properties/GTD/gtd_echeance|gtd_echeance]] | **Date** |
| [[r_templates/resources/bases_properties/GTD/gtd_horizon|gtd_horizon]] | **Nombre** |
| [[r_templates/resources/bases_properties/GTD/gtd_objectif|gtd_objectif]] | **Texte ou liste de liens** |
| [[r_templates/resources/bases_properties/GTD/gtd_projet|gtd_projet]] | **Liste** |
| [[r_templates/resources/bases_properties/GTD/gtd_raison_detre|gtd_raison_detre]] | **Texte ou liste de liens** |
| [[r_templates/resources/bases_properties/GTD/gtd_routine|gtd_routine]] | **Liste de liens** |
| [[r_templates/resources/bases_properties/GTD/gtd_statut_etape/gtd_statut_etape|gtd_statut_etape]] | **Texte** |
| [[r_templates/resources/bases_properties/GTD/gtd_statut_objectif/gtd_statut_objectif|gtd_statut_objectif]] | **Texte** |
| [[r_templates/resources/bases_properties/GTD/gtd_statut_projet/gtd_statut_projet|gtd_statut_projet]] | **Texte** |
| [[r_templates/resources/bases_properties/GTD/gtd_statut_routine/gtd_statut_routine|gtd_statut_routine]] | **Texte** |
| [[r_templates/resources/bases_properties/GTD/gtd_topic|gtd_topic]] | **Liste de liens** |
| [[r_templates/resources/bases_properties/GTD/gtd_vision|gtd_vision]] | **Texte ou liste de liens** |
| [[r_templates/resources/bases_properties/GTD/type/type|type]] | **Texte** |

Une propriété sans pages enfants est une fiche directe. Un dossier et une note de dossier ne sont conservés que lorsqu’il existe des fiches enfants de valeurs fixes du schéma. Aucune valeur personnelle n’est cataloguée. La fréquence d'une routine n'est pas une propriété : elle est portée par sa tâche récurrente 🔁.

## Auto-liens d'identité

Chaque fiche des types ci-dessous porte un lien vers elle-même, en liste de liens, pour préremplir la propriété correspondante :

- `GTD-RaisonDetre` : `gtd_raison_detre`.
- `GTD-Vision` : `gtd_vision`.
- `GTD-Domaine` : `gtd_domaine`.
- `GTD-Objectif` : `gtd_objectif`.
- `GTD-Projet` et `GTD-ProjetMonolithe` : `gtd_projet`.
- `GTD-Routine` : `gtd_routine`.
- `GTD-Topic` : `gtd_topic` (contexte documentaire).

Les modèles utilisent `- "[[{{title}}]]"`, avec des guillemets doubles pour préserver les apostrophes du titre lors de la substitution. Cet auto-lien est une identité, pas un rattachement supérieur. Les autres liens GTD restent à renseigner selon leur rôle. Aucun champ d'auto-lien n'est ajouté aux étapes.

L'auto-lien `gtd_projet` d'un monolithe est accepté par les contrôles uniquement lorsqu'il cible cette même fiche ; il n'autorise pas les étapes à choisir un monolithe comme parent. Une dépendance vers soi dans `gtd_predecesseurs` reste invalide.

`gtd_routine` référence une routine depuis un Log ou une autre note ; il ne remplace pas le `gtd_domaine` obligatoire de la routine. Préserver un `parent` existant. Le modèle Log propose cette propriété facultative vide.

Décisions : https://discord.com/channels/1570093649499525302/1575236812933169245/1576559882058866779 et https://discord.com/channels/1570093649499525302/1575236812933169245/1576571672130097173

## Extension documentaire : Topics

Le modèle GTD intègre [[r_templates/resources/bases_properties/GTD/type/GTD-Topic|GTD-Topic]], enfant d'un ou plusieurs domaines par `gtd_domaine`. La propriété [[r_templates/resources/bases_properties/GTD/gtd_topic|gtd_topic]] classe les notes d'information sous ces sujets ; sa définition unique appartient au schéma GTD, même lorsqu'une note d'une autre famille l'utilise.

Base dédiée : [[GTD.Topics.base]]. L'auto-lien `gtd_topic` n'est pas un rattachement supérieur ; chaque Topic doit avoir un domaine valide. Ce contexte documentaire est indépendant de `gtd_projet` et `gtd_routine`, sans compter dans le multirattachement métier. Les cibles historiques vers des domaines sont conservées sous la clé migrée.

Aucun statut, échéance obligatoire ou charge d'action n'est ajouté aux Topics. Une note sans Topic appelle une revue de son intérêt ou l'identification d'un domaine, jamais une suppression automatique. Les noms humains des Topics et des vues restent inchangés.

Nommage aligné le 29 novembre 2026 sur décision de Christian. Source de l'intégration documentaire antérieure à ce renommage : https://discord.com/channels/1570093649499525302/1575236812933169245/1576584470323138671
