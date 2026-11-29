
`button-quicktask`

# Inbox : trier les notes

Cette page rassemble les notes à rattacher, sans les déplacer. Les tâches rapides restent dans le journal du jour ; les captures restent dans `pages/` ou `fleeting/`.

## Tri quotidien

- **Note ordinaire, Log ou ressource** : un `parent`, une `relations` ou un `gtd_topic` suffit. Ne pas imposer un champ GTD supplémentaire. Choisir selon le sens : hiérarchie, lien transversal ou sujet.
- **Objet GTD** : compléter le rattachement GTD attendu pour son type, selon la liste ci-dessous. `parent`, `relations` et le contexte documentaire `gtd_topic` ne compensent pas son absence. Un Log lié à un projet reste un Log.
- **Action** : tâche `#Todo` dans le journal, avec le lien utile ; les checklists restent dans leur note.
- **Archive** : utiliser le bouton existant seulement après avoir décidé que la note n'est plus à trier.

## À trier

Cette vue réunit les notes ordinaires sans rattachement et les fiches GTD dont le rattachement attendu est vide. Elle conserve le tri par type puis par nom.

![[GTD.Inbox.base#À trier]]

## Rattachements GTD attendus

- **Vision** : `gtd_raison_detre`.
- **Domaine** : `gtd_vision`.
- **Objectif** : au moins `gtd_vision` ou `gtd_domaine`.
- **Projet et monolithe** : au moins `gtd_objectif` ou `gtd_domaine`.
- **Étape** : `gtd_projet`.
- **Routine** : `gtd_domaine` ; son éventuel projet d'installation ne suffit pas.
- **Topic (`GTD-Topic`)** : `gtd_domaine` ; son auto-lien `gtd_topic` ne suffit pas.
- **Raison d'être** : racine du modèle, sans parent obligatoire.

Vue ciblée des mêmes fiches GTD que dans « À trier » :

![[GTD.Inbox.base#GTD à rattacher]]

## Déjà liées au GTD, sans Topic

Vue complémentaire facultative des notes ordinaires ayant un rattachement GTD, sans `parent`, `relations` ni `gtd_topic`. Ce n'est pas une anomalie. Un parent ou une relation suffit à sortir de cette vue.

![[GTD.Inbox.base#GTD sans Topic]]

## Périmètre et limites

- Périmètre commun actuel de la base : notes Markdown de `pages/`, ainsi que de `bases/` lorsque leur chemin contient `GTD`. Les captures restent possibles dans `fleeting/`, mais ce dossier n'est pas sélectionné par ce filtre commun.
- Archives (`pages/4. Archives/`, tag `archived`) et hubs exclus ; les chemins hors du périmètre commun, notamment corbeille, modèles et miroirs, ne sont pas sélectionnés.
- Les fiches GTD non archivées sont vérifiées indépendamment de leur statut, y compris attente ou pause ; cette règle de tri ne change pas les alertes de [[GTD - Contrôles]].
- Contrôle des propriétés **renseignées**, pas de l'existence ni du type des cibles. Les liens cassés ou mal typés relèvent des contrôles de cohérence. Les liens du corps et entrants ne sont pas analysés ici.
- Aucun parent n'est choisi automatiquement ; aucune note n'est classée, déplacée ou modifiée par cette vue.

Retour : [[GTD - Pilotage]] · [[GTD - Contrôles]]

## À trier candidate

Vue expérimentale indépendante des règles par type ci-dessus : notes Markdown du périmètre commun de la base dont **aucun** des champs `gtd_projet`, `gtd_objectif`, `gtd_domaine`, `gtd_vision`, `gtd_raison_detre`, `gtd_routine`, `gtd_topic` n'est renseigné. `parent`, `relations`, le type et le statut ne jouent aucun rôle dans ce filtre. Un seul de ces sept champs rempli suffit à sortir de cette vue, y compris le seul `gtd_topic`.

Les exclusions communes de la base restent appliquées. Cette vue candidate n'est pas un contrôle de conformité et ne remplace pas les vues existantes.

![[GTD.Inbox.base#À trier candidate]]

## Topics et informations à classer

Les Topics portent le type `GTD-Topic` et appartiennent au modèle GTD documentaire. Ils sont enfants de domaines par `gtd_domaine`. Un Topic sans domaine remonte dans « À trier » et « GTD à rattacher », même si son auto-lien `gtd_topic` est renseigné.

![[GTD.Topics.base#Sans domaine]]

Une information qui n'entre dans aucun Topic appelle une décision : est-elle inutile, ou le Topic / domaine pertinent reste-t-il à identifier ? Aucune suppression n'est automatique. La vue suivante repère seulement l'absence de **contexte `gtd_topic` explicite** ; elle ne valide ni les cibles ni le contexte hérité. Lire le contexte, notamment le parent, avant de conclure.

![[GTD.Inbox.base#Informations sans Topic]]

Les hubs (`type: hub`, ancienne casse `Hub`) sont réservés aux pages de dossiers de bases et exclus de toutes les vues de l'Inbox, y compris la candidate. La candidate conserve son critère expérimental distinct, fondé sur les sept champs explicitement énumérés, dont `gtd_topic`. Ce dernier est un contexte documentaire, pas un rattachement métier ; il peut coexister avec `gtd_projet` ou `gtd_routine` sans multirattachement métier.

Nommage aligné le 29 novembre 2026 : propriété `gtd_topic`, type `GTD-Topic`. Les noms des vues restent inchangés. Les cibles historiques vers des domaines sont préservées sous la clé migrée.
