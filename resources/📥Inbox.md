
`button-quicktask`

# Inbox : trier les notes

Cette page rassemble les notes à rattacher, sans les déplacer et sans créer un nouveau dossier de capture. Les tâches rapides restent dans le journal du jour ; les captures restent dans `pages/` ou `fleeting/`.

## Tri quotidien

Prendre quelques notes de la première vue, puis décider pour chacune :

1. **Note ordinaire, Log ou ressource** : un lien `parent` ou `relations` suffit à la considérer comme rattachée et à la retirer des deux vues de l'Inbox. Un `topic` convient aussi. Choisir la propriété selon son sens : hiérarchie pour `parent`, lien transversal pour `relations`, sujet pour `topic`. Il n'est pas nécessaire d'ajouter un Topic ou un champ GTD à un Log déjà relié.
2. **Objet GTD** : utiliser en priorité les relations `gtd_*` prévues par son modèle. Un Log lié à un projet reste un Log : ne pas le convertir en objet GTD uniquement pour le ranger. Les objets GTD sont suivis dans [[GTD - Contrôles]], pas dans cette Inbox.
3. **Action à suivre** : créer une tâche `#Todo` dans le journal avec un lien vers la note utile. Une simple checklist reste dans sa note.
4. **À conserver sans suivi actif** : utiliser le bouton d'archivage existant, seulement après avoir décidé que la note n'est plus à trier.

Les colonnes de la base permettent d'ouvrir la note et d'éditer les propriétés. Ne renseigner que les champs utiles au type choisi ; aucun lien supplémentaire n'est exigé quand la note ordinaire possède déjà un parent ou une relation.

## À trier

Notes ordinaires sans `parent`, sans `relations`, sans `topic` et sans rattachement GTD explicite. Renseigner l'une de ces propriétés les retire de cette première vue. Les liens présents uniquement dans le corps et les liens entrants ne sont pas analysés : ouvrir la note avant de décider.

![[GTD.Inbox.base#À trier]]

## Déjà liées au GTD, sans Topic

Vue complémentaire facultative : notes ordinaires ayant déjà un rattachement GTD mais ni `topic`, ni `parent`, ni `relations`. Compléter le Topic seulement si cela facilite le classement. Un parent ou une relation suffit également à sortir de cette vue. L'absence de Topic n'est pas une non-conformité.

![[GTD.Inbox.base#GTD sans Topic]]

## Périmètre et limites

- Notes Markdown de `pages/` et `fleeting/` ; hors `pages/4. Archives/` et tag `archived`.
- Objets GTD du référentiel exclus : raison d'être, vision, objectif, domaine, projet, étape, monolithe et routine. Leurs règles de rattachement GTD restent inchangées.
- Journaux, modèles, miroirs et collections techniques hors périmètre.
- Rattachements examinés dans les propriétés : `parent`, `relations`, `topic`, `gtd_projet`, `gtd_objectif`, `gtd_domaine`, `gtd_vision`, `gtd_raison_detre`.
- La présence d'un champ ne garantit pas que son lien existe. Cette vue trie les notes ; elle ne remplace pas les contrôles de cohérence.
- Aucun classement, archivage, changement de statut ni traitement automatique n'est exécuté par cette page.

Retour : [[GTD - Pilotage]] · [[GTD - Contrôles]]
