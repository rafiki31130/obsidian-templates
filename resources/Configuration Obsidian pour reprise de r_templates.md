# Configuration Obsidian pour reprise de r_templates

Référence portable revue sur les sources `r_templates/` et `CONVENTIONS.md` le 5 décembre 2026. Ce document décrit les dépendances des fichiers, pas la liste des plugins actuellement activés : les réglages de l’application n’ont pas été lus ni modifiés. Tous les chemins ci-dessous sont relatifs au vault. Aucun compte, secret, dossier personnel, thème ou service de synchronisation n’est un prérequis.

## Installer le socle

Copier `r_templates/` en conservant ses sous-dossiers. Lire [[CONVENTIONS]] avant de créer des données. Créer les dossiers de données utiles dans le vault cible : `pages/`, `journals/`, `fleeting/`, `attachments/`, puis les collections `bases/` retenues. Les fichiers `.base` restent sous `r_templates/resources/bases/`.

| Composant | Pourquoi il est nécessaire | Réglage ou limite |
|---|---|---|
| Obsidian, propriétés, liens et Bases | Frontmatter, wikiliens et intégrations `.base` des modèles | Activer Bases pour les tableaux. Les sources GTD utilisent aussi `type: kanban` ; vérifier que le moteur ou l’extension installé fournit cette vue. Son fournisseur exact n’est pas établi par ces fichiers. Les vues tableau restent disponibles si le kanban manque. |
| Plugin de base Modèles (Templates) | `Inline-ChoosePageType`, `Script_ApplyType` et les générateurs y cherchent les `type_*` | Dossier : `r_templates/templates`. Ne pas confondre avec le dossier Templater. |
| Templater | Lanceurs, invites, sélecteurs, inclusions, hooks et curseur | Dossier des modèles : `r_templates/templater`. Activer le déclenchement à la création et les modèles de dossier pour la création ordinaire. Enregistrer les commandes d’insertion précisées ci-dessous. Aucun dossier de scripts utilisateur JavaScript n’est requis pour ce lanceur. |
| Dataview | Blocs `dataviewjs`, `dv.view`, tâches liées et contrôles GTD | Activer les requêtes JavaScript après examen des scripts. Garder `r_templates/scripts/` à cet emplacement. Ce sont des vues Dataview, pas des scripts utilisateur Templater. |
| Tasks | Blocs `tasks`, édition et récurrence des lignes `#Todo` | Filtre global de tâche : `#Todo`. Vérifier les symboles ci-dessous et les récurrences dans l’interface. |
| Buttons | Boutons inline `button-applytype`, `button-archive`, `button-addjournal`, `button-addlog`, `button-quicktask` | Garder [[Boutons]]. Ses actions invoquent Templater ou les modèles `Props-*` ; les commandes correspondantes doivent être enregistrées. |
| Notes quotidiennes (Daily notes), ou un seul autre gestionnaire choisi | Création de `journals/YYYY-MM-DD.md` | Dossier : `journals`, format `YYYY-MM-DD`, modèle `r_templates/templates/Page-Journal.md`. Adapter ses liens propres au vault avant emploi ; aucun de ses sujets d’exemple n’est requis. Les journaux n’ont pas de frontmatter. |

## Réglages des dossiers et des propriétés

- Dans les réglages Fichiers et liens, choisir le dossier destiné aux nouvelles notes, par exemple `pages`. Le lanceur enfant ne force pas un dossier de projet : il laisse `tp.file.create_new` utiliser la destination configurée dans Templater. Tester cette destination dans le vault cible.
- Règle Templater de création ordinaire sous `pages/` : `r_templates/templater/Page-DynHierarchy.md`. Conserver les règles de collections plus spécifiques et la règle du journal ; ne pas faire appliquer deux fois la disposition à une même note.
- Les modèles de type sont sous `r_templates/templates/type_*.md`. Le choix d’un type ne déduit pas de rattachement GTD : renseigner les champs métier requis après création. Garder `parent` en **Texte scalaire**, jamais en Liste.
- Configurer les propriétés multivaluées de liens (`topic`, `relations`, liens `gtd_*`, `gtd_predecesseurs`) en Liste selon les fiches du schéma ; `type` et les statuts en Texte ; `gtd_echeance` en Date. Pour les autres propriétés, consulter [[r_templates/resources/bases_properties/bases_properties|Schémas de propriétés]], sans importer de valeurs privées.
- Si les collections de comptes sont utilisées, lire les lanceurs `Page-Comptes_Budgets`, `Page-Comptes_Charges` et `Page-Comptes_Decomptes`, puis rattacher leurs dossiers cibles aux modèles correspondants. Ne pas les activer dans un autre vault par défaut.
- Dans Fichiers et liens, activer la mise à jour automatique des liens internes pour les futurs renommages faits dans l’application. Un déplacement manuel de `r_templates/` exige une revue de tous les chemins codés dans les modèles et vues.

## Commandes Templater à enregistrer

Dans les réglages Templater, ajouter les fichiers à **Template hotkeys**, puis affecter les touches dans les raccourcis Obsidian. Les commandes sont des commandes d’**insertion**, pas « Create new note from template ».

| Fichier sous `r_templates/templater/` | Usage |
|---|---|
| `Script-CreateChildPage.md` | Commande unique de page enfant, avec ou sans sélection. |
| `Script_ApplyType.md` | Bouton « Définir le type », sur la note courante. |
| `Bloc-TimeLog.md` | Bouton « Add log », insertion horodatée à l’emplacement choisi. |
| `Bloc-NewTask.md` | Bouton « Quick Task », insertion locale `- [ ] #Todo`. |
| `Inline-FileLink.md` | Lien vers un fichier choisi par l’utilisateur, si ce besoin existe. |
| `Inline-FleetingNote.md` | Crée une fleeting et insère son lien ; la page source devient son `parent`. |
| `Bloc-ChildPager.md` | Ancien lien `Parent @ Enfant`, facultatif et distinct de la création de page enfant. |

`Inline-ChoosePageType` est un helper partagé avec `Page-DynHierarchy` : ne pas le lancer seul. `Inline-Now()` et `Inline-Todo` sont des insertions facultatives ; `Page-FleetingNote` est le modèle consommé par la capture. Les lanceurs de comptes sont spécialisés. Les commandes `Script_CreateTopicPages`, `Script_GenerateTypeTemplates`, `Script_RenameProperty` et `Script_RenameTag` sont des outils de maintenance pouvant toucher de nombreuses notes : ne pas les exécuter comme étapes d’installation et ne pas leur donner une touche facile à déclencher par erreur.

### Page enfant : contrat actuel
- Depuis la note parente en édition, insérer `Script-CreateChildPage`.
- **Sans sélection** : demander le titre, puis le type. **Échap au titre ou au choix du type annule toute l’opération**, avec ou sans sélection : aucune note ni lien n’est créé et la sélection d’origine est restaurée telle quelle. C’est le seul écart voulu par rapport à l’ancien parcours sans sélection.
- **Avec une sélection unique** : le texte entier devient le titre sans seconde invite. Les sauts de ligne et les caractères interdits de nom de note (`\\ / : * ? " < > | # ^ [ ]`, contrôles) deviennent des espaces, les espaces sont réduits et les points finaux retirés. Une sélection ne donnant plus de nom, un nom réservé, des marqueurs Templater ou plusieurs sélections n’aboutissent pas à une création.
- Choisir le type par le même sélecteur. Log et Meeting reçoivent le préfixe `YYYY-MM-DD HHhmm - ` s’il manque.
- **Homonymes inter-dossiers acceptés, sans changement du code de contrôle :** sans sélection, un même nom dans un autre dossier n’empêche pas la création. Avec sélection, le contrôle actuel refuse un basename identique préexistant, même dans un autre dossier ou avec une autre casse ; modifier la sélection et relancer. Ce contrôle précède la lecture de la disposition : un homonyme apparu pendant cette attente peut encore passer. Il n’y a donc pas de garantie d’unicité globale des noms ; ces doublons inter-dossiers sont acceptés par l’utilisateur.
- La note est créée sous son nom final, avec la disposition `Page-DynHierarchy` et `parent: "[[Nom de la note parente.md]]"`. Le remplacement prévu de la sélection par le lien généré par Obsidian intervient après création et fin de l’insertion Templater, si le contenu de la source est resté inchangé. L’enfant s’ouvre ensuite en édition et le curseur Templater est repositionné.
- **Limite connue, non corrigée :** déplacer ou changer la sélection pendant l’attente de création peut faire effacer un autre passage par l’insertion vide de Templater, avant que le hook constate le changement de contenu. Exemple simulé : dans `Avant Enfant Après`, sélectionner `Avant` pendant la création de l’enfant peut donner ` Enfant Après`. La garde sur le contenu ne protège donc pas toutes les modifications de sélection. Ne pas déplacer la sélection ni interagir avec la source avant la fin de la commande. Cette limite est conservée selon l’arbitrage d’usage ; son timing natif reste à qualifier dans Obsidian.
- La reprise utile de l’ancien convertisseur est la protection/restauration de la sélection initiale, le contrôle de doublons décrit ci-dessus et le remplacement différé par un lien, sous la réserve de la limite connue. La déduction automatique Projet/Étape, l’héritage des champs GTD, la création d’un dossier de projet et la copie du texte dans des sections Origine/Texte source ne sont plus appliqués. La sélection sert au **titre**, pas au corps. Pour conserver une case, des tags ou des dates Tasks, ne sélectionner que le libellé, pas la ligne entière.

Mode d’emploi : [[GTD - Créer depuis la sélection]]. `Bloc-ChildPager` et la création ordinaire `Ctrl+N` restent distincts.


## Raccourcis à recréer dans l’interface

Aucune touche n’est imposée dans un autre vault. Le tableau est un jeu de départ issu de l’ancien mémo, à vérifier contre les conflits et le système d’exploitation, pas un relevé des attributions actives.

| Touche proposée | Commande actuelle |
|---|---|
| `Ctrl+U` | Templater : insertion de `Script-CreateChildPage`. Retirer l’ancienne entrée du lanceur renommé et celle du convertisseur de sélection retiré ; transférer leurs touches utiles à cette seule commande. |
| `Alt+D` | Plugin de base Modèles : insérer un modèle. |
| `Alt+K` | Templater : insertion de `Inline-FileLink`, si souhaité. |
| `Alt+H` | Templater : insertion de `Bloc-TimeLog`, si souhaité. |
| `Ctrl+O` | Sélecteur rapide natif ; une extension n’est pas requise. |
| `Ctrl+K` | Insérer un lien interne, si l’on remplace volontairement l’action native de cette touche. |
| `Ctrl+L`, `Ctrl+M`, `Ctrl+.` | Case à cocher, liste numérotée, bascule de liste. |
| `Ctrl+Haut/Bas` | Déplacer une ligne vers le haut/bas. |
| `Ctrl+Q`, `Alt+Z`, `Alt+P` | Afficher dans l’explorateur système, épingler, ouvrir les réglages ; disponibilité selon plateforme. |

### Options d’ergonomie, non nécessaires au fonctionnement des modèles

| Extension ou fonction historique | Repères à conserver seulement si utilisée |
|---|---|
| Notebook Navigator | `Alt+J` ouvrir, `Alt+M` déplacer, `Alt+S` rechercher. Le fichier `conf_NotebookNavigator` est un export ancien et propre à un vault : ne pas l’importer tel quel ; reconstruire seulement les options utiles. |
| Outliner | `Ctrl+Maj+Haut/Bas` déplacer un item, `Ctrl+Maj+Gauche/Droite` indenter ; `Alt+Maj+Haut/Bas` plier/déplier. |
| Édition de tableaux | `Ctrl+Maj+C` copier un tableau ; `Alt+flèches` déplacer ligne/colonne. Identifier l’extension réellement installée avant d’affecter ces commandes. |
| Various Complements | Suggestion historique : `Tab` choisir, 3 caractères, recherche contenant le texte, délai 150 ms, complément du fichier courant désactivé ; `Ctrl+,` afficher les suggestions. Aucun besoin de cette extension dans les scripts de création. |
| Tasks | Choisir **une** touche d’édition, ancien mémo `Ctrl+'` ou `Alt+'`. |
| Date Inserter, Jump to link, Callouts, Checklist | Anciens repères `Ctrl+T`, `Ctrl+\`` / `Ctrl+\\`, insertion de callout, regroupement des tags `#list/`. Facul­tatif ; aucune présence active attestée par les modèles. |
| Canvas, File recovery | Molette en zoom si souhaité ; rétention historique de récupération de fichiers : 365 jours, à décider selon le poste. Ce ne sont pas des dépendances des scripts. |

**Conflits de l’ancien mémo à résoudre, pas à recopier** : `Alt+C` désignait à la fois un callout et le journal ; `Alt+S` désignait à la fois la recherche Navigator et `Bloc-ChildPager`. L’ancienne action « Simple line » sur `Ctrl+Maj+Entrée` ne correspond à aucun modèle actuel inventorié : ne pas la recréer sans identifier sa commande. Certaines touches étaient prises à Zoom, au graphe ou à l’autocomplétion ; contrôler les avertissements de conflits avant de les réaffecter.

## Tasks et règles d’usage

- Une action suivie porte `#Todo`. `#Next` et `#BigThree` sont des priorités facultatives, pas des filtres globaux à cumuler. Une checklist locale n’a pas `#Todo`.
- Reproduire les symboles décidés, pas seulement leur aspect visuel : ouverts ` `, `/`, `>`, `!`, `?`, `*` ; exclus `x`, `X`, `-` ; notes `I`, `"`. Les autres symboles restent non qualifiés. Vérifier que les statuts ouverts ne sont pas déclarés terminés par Tasks.
- Les dates et récurrences restent en fin de ligne. Pour `/` et `>`, modifier le statut à la source ou dans le dialogue Tasks : un clic sur une case Dataview peut terminer la tâche.
- Le filtre `not done` appartient aux requêtes qui le demandent ; il ne remplace pas le filtre global `#Todo`. Les vues de tâches directes ne remontent pas automatiquement les descendants.

## Démarche pour un agent tiers

1. Inventorier les fichiers réellement présents et lire `CONVENTIONS.md`, `Boutons.md`, le sélecteur, la disposition et les modèles de type. Distinguer une source actuelle d’une ancienne mention.
2. Sauvegarder chaque cible avant modification ; travailler sur un vault de test ou des notes fictives autorisées. Ne pas importer une configuration complète, une base de synchronisation, des identifiants ou des données personnelles.
3. Préparer les réglages de l’interface ci-dessus et laisser leur application à l’utilisateur si le canal ne permet pas de les lire/modifier. Vérifier après toute écriture les octets publiés. Ne pas supposer qu’une écriture MCP exécute Templater.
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
- [ ] Pour Log/Meeting, choisir réellement le type : préfixe horodaté unique, y compris si le titre le porte déjà.
- [ ] Contrôler le dossier de création configuré, le rendu des boutons, les vues Dataview/Bases et les symboles Tasks. Vérifier les raccourcis sur chaque poste concerné.
- [ ] Supprimer uniquement les notes fictives après recette et consigner le verdict. Le rendu natif et la synchronisation entre appareils ne sont pas vérifiés par la simulation Node. La perte possible de texte après changement de sélection pendant la création reste une limite connue, pas un contrôle déclaré réussi.
