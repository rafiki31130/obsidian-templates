
`button-quicktask`

# Inbox : trier les notes

L’Inbox est une vue de tri, pas un dossier de capture. Les tâches rapides restent dans le journal ; les captures restent dans `pages/` ou `fleeting/`. Aucune vue ne classe, déplace ou supprime automatiquement une note.

## Tri quotidien

- **Toute note de contenu, y compris GTD** : au moins un `topic` explicite. Un parent, des relations ou un lien GTD ne dispensent pas du Topic. Les hubs, notes techniques et journaux sont exclus de cette obligation.
- **Note ordinaire, Log, Meeting, Pensées ou fleeting** : `parent` direct et `relations` sont libres ; aucun formalisme GTD ni règle de multirattachement GTD ne s’applique. Conserver les anciens liens GTD sans migration destructive.
- **Objet GTD** : compléter aussi les propriétés et le rattachement attendus de son type. Un auto-lien ou un `parent` vers soi n’est pas un ascendant réel.
- **Topic** : sujet transversal hors GTD, type `Topic` et propriété `topic`. Son domaine est facultatif ; un `parent` direct et un éventuel `gtd_domaine` existant sont préservés. L’auto-topic n’est pas un rattachement à un domaine.
- **Action** : tâche `#Todo` avec le lien utile ; les checklists locales restent dans leur note. L’archivage relève d’une décision, pas d’une disparition automatique de l’Inbox.

## À trier

Notes de contenu sans Topic et objets GTD dont le rattachement attendu manque. Ne pas inventer de Topic : la note reste à trier tant que son sujet pertinent n’a pas été identifié. Un Topic sans domaine n’est pas un objet GTD incomplet.

![[GTD.Inbox.base#À trier]]

## Rattachements GTD attendus

Le formalisme est limité aux huit types suivants :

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

Ce classement transverse est obligatoire pour le contenu, pas seulement pour les notes liées au GTD. Le nom historique de la vue suivante ne limite pas la règle aux objets GTD. Un `parent` ou des `relations` ne suffit pas à sortir du tri thématique.

![[GTD.Inbox.base#Informations sans Topic]]

![[GTD.Inbox.base#GTD sans Topic]]

## Périmètre et limites

- Les règles visent les notes de contenu, y compris les captures fleeting et les fiches GTD. Hubs (`hub`, ancienne casse `Hub`), notes techniques et journaux sont exclus du tri Topic ; modèles, miroirs, corbeille et archives restent hors tri actif.
- Les filtres de [[GTD.Inbox.base]] définissent la portée effectivement sélectionnée. La lecture de cette documentation ne prouve ni l’exécution native des vues ni la synchronisation des clients.
- Les fiches GTD non archivées restent à compléter indépendamment de leur statut. Cette règle de tri ne change pas les alertes d’attente ou de pause de [[GTD - Contrôles]].
- Distinguer propriété renseignée, cible résolue et cible correctement typée. Les liens du corps ou entrants ne fabriquent pas un Topic explicite et ne choisissent pas un rattachement à la place de Christian.
- Préserver les parents réels et les anciens liens ; aucune migration de masse n’est déduite de cette règle de tri.

## À trier candidate

Vue expérimentale indépendante : absence simultanée de `gtd_projet`, `gtd_objectif`, `gtd_domaine`, `gtd_vision`, `gtd_raison_detre`, `gtd_routine` et `topic`. `parent` et `relations` ne jouent aucun rôle dans ce critère ; les exclusions communes restent appliquées.

Un de ces champs rempli peut faire sortir de la candidate sans satisfaire le tri normal. Ce n’est ni un contrôle de conformité ni une règle de multirattachement GTD sur les notes ordinaires.

![[GTD.Inbox.base#À trier candidate]]

## Topics transversaux

Le fichier [[GTD.Topics.base]] conserve son chemin historique, mais la collection `Topic` est hors GTD. L’absence de domaine y reste une exploration facultative, pas une anomalie à corriger pour sortir de l’Inbox.

Définitions : [[r_templates/properties/type/Topic|Topic]] · [[r_templates/resources/bases_properties/Commun/topic|topic]]. Retour : [[GTD - Pilotage]] · [[GTD - Contrôles]].

Décision actuelle de Christian, 29 novembre 2026 : https://discord.com/channels/1570093649499525302/1575236812933169245/1576601081838829621

Les consignes antérieures du 29 novembre sur les Topics GTD, leur domaine obligatoire et le caractère facultatif du classement Topic sont remplacées par cette décision.
