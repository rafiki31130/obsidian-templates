
`button-quicktask`

# Inbox : trier les notes

Cette page rassemble les notes à rattacher, sans les déplacer. Les tâches rapides restent dans le journal du jour ; les captures restent dans `pages/` ou `fleeting/`.

## Tri quotidien

- **Note ordinaire, Log ou ressource** : un `parent`, une `relations` ou un `topic` suffit. Ne pas imposer un champ GTD supplémentaire. Choisir selon le sens : hiérarchie, lien transversal ou sujet.
- **Objet GTD** : compléter le rattachement GTD attendu pour son type, selon la liste ci-dessous. `parent`, `relations` et `topic` ne compensent pas son absence. Un Log lié à un projet reste un Log.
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
- **Raison d'être** : racine du modèle, sans parent obligatoire.

Vue ciblée des mêmes fiches GTD que dans « À trier » :

![[GTD.Inbox.base#GTD à rattacher]]

## Déjà liées au GTD, sans Topic

Vue complémentaire facultative des notes ordinaires ayant un rattachement GTD, sans `parent`, `relations` ni `topic`. Ce n'est pas une anomalie. Un parent ou une relation suffit à sortir de cette vue.

![[GTD.Inbox.base#GTD sans Topic]]

## Périmètre et limites

- Notes ordinaires de `pages/` et `fleeting/` ; fiches GTD également dans les collections `bases/` ou ailleurs dans le vault de données.
- Archives (`pages/4. Archives/`, tag `archived`), corbeille, modèles et miroirs exclus.
- Les fiches GTD non archivées sont vérifiées indépendamment de leur statut, y compris attente ou pause ; cette règle de tri ne change pas les alertes de [[GTD - Contrôles]].
- Contrôle des propriétés **renseignées**, pas de l'existence ni du type des cibles. Les liens cassés ou mal typés relèvent des contrôles de cohérence. Les liens du corps et entrants ne sont pas analysés ici.
- Aucun parent n'est choisi automatiquement ; aucune note n'est classée, déplacée ou modifiée par cette vue.

Retour : [[GTD - Pilotage]] · [[GTD - Contrôles]]

## À trier candidate

Vue expérimentale indépendante des règles par type ci-dessus : notes Markdown du périmètre commun de la base dont **aucun** des champs `gtd_projet`, `gtd_objectif`, `gtd_domaine`, `gtd_vision`, `gtd_raison_detre`, `gtd_routine` n'est renseigné. `topic`, `parent`, `relations`, le type et le statut ne jouent aucun rôle dans ce filtre. Un seul de ces champs GTD rempli suffit à sortir de cette vue.

Les exclusions communes de la base restent appliquées. Cette vue candidate n'est pas un contrôle de conformité et ne remplace pas les vues existantes.

![[GTD.Inbox.base#À trier candidate]]

## Topics et informations à classer

Les Topics appartiennent au modèle GTD documentaire. Ils sont enfants de domaines par `gtd_domaine`. Un Topic sans domaine remonte dans « À trier » et « GTD à rattacher », même si son auto-topic est renseigné.

![[GTD.Topics.base#Sans domaine]]

Une information qui n'entre dans aucun Topic appelle une décision : est-elle inutile, ou le Topic / domaine pertinent reste-t-il à identifier ? Aucune suppression n'est automatique. La vue suivante repère seulement l'absence de **Topic explicite** ; lire le contexte, notamment le parent, avant de conclure.

![[GTD.Inbox.base#Informations sans Topic]]

Les hubs (`type: hub`, ancienne casse `Hub`) sont réservés aux pages de dossiers de bases et exclus de toutes les vues de l'Inbox, y compris la candidate. La candidate conserve son critère expérimental distinct, fondé uniquement sur les champs `gtd_*`.
