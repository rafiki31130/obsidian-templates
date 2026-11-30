
`button-quicktask`

# Inbox : trier les notes
[[GTD - Pilotage]] · [[GTD - Sprint]] · [[GTD - Portefeuille]] · [[GTD - Contrôles]]


L’Inbox est une vue de tri, pas un dossier de capture. Les tâches rapides restent dans le journal ; les captures restent dans `pages/` ou `fleeting/`. Aucune vue ne classe, déplace ou supprime automatiquement une note.

## Tri quotidien

- **Sous `pages/`, hors archives, hubs et notes techniques** : minimum `topic` **OU** `parent` renseigné. Une note qui a un parent n’a pas besoin d’un Topic additionnel. **`relations` seul ne suffit pas.**
- **Hors `pages/`**, notamment `fleeting/`, `bases/`, `briefings/` et `journals/` : cette obligation de rattachement minimum ne s’applique pas.
- **Note ordinaire, Log, Meeting, Pensées ou fleeting** : aucun formalisme GTD ni règle de multirattachement GTD ne s’applique. Préserver les anciens liens, les parents et les relations sans migration destructive ni rattachement inventé.
- **Objet GTD** : compléter indépendamment les propriétés et l’ascendant attendus de son type. L’auto-parent satisfait la présence générique mais n’est jamais une preuve d’ascendant GTD.
- **Topics** : le type `Topic` reste transversal et hors GTD ; son domaine est facultatif. Chaque `GTD-Domaine` joue aussi systématiquement le rôle Topic, avec son propre lien dans `topic`, sans double typage.
- **Action** : tâche `#Todo` avec le lien utile ; les checklists locales restent dans leur note. L’archivage relève d’une décision, pas d’une disparition automatique de l’Inbox.

## À trier

Cette vue réunit deux critères indépendants :

1. Sous `pages/`, hors archives, hubs et notes techniques, `topic` **et** `parent` sont tous deux absents. Des `relations` seules ne suffisent pas. Un parent déjà renseigné dispense d’ajouter un Topic.
2. Un objet GTD n’a pas le rattachement structurel attendu pour son type, y compris lorsqu’il se trouve dans `bases/`. La présence de `parent`, de `topic` ou d’un auto-lien ne compense pas ce manque structurel.

Ne pas inventer de Topic ni de parent pour faire sortir une note du tri. Hors `pages/`, l’absence du rattachement minimum générique n’est pas une anomalie.

![[GTD.Inbox.base#À trier]]

## Rattachements GTD attendus

Le formalisme est limité aux huit types GTD et reste indépendant du minimum `topic` OU `parent` :

- **Raison d’être** : racine, sans rattachement supérieur obligatoire.
- **Vision** : `gtd_raison_detre`.
- **Domaine** : au moins `gtd_vision` **ou** `gtd_raison_detre` ; les deux sont possibles.
- **Objectif** : au moins `gtd_vision` ou `gtd_domaine`.
- **Projet et monolithe** : au moins `gtd_objectif` ou `gtd_domaine`.
- **Étape** : `gtd_projet`, vers un projet GTD, pas un monolithe.
- **Routine** : `gtd_domaine` ; son projet d’installation ne suffit pas.

L’auto-parent GTD remplit la présence générique mais ne valide jamais un ascendant structurel. Un auto-topic de domaine ne remplace pas non plus la vision ou la raison d’être attendue.

![[GTD.Inbox.base#GTD à rattacher]]

## Notes de contenu à rattacher

Sous `pages/`, hors archives, hubs et notes techniques, les vues de tri générique doivent retenir l’absence simultanée de `topic` et de `parent`, sans imposer de Topic additionnel aux notes déjà pourvues d’un parent. `relations` seul ne satisfait pas ce minimum.

Les noms historiques des vues ci-dessous ne rétablissent pas une obligation de Topic. Hors `pages/`, cette obligation générique n’existe pas. Les contrôles structurels GTD restent indépendants, notamment sur les objets de `bases/`.

![[GTD.Inbox.base#Informations sans Topic]]

![[GTD.Inbox.base#GTD sans Topic]]

## Périmètre et limites

- **Tri générique** : seulement sous `pages/`, hors archives, hubs (`hub`, ancienne casse `Hub`) et notes techniques ; critère `topic` OU `parent`, pas `relations` seul.
- **Structure GTD** : périmètre indépendant ; les objets GTD de `bases/` restent contrôlés pour leur ascendant et leurs propriétés attendues. Modèles, miroirs, corbeille et archives restent hors tri actif.
- Les filtres de [[GTD.Inbox.base]] définissent la portée effectivement sélectionnée. Cette documentation ne prouve ni l’exécution native des vues ni la synchronisation des clients.
- Les fiches GTD non archivées restent à compléter indépendamment de leur statut. Le tri ne change pas les alertes d’attente ou de pause de [[GTD - Contrôles]].
- Distinguer propriété renseignée, cible résolue et cible correctement typée. Les liens du corps ou entrants ne fabriquent pas un rattachement explicite.
- Préserver les parents réels, les auto-liens et les anciens liens GTD ; aucune migration de masse n’est déduite de ce tri.

## Topics transversaux

Le fichier [[GTD.Topics.base]] conserve son chemin historique. Le type `Topic` reste hors GTD et son domaine est facultatif. Les fiches `GTD-Domaine` sont aussi des Topics légitimes et portent systématiquement leur propre lien dans `topic`, sans type supplémentaire. Décision : https://discord.com/channels/1570093649499525302/1575236812933169245/1576614789067571321

Définitions : [[r_templates/properties/type/Topic|Topic]] · [[r_templates/resources/bases_properties/Commun/topic|topic]]. Retour : [[GTD - Pilotage]] · [[GTD - Contrôles]].

Dernière décision de Christian, 29 novembre 2026 : https://discord.com/channels/1570093649499525302/1575236812933169245/1576615690066989251

Cette décision remplace l’obligation de Topic, même limitée à `pages/`, par `topic` OU `parent`. Elle ne change ni les ascendants GTD attendus ni l’auto-topic systématique des domaines.

## Tâches du journal à trier

Cette section est indépendante du tri documentaire ci-dessus, dont la sélection reste inchangée. Une tâche ouverte `#Todo` dans `journals/` sans lien interne explicite sur sa ligne est à trier ici seulement, pas en contrôle pour cette absence. Un lien interne, même introuvable, la retire de ce critère Inbox ; une cible introuvable relève des contrôles factuels. Une URL web ou un exemple en code ne vaut pas rattachement interne.

Hors journal, la page hôte suffit : aucun lien supplémentaire n’est requis sur la ligne et aucun test `topic` OU `parent` n’est appliqué à la tâche. Plusieurs liens sont permis ; aucun projet n’est exigé. Ne pas inventer un rattachement pour vider cette liste.

```dataviewjs
await dv.view("r_templates/scripts/task-contexts", { mode: "inbox" });
```

La liste réutilise les occurrences sources Dataview, sans copie ni déplacement. Les cases standard restent interactives ; les symboles Tasks personnalisés non qualifiés figurent séparément avec leur symbole et un lien source, sans état inventé. La complétion native Tasks, notamment récurrente, et le rendu mobile restent à valider dans Obsidian. Pour une récurrence, utiliser son édition/sa complétion Tasks à la source ; aucune occurrence suivante n’est fabriquée par cette vue.

Les sources retenues par les vues de tâches sont `pages/`, `journals/`, `fleeting/`, `bases/` et `briefings/`, hors `pages/4. Archives/`, tag `#archived` et types `hub`/`Hub`. Les modèles, ressources techniques, miroirs `r_*`, pièces jointes et corbeille sont exclus. Ici, seul `journals/` fournit la sélection. Ces exclusions ne dépendent pas des statuts GTD.

Mode d’emploi, statuts non qualifiés et support sur demande : [[related-tasks]]. Contrôles en lecture seule : [[GTD - Contrôles#Tâches Tasks]].
