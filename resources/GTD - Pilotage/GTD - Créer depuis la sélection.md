
## Utilisation

Depuis la note parente en mode édition, lancer la commande d’insertion Templater `Script-CreateChildPage` (ou la choisir dans `Templater: Open insert template modal`). Ne pas utiliser « Create new note from template ».

1. Avec une sélection unique, le texte entier nettoyé donne le nom de la page, sans nouvelle invite de titre. Sans sélection, saisir le titre comme dans le parcours habituel.
2. Choisir le type. **Échap au titre ou au choix du type annule toute l’opération, avec ou sans sélection : aucune note ni lien créé et sélection d’origine restaurée telle quelle.** C’est le seul écart voulu par rapport à l’ancien parcours sans sélection.
3. L’enfant est créé avec `Page-DynHierarchy` et `parent: "[[Nom de la note parente.md]]"`. Après la fin de l’insertion Templater, la sélection devient un lien si la source est restée inchangée, puis l’enfant s’ouvre en édition avec repositionnement du curseur.

## Noms et sécurité de la source

Les sauts de ligne et les caractères interdits de nom de note deviennent des espaces, les espaces sont réduits et les points finaux retirés. Ainsi, sélectionner deux lignes `Alpha` puis `Bêta / ? #` donne `Alpha Bêta`. Un nom sélectionné déjà présent, même avec une autre casse, est refusé sans écrasement ; modifier la sélection et relancer. Un nom vide après nettoyage, un nom réservé, des marqueurs Templater ou plusieurs sélections n’aboutissent pas à une création.

L’annulation conserve la source et restaure la sélection initiale. Une erreur ou une modification de contenu détectée empêche le remplacement prévu par le lien. **Limite connue, non corrigée :** une autre sélection posée pendant l’attente de création peut être effacée par l’insertion vide de Templater avant que le hook constate le changement. Éviter toute interaction avec la source jusqu’à la fin de la commande. Si une note est créée mais que l’ouverture échoue, elle reste disponible et la notification le précise.

Les homonymes inter-dossiers sont acceptés : sans sélection, une note du même nom dans un autre dossier ne bloque pas la création. Le contrôle préalable avec sélection n’est pas renforcé et un homonyme apparu pendant l’attente peut le dépasser. Aucune unicité globale des basenames n’est garantie.

## Modèles et rattachements

Le type n’est plus déduit du contexte GTD : choisir le modèle pertinent, puis compléter les champs métier requis, notamment `gtd_projet` pour une étape. Le `parent` source ne remplace pas ces liens. Les valeurs et vues viennent du modèle choisi ; aucun prédécesseur n’est inventé.

Le lanceur ne crée pas de dossier projet et ne transfère pas la sélection dans le corps de la note. Le dossier de création reste celui configuré pour `tp.file.create_new`. Log et Meeting reçoivent leur préfixe horodaté si nécessaire. Pour conserver une case, des tags ou des dates Tasks, sélectionner seulement le libellé, pas toute la ligne.

## Configuration et vérification

[[Configuration Obsidian pour reprise de r_templates]] détaille les plugins, réglages, commandes à enregistrer, raccourcis et contrôles natifs. `Ctrl+U` peut être réaffecté à cette seule commande d’insertion. Retirer des réglages Templater les entrées des deux anciens lanceurs, puis recharger le plugin si nécessaire. Les réglages de l’application ne sont pas modifiés par cette documentation.

Les 23 tests Node de `r_templates/tests/child-page.test.cjs` couvrent notamment les deux contre-exemples Échap du relecteur, avec et sans sélection, ainsi que la restauration de la sélection initiale. Ils vérifient la logique avec des doubles de `tp` et de l’éditeur, pas le moteur Templater réel, le rendu des modèles, l’interface ni la synchronisation entre appareils ; la recette native reste à faire.
