
## Utilisation

Depuis la note parente en mode édition, lancer la commande d’insertion Templater `Script-CreateChildPage` (ou la choisir dans `Templater: Open insert template modal`). Ne pas utiliser « Create new note from template ».

1. Avec une sélection unique, le texte entier nettoyé donne le nom de la page, sans nouvelle invite de titre. Sans sélection, saisir le titre comme dans le parcours habituel.
2. Choisir le type. **Échap au titre ou au choix du type annule toute l’opération, avec ou sans sélection : aucune note ni lien créé et sélection d’origine restaurée telle quelle.** L’annulation intégrale est conservée ; le préfixage GTD ci-dessous s’applique après validation du type.
3. L’enfant est créé avec `Page-DynHierarchy` et un `parent` scalaire : le nom de fichier de la note parente avec son extension, sans chemin, entre crochets doubles. Après la fin de l’insertion Templater, la sélection devient un lien si la source est restée inchangée, puis l’enfant s’ouvre en édition avec repositionnement du curseur.

## Noms et sécurité de la source

Les sauts de ligne et les caractères interdits de nom de note deviennent des espaces, les espaces sont réduits et les points finaux retirés. Ainsi, sélectionner deux lignes `Alpha` puis `Bêta / ? #` donne `Alpha Bêta`. Un nom final sélectionné déjà présent, après préfixage ou horodatage et même avec une autre casse, est refusé sans écrasement ; modifier la sélection et relancer. Un nom vide après nettoyage, un nom réservé, des marqueurs Templater ou plusieurs sélections n’aboutissent pas à une création.

L’annulation conserve la source et restaure la sélection initiale. Une erreur ou une modification de contenu détectée empêche le remplacement prévu par le lien. **Limite connue, non corrigée :** une autre sélection posée pendant l’attente de création peut être effacée par l’insertion vide de Templater avant que le hook constate le changement. Éviter toute interaction avec la source jusqu’à la fin de la commande. Si une note est créée mais que l’ouverture échoue, elle reste disponible et la notification le précise.

Les homonymes inter-dossiers sont acceptés : sans sélection, une note du même nom dans un autre dossier ne bloque pas la création. Le contrôle préalable avec sélection n’est pas renforcé et un homonyme apparu pendant l’attente peut le dépasser. Aucune unicité globale des basenames n’est garantie.

## Modèles et rattachements

Le type n’est pas déduit du contexte : choisir le modèle pertinent. En revanche, quand le type choisi et le type (`type`) de la note de départ sont tous deux GTD et forment un des couples ci-dessous, la propriété GTD de l’enfant reprend le lien vers la note de départ, au format du modèle, c’est-à-dire une liste YAML dont l’élément est un wikilink entre guillemets doubles. Exemple : une Étape créée depuis un Projet reçoit `gtd_projet` avec ce projet.

| Type de l’enfant | Source (type) : propriété renseignée |
|---|---|
| Étape | Projet ou Monolithe : `gtd_projet` |
| Projet, Monolithe | Objectif : `gtd_objectif` ; Domaine : `gtd_domaine` |
| Objectif | Vision : `gtd_vision` ; Domaine : `gtd_domaine` |
| Domaine | Vision : `gtd_vision` ; Raison d’être : `gtd_raison_detre` |
| Vision | Raison d’être : `gtd_raison_detre` |
| Routine | Domaine : `gtd_domaine` |
| Tâche | Projet ou Monolithe : `gtd_projet` ; Étape : `gtd_etape` ; Domaine : `gtd_domaine` ; Routine : `gtd_routine` |

Hors table, ou si la note de départ n’est pas de type GTD, rien n’est ajouté : compléter les champs métier requis à la main. Les auto-liens d’identité du modèle (ex. `gtd_projet` d’un Projet) sont conservés, sans doublon. Le `parent` source reste le lien scalaire de la note de départ et ne remplace pas ces propriétés. Les autres valeurs et vues viennent du modèle choisi ; aucun prédécesseur n’est inventé.

**Nom final, avec ou sans sélection :** le basename du modèle choisi détermine le préfixe : `RE-` pour GTD-RaisonDetre, `V-` pour GTD-Vision, `D-` pour GTD-Domaine, `O-` pour GTD-Objectif, `P-` pour GTD-Projet et GTD-ProjetMonolithe, `E-` pour GTD-Etape. Ne rien ajouter si le titre commence déjà par `^[A-Z]+-`, même si ce préfixe diffère du type. Ainsi, `Ma page` en Projet devient `P-Ma page`, `P-X` en Étape reste `P-X`, et `p-x` en Projet devient `P-p-x` car la règle est sensible à la casse. Routines, Topics et autres types n’obtiennent pas de préfixe GTD ; Log/Meeting/Decision restent horodatés. Le doublon et le lien inséré sont calculés sur ce nom final.

Le lanceur ne crée pas de dossier projet et ne transfère pas la sélection dans le corps de la note. Le dossier de création reste celui configuré pour `tp.file.create_new`. Log, Meeting et Decision reçoivent leur préfixe horodaté si nécessaire. Pour conserver une case, des tags ou des dates Tasks, sélectionner seulement le libellé, pas toute la ligne.

## Configuration et vérification

[[Configuration Obsidian pour reprise de r_templates]] détaille les plugins, les 11 règles de dossier et les six commandes d’insertion du `data.json` fourni, les raccourcis proposés et les contrôles natifs. Les anciennes commandes ne figurent plus dans cette configuration Templater ; les touches de `hotkeys.json`, non fourni, restent à vérifier dans l’interface. `Ctrl+U` peut être réaffecté à la commande unifiée. Aucun réglage de l’application n’a été modifié par cette documentation.

Les 84 tests Node de `r_templates/tests/child-page.test.cjs` couvrent notamment les deux contre-exemples Échap du relecteur, avec et sans sélection, ainsi que la restauration de la sélection initiale. Ils vérifient la logique avec des doubles de `tp` et de l’éditeur, pas le moteur Templater réel, le rendu des modèles, l’interface ni la synchronisation entre appareils ; la recette native reste à faire.
