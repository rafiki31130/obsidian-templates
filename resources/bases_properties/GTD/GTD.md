
[[r_templates/resources/bases_properties/bases_properties|Catalogue des schémas]]

Définitions communes du schéma **GTD**. Chaque propriété est définie une seule fois, quel que soit le nombre de bases qui l’affichent.

Champs génériques : [[r_templates/resources/bases_properties/Commun/Commun|Schéma commun]].

Bases : `GTD.Domaines`, `GTD.Etapes`, `GTD.Objectifs`, `GTD.Projets`, `GTD.ProjetsMonolithes`, `GTD.RaisonsDetre`, `GTD.Routines`, `GTD.Taches`, `GTD.Visions`.

## Propriétés

| Propriété | Type attendu |
|---|---|
| [[r_templates/resources/bases_properties/GTD/gtd_predecesseurs|gtd_predecesseurs]] | **Liste de liens** |
| [[r_templates/resources/bases_properties/GTD/formula.nombre_predecesseurs_bloquants|formula.nombre_predecesseurs_bloquants]] | **Calculée (lecture seule)** |
| [[r_templates/resources/bases_properties/GTD/formula.projet_actif|formula.projet_actif]] | **Calculée (lecture seule)** |
| [[r_templates/resources/bases_properties/GTD/formula.statut_etape|formula.statut_etape]] | **Calculée (lecture seule)** |
| [[r_templates/resources/bases_properties/GTD/formula.statut_objectif|formula.statut_objectif]] | **Calculée (lecture seule)** |
| [[r_templates/resources/bases_properties/GTD/formula.statut_projet|formula.statut_projet]] | **Calculée (lecture seule)** |
| [[r_templates/resources/bases_properties/GTD/formula.statut_routine|formula.statut_routine]] | **Calculée (lecture seule)** |
| [[r_templates/resources/bases_properties/GTD/formula.statut_tache|formula.statut_tache]] | **Calculée (lecture seule)** |
| [[r_templates/resources/bases_properties/GTD/gtd_domaine|gtd_domaine]] | **Texte ou liste de liens** |
| [[r_templates/resources/bases_properties/GTD/gtd_debut|gtd_debut]] | **Date** |
| [[r_templates/resources/bases_properties/GTD/gtd_echeance|gtd_echeance]] | **Date** |
| [[r_templates/resources/bases_properties/GTD/gtd_fin|gtd_fin]] | **Date** |
| [[r_templates/resources/bases_properties/GTD/gtd_horizon|gtd_horizon]] | **Nombre** |
| [[r_templates/resources/bases_properties/GTD/gtd_objectif|gtd_objectif]] | **Texte ou liste de liens** |
| [[r_templates/resources/bases_properties/GTD/gtd_projet|gtd_projet]] | **Liste** |
| [[r_templates/resources/bases_properties/GTD/gtd_raison_detre|gtd_raison_detre]] | **Texte ou liste de liens** |
| [[r_templates/resources/bases_properties/GTD/gtd_recurrence|gtd_recurrence]] | **Texte** |
| [[r_templates/resources/bases_properties/GTD/gtd_routine|gtd_routine]] | **Liste de liens** |
| [[r_templates/resources/bases_properties/GTD/gtd_statut_etape/gtd_statut_etape|gtd_statut_etape]] | **Texte** |
| [[r_templates/resources/bases_properties/GTD/gtd_statut_objectif/gtd_statut_objectif|gtd_statut_objectif]] | **Texte** |
| [[r_templates/resources/bases_properties/GTD/gtd_statut_projet/gtd_statut_projet|gtd_statut_projet]] | **Texte** |
| [[r_templates/resources/bases_properties/GTD/gtd_statut_routine/gtd_statut_routine|gtd_statut_routine]] | **Texte** |
| [[r_templates/resources/bases_properties/GTD/gtd_statut_tache/gtd_statut_tache|gtd_statut_tache]] | **Texte** |
| [[r_templates/resources/bases_properties/GTD/gtd_vision|gtd_vision]] | **Texte ou liste de liens** |
| [[r_templates/resources/bases_properties/GTD/type/type|type]] | **Texte** |

Le type [[r_templates/resources/bases_properties/GTD/type/GTD-Tache|GTD-Tache]] suit le modèle de tâches de [[CONVENTIONS#Modèle de tâches]] : rattachement au domaine par `gtd_domaine` (condition de sortie de l’Inbox, distincte de `topic`), sans objectif ni auto-lien ni auto-parent. Ses propriétés propres sont `gtd_statut_tache`, `gtd_debut` et `gtd_fin`. Il n’apparaît ni au Portefeuille, ni au Sprint, ni dans la charge.

Une propriété sans pages enfants est une fiche directe. Un dossier et une note de dossier ne sont conservés que lorsqu’il existe des fiches enfants de valeurs fixes du schéma. Aucune valeur personnelle n’est cataloguée. La fréquence d'une routine est portée par sa propriété `gtd_recurrence`, au format RRULE. Les anciennes tâches récurrentes 🔁 restent lues jusqu'à leur migration.

## Auto-liens d'identité

Chaque fiche des types ci-dessous porte un lien vers elle-même, en liste de liens, pour préremplir la propriété correspondante :

- `GTD-RaisonDetre` : `gtd_raison_detre`.
- `GTD-Vision` : `gtd_vision`.
- `GTD-Domaine` : `gtd_domaine`.
- `GTD-Objectif` : `gtd_objectif`.
- `GTD-Projet` et `GTD-ProjetMonolithe` : `gtd_projet`.
- `GTD-Routine` : `gtd_routine`.

Les modèles utilisent `- "[[{{title}}]]"`, avec des guillemets doubles pour préserver les apostrophes du titre lors de la substitution. Cet auto-lien est une identité, pas un rattachement supérieur. Les huit types GTD préremplissent aussi `parent` avec le lien littéral vers leur propre titre ; ce parent d’identité n’est pas un ascendant réel. Conserver les autres parents. Les autres liens GTD restent à renseigner selon leur rôle. Aucun champ d'auto-lien n'est ajouté aux étapes.

L'auto-lien `gtd_projet` d'un monolithe est accepté par les contrôles uniquement lorsqu'il cible cette même fiche ; il n'autorise pas les étapes à choisir un monolithe comme parent. Une dépendance vers soi dans `gtd_predecesseurs` reste invalide.

`gtd_routine` référence une routine depuis un Log ou une autre note ; il ne remplace pas le `gtd_domaine` obligatoire de la routine. Préserver un `parent` existant. Le modèle Log propose cette propriété facultative vide.


## Topics transversaux et périmètre GTD

Chaque domaine est systématiquement aussi un Topic : sa fiche garde l’unique `type: GTD-Domaine` et porte son propre lien dans `topic`, en conservant les autres Topics. Ce rôle transversal est légitime, pas seulement une compatibilité historique. Ne pas créer une seconde fiche ou ajouter un second type pour le matérialiser.

Le type `Topic` reste indépendant et hors GTD. L’identité thématique systématique des domaines ne transforme pas tous les Topics en objets GTD et n’élargit pas le signalement d’absence de Topic hors `pages/`.

Le classement [[r_templates/resources/bases_properties/Commun/topic|topic]] est possible sur toute note de contenu, y compris les fiches GTD, mais appartient au schéma Commun.

Sous `pages/`, hors archives, hubs et notes techniques, le rattachement minimum est **`topic` OU `parent` renseigné**. Une note avec un parent n’a pas besoin d’un Topic additionnel. **`relations` seul ne satisfait pas ce critère.** Hors `pages/`, notamment dans `fleeting/`, `bases/`, `briefings/` et `journals/`, cette obligation de rattachement minimum ne s’applique pas.

Les contrôles structurels GTD restent indépendants : un objet GTD dans `bases/` reste contrôlé pour son ascendant et ses propriétés GTD attendues. L’auto-parent GTD remplit la présence du rattachement minimum générique, mais ne valide jamais un ascendant GTD structurel. Domaine → `gtd_vision` OU `gtd_raison_detre` reste notamment inchangé. Le type [[r_templates/properties/type/Topic|Topic]] est hors GTD. Le chemin historique [[GTD.Topics.base]] ne change pas pour éviter un renommage inutile.

Le domaine d’un Topic est facultatif ; conserver son `parent` direct et son éventuel `gtd_domaine`. L’auto-topic n’est pas une preuve de rattachement à un domaine. Les Topics ne comptent ni au Sprint ni dans la charge.

Le formalisme GTD est limité aux neuf types du [[r_templates/resources/bases_properties/GTD/type/type|catalogue des types GTD]]. `GTD-Tache` en est l’exception explicite, décrite ci-dessus. Les notes ordinaires (Log, Meeting, Pensées, fleeting…) utilisent librement `parent` et `relations`, sans obligation de lien ou workflow GTD. Leurs anciens liens GTD restent préservés, sans règle de multirattachement GTD sur ces notes.

Un `GTD-Domaine` se rattache à au moins une vision (`gtd_vision`) **ou** une raison d’être (`gtd_raison_detre`). Son auto-lien `gtd_domaine` et son auto-parent ne satisfont pas ce rattachement supérieur.

Décision actuelle, 29 novembre 2026.


Précision de portée, 29 novembre 2026.

Décision sur le rôle des domaines, 29 novembre 2026.

Dernière décision de rattachement, 29 novembre 2026.
