
`button-quicktask`

# Inbox : trier les notes

L’Inbox est une vue de tri, pas un dossier de capture. Les tâches rapides restent dans le journal ; les captures restent dans `pages/` ou `fleeting/`. Aucune vue ne classe, déplace ou supprime automatiquement une note.

## Tri quotidien

- **Note de contenu sous `pages/`, y compris GTD** : au moins un `topic` explicite, hors archives, hubs et notes techniques. Un parent, des relations ou un lien GTD ne dispensent pas du Topic dans ce seul périmètre.
- **Hors `pages/`**, notamment `fleeting/`, `bases/`, `briefings/` et `journals/` : `topic` facultatif ; son absence ne doit pas être signalée.
- **Note ordinaire, Log, Meeting, Pensées ou fleeting** : `parent` direct et `relations` sont libres ; aucun formalisme GTD ni règle de multirattachement GTD ne s’applique. Conserver les anciens liens GTD sans migration destructive.
- **Objet GTD** : compléter aussi les propriétés et le rattachement attendus de son type. Un auto-lien ou un `parent` vers soi n’est pas un ascendant réel.
- **Topic** : sujet transversal hors GTD, type `Topic` et propriété `topic`. Son domaine est facultatif ; un `parent` direct et un éventuel `gtd_domaine` existant sont préservés. L’auto-topic n’est pas un rattachement à un domaine.
- **Action** : tâche `#Todo` avec le lien utile ; les checklists locales restent dans leur note. L’archivage relève d’une décision, pas d’une disparition automatique de l’Inbox.

## À trier

Notes de contenu sous `pages/` sans Topic, hors archives, hubs et notes techniques, et objets GTD dont le rattachement structurel attendu manque. Hors `pages/`, l’absence de Topic ne motive aucun signalement. Ne pas inventer de Topic pour une note à classer. Un Topic sans domaine n’est pas un objet GTD incomplet.

Les contrôles structurels GTD sont indépendants de ce périmètre thématique : un objet GTD dans `bases/` reste contrôlé pour son ascendant et ses propriétés GTD attendues, même si `topic` y est facultatif.

![[GTD.Inbox.base#À trier]]

## Rattachements GTD attendus

Le formalisme est limité aux huit types suivants et reste indépendant de l’obligation Topic. Les objets GTD de `bases/` restent notamment contrôlés pour leur ascendant :

- **Raison d’être** : racine, sans rattachement supérieur obligatoire.
- **Vision** : `gtd_raison_detre`.
- **Domaine** : au moins `gtd_vision` **ou** `gtd_raison_detre` ; les deux sont possibles.
- **Objectif** : au moins `gtd_vision` ou `gtd_domaine`.
- **Projet et monolithe** : au moins `gtd_objectif` ou `gtd_domaine`.
- **Étape** : `gtd_projet`, vers un projet GTD, pas un monolithe.
- **Routine** : `gtd_domaine` ; son projet d’installation ne suffit pas.

`parent`, `relations`, `topic` et les auto-liens d’identité ne compensent pas l’absence du rattachement supérieur requis.

![[GTD.Inbox.base#GTD à rattacher]]

## Notes de contenu sans Topic

Ces vues de classement Topic concernent uniquement le contenu sous `pages/`, hors archives, hubs et notes techniques, sans se limiter aux objets GTD. Dans ce périmètre, un `parent` ou des `relations` ne dispense pas du Topic. Hors `pages/`, notamment dans `fleeting/`, `bases/`, `briefings/` et `journals/`, son absence ne doit pas être signalée.

![[GTD.Inbox.base#Informations sans Topic]]

![[GTD.Inbox.base#GTD sans Topic]]

## Périmètre et limites

- **Tri Topic** : uniquement les notes de contenu sous `pages/`, hors archives, hubs (`hub`, ancienne casse `Hub`) et notes techniques. Hors `pages/`, Topic est facultatif, y compris sur les captures fleeting et les fiches de `bases/`.
- **Structure GTD** : périmètre indépendant ; un objet GTD dans `bases/` reste contrôlé pour le rattachement attendu de son type. Modèles, miroirs, corbeille et archives restent hors tri actif.
- Les filtres de [[GTD.Inbox.base]] définissent la portée effectivement sélectionnée. La lecture de cette documentation ne prouve ni l’exécution native des vues ni la synchronisation des clients.
- Les fiches GTD non archivées restent à compléter indépendamment de leur statut. Cette règle de tri ne change pas les alertes d’attente ou de pause de [[GTD - Contrôles]].
- Distinguer propriété renseignée, cible résolue et cible correctement typée. Les liens du corps ou entrants ne fabriquent pas un Topic explicite et ne choisissent pas un rattachement à la place de Christian.
- Préserver les parents réels et les anciens liens ; aucune migration de masse n’est déduite de cette règle de tri.

## À trier candidate

Vue expérimentale indépendante du contrôle de classement Topic. Sa définition courante se lit dans [[GTD.Inbox.base]] ; les exclusions communes restent appliquées. Elle ne doit pas être interprétée comme une alerte d’absence de Topic hors `pages/`.

Sortir de cette candidate ne prouve ni le classement thématique requis dans `pages/` ni la complétude structurelle GTD. Ce n’est ni un contrôle de conformité ni une règle de multirattachement GTD sur les notes ordinaires.

![[GTD.Inbox.base#À trier candidate]]


## Topics transversaux

Le fichier [[GTD.Topics.base]] conserve son chemin historique, mais la collection `Topic` est hors GTD. L’absence de domaine y reste une exploration facultative, pas une anomalie à corriger pour sortir de l’Inbox.

Définitions : [[r_templates/properties/type/Topic|Topic]] · [[r_templates/resources/bases_properties/Commun/topic|topic]]. Retour : [[GTD - Pilotage]] · [[GTD - Contrôles]].

Décision actuelle de Christian, 29 novembre 2026 : https://discord.com/channels/1570093649499525302/1575236812933169245/1576601081838829621

Les consignes antérieures du 29 novembre sur les Topics GTD, leur domaine obligatoire et le caractère facultatif du classement Topic sont remplacées par cette décision.

Précision finale de portée, 29 novembre 2026 : https://discord.com/channels/1570093649499525302/1575236812933169245/1576611348895371355
