# Configuration Obsidian pour reprise de r_templates

Référence portable revue sur les sources `r_templates/`, `CONVENTIONS.md` et la configuration Templater `data.json` fournie par l’utilisateur, le 6 décembre 2026. Les réglages Templater ci-dessous sont constatés dans ce document fourni en lecture seule ; aucune configuration de l’application n’a été modifiée. Les autres plugins et les touches réellement affectées ne sont pas attestés par ce fichier. Tous les chemins ci-dessous sont relatifs au vault. Aucun compte, secret, dossier personnel, thème ou service de synchronisation n’est un prérequis.

## Installer le socle

Copier `r_templates/` en conservant ses sous-dossiers. Lire [[CONVENTIONS]] avant de créer des données. Créer les dossiers de données utiles dans le vault cible : `pages/`, `journals/`, `fleeting/`, `attachments/`, puis les collections `bases/` retenues. Les fichiers `.base` restent sous `r_templates/resources/bases/`.

| Composant                                                              | Pourquoi il est nécessaire                                                                                    | Réglage ou limite                                                                                                                                                                                                                                                                     |
| ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Obsidian, propriétés, liens et Bases                                   | Frontmatter, wikiliens et intégrations `.base` des modèles                                                    | Activer Bases pour les tableaux. Les sources GTD utilisent aussi `type: kanban` ; vérifier que le moteur ou l’extension installé fournit cette vue. Son fournisseur exact n’est pas établi par ces fichiers. Les vues tableau restent disponibles si le kanban manque.                |
| Plugin de base Modèles (Templates)                                     | `Inline-ChoosePageType`, `Script_ApplyType` et les générateurs y cherchent les `type_*`                       | Dossier : `r_templates/templates`. Ne pas confondre avec le dossier Templater.                                                                                                                                                                                                        |
| Templater                                                              | Lanceurs, invites, sélecteurs, inclusions, hooks et curseur                                                   | Configuration fournie : `templates_folder` = `r_templates/templater`, mode de création `folder`, saut au curseur activé, `command_timeout` = `5`, aucun dossier de scripts utilisateur. Les 11 règles de dossier et les 6 commandes d’insertion sont détaillées ci-dessous. |
| Dataview                                                               | Blocs `dataviewjs`, `dv.view`, tâches liées et contrôles GTD                                                  | Activer les requêtes JavaScript après examen des scripts. Garder `r_templates/scripts/` à cet emplacement. Ce sont des vues Dataview, pas des scripts utilisateur Templater.                                                                                                          |
| Tasks                                                                  | Blocs `tasks`, édition et récurrence des lignes `#Todo`                                                       | Filtre global de tâche : `#Todo`. Vérifier les symboles ci-dessous et les récurrences dans l’interface.                                                                                                                                                                               |
| Buttons                                                                | Boutons inline `button-applytype`, `button-archive`, `button-addjournal`, `button-addlog`, `button-quicktask` | Garder [[Boutons]]. Ses actions invoquent Templater ou les modèles `Props-*` ; les commandes correspondantes doivent être enregistrées.                                                                                                                                               |
| Notes quotidiennes (Daily notes), ou un seul autre gestionnaire choisi | Création de `journals/YYYY-MM-DD.md`                                                                          | Dossier : `journals`, format `YYYY-MM-DD`, modèle `r_templates/templates/Page-Journal.md`. Adapter ses liens propres au vault avant emploi ; aucun de ses sujets d’exemple n’est requis. Les journaux n’ont pas de frontmatter.                                                       |

## Réglages des dossiers et des propriétés

### Réglages Templater constatés

Reproduire les valeurs suivantes dans les réglages Templater du vault cible. Le délai conserve la valeur fournie ; aucun chemin de shell propre au poste n’est nécessaire.

```json
{
  "templates_folder": "r_templates/templater",
  "trigger_on_file_creation_mode": "folder",
  "auto_jump_to_cursor": true,
  "command_timeout": 5,
  "user_scripts_folder": ""
}
```

`user_scripts_folder` vide signifie qu’aucun dossier de scripts utilisateur n’est configuré. Les vues sous `r_templates/scripts/` restent des vues Dataview, pas un dossier de scripts utilisateur Templater. L’extrait omet notamment `shell_path`, vide et sans intérêt pour cette reprise.

### Modèles de dossiers configurés

| Dossier du vault d’origine | Modèle | Présent dans ce modèle |
|---|---|---|
| `pages` | `r_templates/templater/Page-DynHierarchy.md` | présent |
| `bases/GTD.RaisonsDetre` | `r_templates/templates/type_GTD-RaisonDetre.md` | présent |
| `bases/GTD.Visions` | `r_templates/templates/type_GTD-Vision.md` | présent |
| `bases/GTD.Objectifs` | `r_templates/templates/type_GTD-Objectif.md` | présent |
| `bases/GTD.Domaines` | `r_templates/templates/type_GTD-Domaine.md` | présent |
| `bases/GTD.Projets` | `r_templates/templates/type_GTD-Projet.md` | présent |
| `bases/GTD.Etapes` | `r_templates/templates/type_GTD-Etape.md` | présent |
| `bases/GTD.ProjetsMonolithes` | `r_templates/templates/type_GTD-ProjetMonolithe.md` | présent |

Les 8 modèles sont présents. Les règles de comptes du vault d’origine ne font pas partie de ce modèle. Les dossiers `bases/GTD.*` sont ceux du vault d’origine ; un autre vault adapte ces chemins et les règles à ses collections, sans en faire des prérequis universels. La configuration fournie ne contient ni règle `journals`, ni règle `bases/GTD.Routines` ; ne pas en inventer au titre de cette reprise.

### Autres réglages du vault

- Dans les réglages Fichiers et liens, choisir le dossier destiné aux nouvelles notes, par exemple `pages`. Le lanceur enfant ne force pas un dossier de projet : il laisse `tp.file.create_new` utiliser la destination configurée dans Templater. Tester cette destination dans le vault cible.
- Les règles Templater de création sont celles du tableau ci-dessus, avec `pages` → `Page-DynHierarchy.md` et les sept règles de collections GTD. Les réglages du journal via le gestionnaire de notes quotidiennes restent séparés. Ne pas faire appliquer deux fois la disposition à une même note.
- Les modèles de type sont sous `r_templates/templates/type_*.md`. Le choix d’un type ne déduit pas le parent GTD de lui-même : le rattachement au parent GTD est posé selon la table du mode d’emploi (type enfant et type source GTD), et les autres champs métier requis restent à renseigner après création. Garder `parent` en **Texte scalaire**, jamais en Liste.
- Configurer les propriétés multivaluées de liens (`topic`, `relations`, liens `gtd_*`, `gtd_predecesseurs`) en Liste selon les fiches du schéma ; `type` et les statuts en Texte ; `gtd_echeance` en Date. Pour les autres propriétés, consulter [[r_templates/resources/bases_properties/bases_properties|Schémas de propriétés]], sans importer de valeurs privées.
- Dans Fichiers et liens, activer la mise à jour automatique des liens internes pour les futurs renommages faits dans l’application. Un déplacement manuel de `r_templates/` exige une revue de tous les chemins codés dans les modèles et vues.

## Commandes Templater à enregistrer

La configuration fournie active exactement les six modèles ci-dessous : `insert_enabled: true` et `create_enabled: false` pour chacun. Les reprendre dans **Template hotkeys** pour un autre vault, puis choisir les touches dans les raccourcis Obsidian. Ce sont des commandes d’**insertion**, pas « Create new note from template ». Les six fichiers sont présents dans ce modèle.

| Modèle configuré | Mode enregistré | Présent dans ce modèle |
|---|---|---|
| `r_templates/templater/Inline-Todo.md` | insertion uniquement | présent |
| `r_templates/templater/Bloc-TimeLog.md` | insertion uniquement | présent |
| `r_templates/templater/Bloc-NewTask.md` | insertion uniquement | présent |
| `r_templates/templater/Script_ApplyType.md` | insertion uniquement | présent |
| `r_templates/templater/Inline-Now().md` | insertion uniquement | présent |
| `r_templates/templater/Script-CreateChildPage.md` | insertion uniquement | présent |

`Inline-ChoosePageType` est un helper partagé avec `Page-DynHierarchy` : ne pas le lancer seul. `Inline-Now()` et `Inline-Todo` font partie des six commandes configurées. `Inline-FileLink` et `Inline-FleetingNote` existent mais ne sont pas enregistrés dans le fichier fourni : ne les ajouter à Template hotkeys que si ce besoin existe. `Page-FleetingNote` est le modèle consommé par la capture. Les commandes `Script_CreateTopicPages`, `Script_GenerateTypeTemplates`, `Script_RenameProperty` et `Script_RenameTag` sont des outils de maintenance pouvant toucher de nombreuses notes : ne pas les exécuter comme étapes d’installation et ne pas leur donner une touche facile à déclencher par erreur.

### Page enfant : contrat actuel
- Depuis la note parente en édition, insérer `Script-CreateChildPage`.
- **Sans sélection** : demander le titre, puis le type. **Échap au titre ou au choix du type annule toute l’opération**, avec ou sans sélection : aucune note ni lien n’est créé et la sélection d’origine est restaurée telle quelle. L’annulation intégrale est conservée ; le préfixage GTD décrit ci-dessous s’applique après validation du type.
- **Avec une sélection unique** : le texte entier devient le titre sans seconde invite. Les sauts de ligne et les caractères interdits de nom de note (`\\ / : * ? " < > | # ^ [ ]`, contrôles) deviennent des espaces, les espaces sont réduits et les points finaux retirés. Une sélection ne donnant plus de nom, un nom réservé, des marqueurs Templater ou plusieurs sélections n’aboutissent pas à une création.
- Choisir le type par le même sélecteur. Le lanceur part du basename réellement choisi : `type_GTD-RaisonDetre`, `type_GTD-Vision`, `type_GTD-Domaine`, `type_GTD-Objectif`, `type_GTD-Projet`, `type_GTD-ProjetMonolithe` ou `type_GTD-Etape`.
- **Préfixe GTD du nom final, avec ou sans sélection :** ajouter respectivement `RE-`, `V-`, `D-`, `O-`, `P-`, `P-` ou `E-` après le choix du type, sauf si le titre commence déjà par `^[A-Z]+-`. Tout préfixe majuscule existant est conservé sans le forcer selon le type : `P-X` choisi en Étape reste `P-X`. La règle est sensible à la casse : `p-x` choisi en Projet devient `P-p-x`. Exemple : `Ma page` en Projet devient `P-Ma page`. Les routines, Topics et autres types n’obtiennent pas de préfixe GTD ; Log, Meeting et Decision gardent leur préfixe horodaté `YYYY-MM-DD HHhmm - `, s’il manque. Cette règle concerne ce lanceur, pas le renommage des fiches existantes ni les règles d’écriture par agent.
- Le contrôle de doublon et le lien remplaçant la sélection utilisent le **nom final**, après préfixage ou horodatage. Le contrôle n’est pas étendu aux autres cas : les homonymes inter-dossiers et les limites ci-dessous restent acceptés.
- **Homonymes inter-dossiers acceptés, sans changement du code de contrôle :** sans sélection, un même nom dans un autre dossier n’empêche pas la création. Avec sélection, le contrôle actuel refuse un basename identique préexistant, même dans un autre dossier ou avec une autre casse ; modifier la sélection et relancer. Ce contrôle précède la lecture de la disposition : un homonyme apparu pendant cette attente peut encore passer. Il n’y a donc pas de garantie d’unicité globale des noms ; ces doublons inter-dossiers sont acceptés par l’utilisateur.
- La note est créée sous son nom final, avec la disposition `Page-DynHierarchy` et `parent: "[[Nom de la note parente.md]]"`. Le remplacement prévu de la sélection par le lien généré par Obsidian intervient après création et fin de l’insertion Templater, si le contenu de la source est resté inchangé. L’enfant s’ouvre ensuite en édition et le curseur Templater est repositionné.
- **Limite connue, non corrigée :** déplacer ou changer la sélection pendant l’attente de création peut faire effacer un autre passage par l’insertion vide de Templater, avant que le hook constate le changement de contenu. Exemple simulé : dans `Avant Enfant Après`, sélectionner `Avant` pendant la création de l’enfant peut donner ` Enfant Après`. La garde sur le contenu ne protège donc pas toutes les modifications de sélection. Ne pas déplacer la sélection ni interagir avec la source avant la fin de la commande. Cette limite est conservée selon l’arbitrage d’usage ; son timing natif reste à qualifier dans Obsidian.
- La reprise utile de l’ancien convertisseur est la protection/restauration de la sélection initiale, le contrôle de doublons décrit ci-dessus et le remplacement différé par un lien, sous la réserve de la limite connue. La déduction automatique Projet/Étape du type, la création d’un dossier de projet et la copie du texte dans des sections Origine/Texte source ne sont plus appliqués. Seule reprise métier : si le type choisi et le type de la note de départ sont GTD et forment un couple prévu (ex. Étape créée depuis un Projet), la propriété GTD correspondante de l’enfant (`gtd_projet`…) reçoit le lien vers la note de départ, détail dans la section « Modèles et rattachements » du mode d’emploi. La sélection sert au **titre**, pas au corps. Pour conserver une case, des tags ou des dates Tasks, ne sélectionner que le libellé, pas la ligne entière.

Mode d’emploi : [[GTD - Créer depuis la sélection]]. Pour une page enfant, utiliser uniquement ce lanceur ; la création ordinaire `Ctrl+N` reste distincte.


## Raccourcis à recréer dans l’interface

Aucune touche n’est imposée dans un autre vault. Le tableau est un jeu de départ issu de l’ancien mémo, à vérifier contre les conflits et le système d’exploitation, pas un relevé des attributions actives.

**Anciennes commandes et touches :** aucune entrée `Bloc-ChildPager` ou `Bloc-CreateChildPage` ne figure plus dans la configuration Templater fournie. Ne pas les recréer. Les touches elles-mêmes relèvent de `hotkeys.json`, qui n’a pas été fourni ni lu : vérifier dans l’interface les éventuelles attributions résiduelles et retirer notamment l’ancien raccourci de `Bloc-ChildPager` sur `Alt+S`, s’il subsiste. Conserver ou réaffecter la recherche Navigator selon les conflits constatés. Une suppression de fichier par un outil externe ne prouve pas l’absence d’un raccourci résiduel.

| Touche proposée | Commande actuelle |
|---|---|
| `Ctrl+U` | Templater : insertion de `Script-CreateChildPage`. Transférer les touches utiles des anciens lanceurs supprimés vers cette seule commande et retirer les entrées périmées. |
| `Alt+D` | Plugin de base Modèles : insérer un modèle. |
| `Alt+K` | Option hors configuration fournie : enregistrer `Inline-FileLink` en insertion avant d’y affecter une touche, si souhaité. |
| `Alt+H` | Templater : insertion de `Bloc-TimeLog`, si souhaité. |
| `Ctrl+O` | Sélecteur rapide natif ; une extension n’est pas requise. |
| `Ctrl+K` | Insérer un lien interne, si l’on remplace volontairement l’action native de cette touche. |
| `Ctrl+L`, `Ctrl+M`, `Ctrl+.` | Case à cocher, liste numérotée, bascule de liste. |
| `Ctrl+Haut/Bas` | Déplacer une ligne vers le haut/bas. |
| `Ctrl+Q`, `Alt+Z`, `Alt+P` | Afficher dans l’explorateur système, épingler, ouvrir les réglages ; disponibilité selon plateforme. |

### Options d’ergonomie, non nécessaires au fonctionnement des modèles

| Extension ou fonction historique | Repères à conserver seulement si utilisée |
|---|---|
| Notebook Navigator | `Alt+J` ouvrir, `Alt+M` déplacer, `Alt+S` rechercher. Aucun export de ses réglages n’est fourni : reconstruire seulement les options utiles. |
| Outliner | `Ctrl+Maj+Haut/Bas` déplacer un item, `Ctrl+Maj+Gauche/Droite` indenter ; `Alt+Maj+Haut/Bas` plier/déplier. |
| Édition de tableaux | `Ctrl+Maj+C` copier un tableau ; `Alt+flèches` déplacer ligne/colonne. Identifier l’extension réellement installée avant d’affecter ces commandes. |
| Various Complements | Suggestion historique : `Tab` choisir, 3 caractères, recherche contenant le texte, délai 150 ms, complément du fichier courant désactivé ; `Ctrl+,` afficher les suggestions. Aucun besoin de cette extension dans les scripts de création. |
| Tasks | Choisir **une** touche d’édition, ancien mémo `Ctrl+'` ou `Alt+'`. |
| Date Inserter, Jump to link, Callouts, Checklist | Anciens repères `Ctrl+T`, `Ctrl+\`` / `Ctrl+\\`, insertion de callout, regroupement des tags `#list/`. Facul­tatif ; aucune présence active attestée par les modèles. |
| Canvas, File recovery | Molette en zoom si souhaité ; rétention historique de récupération de fichiers : 365 jours, à décider selon le poste. Ce ne sont pas des dépendances des scripts. |

**Conflits de l’ancien mémo à résoudre, pas à recopier** : `Alt+C` désignait à la fois un callout et le journal ; `Alt+S` désignait à la fois la recherche Navigator et un ancien modèle de lien enfant désormais retiré. Supprimer l’ancienne attribution du lien enfant avant de retenir celle de Navigator. L’ancienne action « Simple line » sur `Ctrl+Maj+Entrée` ne correspond à aucun modèle actuel inventorié : ne pas la recréer sans identifier sa commande. Certaines touches étaient prises à Zoom, au graphe ou à l’autocomplétion ; contrôler les avertissements de conflits avant de les réaffecter.

## Tasks et règles d’usage

- Une action suivie porte `#Todo`. `#Next` et `#BigThree` sont des priorités facultatives, pas des filtres globaux à cumuler. Une checklist locale n’a pas `#Todo`.
- Reproduire les symboles décidés, pas seulement leur aspect visuel : ouverts ` `, `/`, `>`, `!`, `?`, `*` ; exclus `x`, `X`, `-` ; notes `I`, `"`. Les autres symboles restent non qualifiés. Vérifier que les statuts ouverts ne sont pas déclarés terminés par Tasks.
- Les dates et récurrences restent en fin de ligne. Pour `/` et `>`, modifier le statut à la source ou dans le dialogue Tasks : un clic sur une case Dataview peut terminer la tâche.
- Le filtre `not done` appartient aux requêtes qui le demandent ; il ne remplace pas le filtre global `#Todo`. Les vues de tâches directes ne remontent pas automatiquement les descendants.

## Démarche pour un agent tiers

1. Inventorier les fichiers réellement présents et lire `CONVENTIONS.md`, `Boutons.md`, le sélecteur, la disposition et les modèles de type. Distinguer une source actuelle d’une ancienne mention.
2. Sauvegarder chaque cible avant modification ; travailler sur un vault de test ou des notes fictives autorisées. Ne pas importer une configuration complète, une base de synchronisation, des identifiants ou des données personnelles.
3. Préparer les réglages de l’interface ci-dessus et laisser leur application à l’utilisateur si le canal ne permet pas de les lire/modifier. Vérifier après toute écriture les octets publiés. Ne pas supposer qu’une écriture externe (API, fichier) exécute Templater.
4. Avec Node disponible, depuis le dossier `r_templates`, lancer `node --test tests/child-page.test.cjs`. Les doubles de `tp` vérifient la logique du lanceur et le cycle d’insertion simulé, pas le moteur Templater ni l’interface.
5. Faire la recette native ci-dessous. Ne pas confondre tests locaux, publication relue et validation d’usage. Vérifier la visibilité des changements sur les autres appareils avec le mécanisme de synchronisation choisi dans le vault cible, sans en imposer un.

## Recette native à exécuter dans Obsidian
Dans une note de test en édition, avec des noms fictifs non utilisés, sans déplacer la sélection pendant l’attente de création :

- [ ] Sans sélection : lancer la commande, saisir un nom, choisir Scratch. Vérifier le nom, le `parent` scalaire, l’absence d’insertion source, l’ouverture de l’enfant et le curseur.
- [ ] Avec `Nom enfant essai` sélectionné : pas d’invite de titre, choix du type, source remplacée une seule fois par un lien qui ouvre le bon fichier.
- [ ] Sélectionner deux lignes `Alpha` puis `Bêta / ? #` : obtenir `Alpha Bêta`, sans sous-dossier ni perte de texte hors sélection.
- [ ] Avec une sélection, reprendre un nom déjà présent : aucune note créée par ce contrôle préalable, source conservée. Sans sélection, un homonyme situé dans un autre dossier est accepté ; ne pas en conclure à une unicité globale des noms.
- [ ] Annuler l’invite de titre : aucune note créée, source inchangée.
- [ ] Fermer le choix du type par Échap, une fois avec sélection puis une fois sans sélection : aucune note ni lien créé, source inchangée et sélection d’origine restaurée telle quelle lorsqu’il y en avait une.
- [ ] Avec puis sans sélection, créer `Ma page` en Projet : obtenir `P-Ma page` et un lien vers ce nom final lorsqu’il y a sélection. En Étape, `P-X` reste `P-X` ; en Projet, `p-x` devient `P-p-x`. Vérifier le refus d’un doublon sur le nom final sélectionné.
- [ ] Pour Log/Meeting/Decision, choisir réellement le type : préfixe horodaté unique, y compris si le titre le porte déjà.
- [ ] Contrôler le dossier de création configuré, le rendu des boutons, les vues Dataview/Bases et les symboles Tasks. Vérifier les raccourcis sur chaque poste concerné.
- [ ] Supprimer uniquement les notes fictives après recette et consigner le verdict. Le rendu natif et la synchronisation entre appareils ne sont pas vérifiés par la simulation Node. La perte possible de texte après changement de sélection pendant la création reste une limite connue, pas un contrôle déclaré réussi.
