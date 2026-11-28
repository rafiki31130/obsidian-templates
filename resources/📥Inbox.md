
`button-quicktask`

# Inbox : trier les notes

Cette page rassemble les notes à rattacher, sans les déplacer et sans créer un nouveau dossier de capture. Les tâches rapides restent dans le journal du jour ; les captures restent dans `pages/` ou `fleeting/`.

## Tri quotidien

Prendre quelques notes de la première vue, puis décider pour chacune :

1. **Ressource ou référence** : renseigner `topic` avec le sujet existant, et ses Topics parents si nécessaire. Un Topic suffit ; pas besoin d'inventer un projet.
2. **Élément d'un travail GTD** : ouvrir la note, choisir le bon type avec « Définir le type », puis renseigner les liens prévus par ce modèle. Ne pas transformer une simple action en projet.
3. **Action à suivre** : créer une tâche `#Todo` dans le journal avec un lien vers la note utile. Une simple checklist reste dans sa note.
4. **À conserver sans suivi actif** : utiliser le bouton d'archivage existant, seulement après avoir décidé que la note n'est plus à trier.

Les colonnes de la base permettent d'ouvrir la note et d'éditer les propriétés. Ne renseigner que les champs utiles au type choisi. `parent` est montré pour aider à comprendre le contexte ; il ne remplace pas automatiquement un Topic ou un rattachement GTD.

## À trier

Notes sans Topic **et** sans rattachement GTD explicite. Ajouter un Topic ou un rattachement GTD les retire de cette première vue. Les liens présents uniquement dans le corps et les liens entrants ne sont pas analysés : ouvrir la note avant de décider.

![[GTD.Inbox.base#À trier]]

## Déjà liées au GTD, sans Topic

Vue complémentaire, pas une alerte de non-conformité. Ces notes ordinaires ont déjà un rattachement GTD ; compléter `topic` uniquement si cela facilite leur classement. Les objets `GTD-*` eux-mêmes n'apparaissent pas ici : leurs champs obligatoires sont vérifiés dans [[GTD - Contrôles]].

![[GTD.Inbox.base#GTD sans Topic]]

## Périmètre et limites

- Notes Markdown de `pages/` et `fleeting/` ; hors `pages/4. Archives/` et tag `archived`.
- Objets GTD du référentiel exclus : raison d'être, vision, objectif, domaine, projet, étape, monolithe et routine.
- Journaux, modèles, miroirs et collections techniques hors périmètre.
- Rattachements examinés : `topic`, `gtd_projet`, `gtd_objectif`, `gtd_domaine`, `gtd_vision`, `gtd_raison_detre`.
- La présence d'un champ ne garantit pas que son lien existe. Cette vue trie les notes ; elle ne remplace pas les contrôles de cohérence.
- Aucun classement, archivage, changement de statut ni traitement automatique n'est exécuté par cette page.

Retour : [[GTD - Pilotage]] · [[GTD - Contrôles]]
