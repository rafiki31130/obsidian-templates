
# Procédure de migration Obsidian vers GTD pour LLM

**Commencer par un inventaire et un tableau de correspondance validé, puis migrer par petits lots réversibles.** Cette procédure guide un modèle de langage (LLM) dans un vault Obsidian. Elle ne constitue pas un mandat d'exécution. Sa publication ne migre aucune donnée et ne modifie aucun plan de projet.

**Le document est portable et les exemples sont fictifs.** Les chemins cités sont relatifs au vault et désignent des ressources techniques. Aucun projet personnel, compte, serveur, chemin de poste, secret ou service externe n'est nécessaire pour lire la procédure ou reproduire l'exercice. Dans un autre vault, découvrir les ressources équivalentes au lieu de créer cette arborescence.

## 1. Fixer le mandat et les sources

1. Faire préciser le résultat attendu, les dossiers autorisés, les exclusions, les objets à préserver, le responsable de validation et les opérations effectivement autorisées. Distinguer consultation, proposition, conversion, nettoyage de propriétés, fusion, renommage et suppression. L'accord sur l'une ne vaut pas accord sur les autres.
2. Choisir un dossier de suivi existant et autorisé. Y tenir un registre unique de migration si son écriture est autorisée. Garder les inventaires et sauvegardes contenant des données réelles dans leur périmètre privé, jamais dans cette procédure portable.
3. Lire les conventions effectives, les modèles des types concernés, les fiches de propriétés, les valeurs de statut et les vues qui consomment ces champs. Vérifier les contrats des outils disponibles. Ne pas présumer que les outils historiques comprennent le GTD moderne.
4. Inscrire dans le registre les références lues, leur contenu ou empreinte, leur date de lecture et les contradictions rencontrées. Une ancienne procédure ou un exemple de skill n'est pas un catalogue de valeurs à jour.
5. Chercher un registre, une proposition ou une procédure équivalente avant d'en créer un autre. Vérifier les noms exacts, chemins, alias et contenu, puis réutiliser l'existant.

**La référence est le schéma effectivement décidé, pas une liste mémorisée.** Dans le schéma décrit ici, les modèles sont sous `r_templates/templates/type_*.md`, les catalogues GTD sous `r_templates/resources/bases_properties/GTD/` et les conventions dans [[r_templates/CONVENTIONS|CONVENTIONS]]. En cas de divergence, comparer les modèles, les fiches de valeurs et les consommateurs. Signaler le désaccord et suspendre les seules décisions concernées jusqu'à arbitrage. Ne pas modifier le schéma pour faire passer une migration.

**Les accès restent bornés au mandat.** Un refus de confidentialité ou une ressource illisible est une limite de couverture, pas une preuve d'absence. Ne pas rechercher un autre canal pour contourner ce refus. N'envoyer aucun contenu à un service externe et ne modifier ni serveur, ni sécurité, ni synchronisation, ni Git par déduction de cette procédure.

## 2. Inventorier sans modifier

1. Lister les fichiers et sous-dossiers autorisés, y compris les notes sans type. Suivre toute pagination jusqu'à `has_more: false` et rapprocher les éléments collectés du total annoncé. Distinguer fichiers lisibles, refusés et non indexés.
2. Recenser les projets historiques, les objets GTD déjà présents, les sous-projets, les étapes, les lots cachés dans les corps et les fiches d'un ancien plugin. Chercher aussi les notes sans `type` qui portent des liens ou propriétés de projet.
3. Recenser les tâches dans toutes les zones de contenu autorisées, pas seulement dans les journaux ou les projets actifs. Lire les fichiers candidats pour distinguer lignes de tâche, exemples en code, commentaires, checklists et listes thématiques.
4. Cartographier les liens sortants et entrants, les noms et alias, les titres et identifiants de bloc, les pièces jointes et les intégrations de vues. Une recherche de texte n'établit pas à elle seule la résolution d'un lien.
5. Identifier les fichiers techniques qui consomment le schéma : modèles, générateurs, scripts, définitions `.base`, catalogues et documentation active. Les inventorier comme dépendances ; ne pas les modifier dans un mandat limité aux données.

| Ensemble à inventorier | Informations minimales | Point d'attention |
|---|---|---|
| Notes | Identifiant du registre, chemin exact, titre, alias, type, propriétés, sections, corps sauvegardé | Ne pas limiter la recherche aux notes déjà typées. |
| Projets | Ancien et nouveau statut, résultat attendu, critère de fin, domaine/objectif, indices Operon éventuels | Des champs `status`, `dateCompleted` ou des cases cochées peuvent contredire `statut`. Ne pas choisir silencieusement. |
| Étapes et lots | Projet(s), résultat intermédiaire, actions, dépendances, état enregistré | Une étape peut être partagée ; un thème documentaire n'est pas une étape. |
| Tâches | Fichier, bloc si présent, position et texte exact, symbole, tags, liens, dates, récurrence | Compter les occurrences sources, pas les affichages dans plusieurs vues. |
| Autres objets | Horizons GTD, routines, Topics, Deadlines, Logs, Meetings, sources, listes, hubs et autres types | Le contenu ne devient pas GTD parce qu'il est lié à un projet. |
| Liens et supports | Source, propriété ou bloc, cible, alias/ancre, sens, résolution et type de cible | Préserver les liens entrants, liens de bloc, images, fichiers et intégrations utiles. |
| Archives et technique | Type, état de clôture, tag `archived`, emplacement, motifs d'exclusion | Conserver ces objets sans les compter comme travail actif. |

**Le registre fournit des identifiants stables sans ajouter de propriété métier.** Pour une note, conserver chemin d'origine et empreinte de la source. Pour une tâche, préférer fichier et identifiant de bloc existant ; sinon conserver position, texte exact et contexte voisin. Si des lignes se décalent, réidentifier la source avant édition. Deux tâches identiques dans des fichiers différents ne sont pas automatiquement des doublons.

**Le bilan doit rendre la couverture vérifiable.** Présenter les nombres par ensemble, les intersections et les exclusions. Des étapes extraites peuvent augmenter le nombre de notes ; une fusion peut le réduire. Expliquer ces variations par le registre plutôt que rechercher une égalité artificielle de tous les totaux.

## 3. Faire valider le tableau de correspondance avant écriture

**Aucune donnée source ne change avant validation explicite de la proposition.** Publier le tableau de correspondance dans une note de validation autorisée, avec une ligne par note et des sous-lignes identifiées pour chaque extraction, fusion ou tâche concernée. La case de décision reste vide jusqu'au retour du responsable. Une validation de statut ne valide pas implicitement un déplacement ou une suppression.

| ID | Source exacte et état actuel | Type proposé | Statut(s) proposé(s) | Liens proposés et sens | Opération et contenu conservé | Décision du responsable |
|---|---|---|---|---|---|---|
| À renseigner | Chemin, type, statut et preuve | Type du modèle actuel, ou inchangé | Clé et valeur exactes, ou à trancher | Parent, identité, ascendant, sujet ou dépendance | Champs ajoutés/retirés, corps, vues, emplacement | |

| ID tâche | Source unique | État, dates et récurrence actuels | Proposition limitée | Éventuel doublon ou conflit | Décision du responsable |
|---|---|---|---|---|---|
| À renseigner | Fichier et bloc/position | Ligne exacte conservée dans le registre privé | Inchangée par défaut | Preuve et solution proposée | |

1. Séparer faits constatés et interprétations. Présenter les choix « projet ou monolithe », « routine ou projet », « Topic ou domaine », « parent réel ou identité » comme des décisions métier lorsqu'ils ne sont pas établis.
2. Indiquer pour chaque ligne les clés retirées, les liens conservés ou déplacés avec leur sens, les changements de corps et les fichiers nouveaux. Attribuer un propriétaire unique par fichier, même si deux intervenants travaillent sur des sections différentes.
3. Relire la note entière après le retour du responsable, y compris les commentaires `%% ... %%`, les corrections hors tableau et les cases annulées. Ne pas appliquer une ancienne version de sa décision.
4. Regrouper les cas ambigus restants en une seule demande d'arbitrage. Poursuivre les lignes indépendantes validées si le mandat le permet, sans traiter l'absence de réponse comme un accord.
5. Figer la version validée et la liste des opérations autorisées dans le registre. Si une décision change, invalider les candidats concernés et repartir des sources fraîches.

## 4. Choisir les objets et le sens des liens

| Type cible | Usage | Rattachement structurel attendu | Auto-lien d'identité |
|---|---|---|---|
| `GTD-RaisonDetre` | Pourquoi durable | Racine, sans ascendant obligatoire | `gtd_raison_detre` vers soi |
| `GTD-Vision` | Situation de vie souhaitée | `gtd_raison_detre` | `gtd_vision` vers soi |
| `GTD-Domaine` | Responsabilité entretenue sans fin | `gtd_vision` OU `gtd_raison_detre` | `gtd_domaine` et `topic` vers soi |
| `GTD-Objectif` | Résultat à moyen terme | `gtd_vision` OU `gtd_domaine` | `gtd_objectif` vers soi |
| `GTD-Projet` | Résultat fini comportant des lots distincts | `gtd_objectif` OU `gtd_domaine` | `gtd_projet` vers soi |
| `GTD-ProjetMonolithe` | Petit projet dont les actions tiennent dans une fiche | `gtd_objectif` OU `gtd_domaine` | `gtd_projet` vers soi |
| `GTD-Etape` | Résultat intermédiaire vérifiable d'un projet | `gtd_projet` vers un ou plusieurs `GTD-Projet` | Aucun champ d'auto-lien d'étape |
| `GTD-Routine` | Geste répété maintenant le niveau d'un domaine | `gtd_domaine` ; objectif et projet d'installation facultatifs | `gtd_routine` vers soi |

**Une action unique reste une tâche ou une checklist, pas un projet artificiel.** Conserver les notes de référence et les supports dans leur type approprié. Un domaine ne se termine pas ; installer une routine peut être un projet, la routine installée n'en est pas un. Ne pas inventer raison d'être, vision, objectif ou domaine pour compléter une chaîne.

### 4.1 Parent scalaire et identité

**`parent` est un texte scalaire, jamais une liste YAML.** Hors exception d'identité GTD, il pointe de l'enfant vers son parent direct. Il ne contient pas la chaîne des ascendants et n'est pas remplacé par le rangement physique ou par une dépendance.

```yaml
parent: "[[Nom exact du parent]]"
```

**Les huit modèles GTD préremplissent un auto-parent, mais un parent réel existant est préservé.** Dans un modèle, la forme est `parent: "[[{{title}}]]"`. Dans une fiche créée par API, remplacer le placeholder par son titre exact, avec un YAML valide. Ne pas écraser un autre parent et ne pas fabriquer une liste pour conserver les deux : documenter ce conflit de sens dans le tableau. Une ancienne liste à un seul élément peut être convertie en scalaire sans changer sa valeur si cette correction est autorisée ; plusieurs parents imposent un arbitrage sans perte de liens.

**Les auto-liens typés sont des listes et ne sont pas des ascendants.** Conserver les liens d'identité indiqués dans le tableau et les auto-liens des modèles actuels, y compris `gtd_projet` du monolithe. Un auto-parent ou un auto-lien ne satisfait jamais le rattachement structurel attendu. Ne pas créer de propriété `gtd_etape` ni d'objet `GTD-Tache`.

### 4.2 Liens fonctionnels et transversaux

| Propriété | Sens du lien | Limite |
|---|---|---|
| `gtd_projet` sur une étape | Étape vers son ou ses projets GTD | Pas vers un monolithe, qui n'a pas d'étape enfant. |
| `gtd_projet` sur une routine | Routine vers le projet ou monolithe d'installation | Facultatif ; ne remplace pas son domaine. |
| `gtd_predecesseurs` | Successeur vers les étapes ou monolithes dont le résultat est nécessaire | Ni parent ni ordre décoratif. Pas d'auto-dépendance ni de cycle. |
| `gtd_domaine`, `gtd_objectif`, `gtd_vision`, `gtd_raison_detre` | Fiche vers les objets fonctionnels attendus de son type | Ne pas confondre avec l'auto-lien d'identité. Domaine et objectif peuvent coexister. |
| `topic` | Note vers ses sujets transversaux | Liste de liens ; le Topic porte son auto-lien et les Topics parents utiles. Un domaine est aussi un Topic sans deuxième fiche. |
| `relations` | Note vers un lien transversal pertinent | Ni ascendance GTD, ni appartenance thématique obligatoire. Préserver son sens et les liens réciproques existants. |

**Une dépendance ouverte n'est pas une anomalie en soi.** Seul `8.terminee` sur le volet étape du prédécesseur lève la dépendance dans ce schéma. `7.validation` n'est pas une clôture et un abandon ne vaut pas réussite. Les dépendances interprojets sont possibles. Ne pas inférer une dépendance depuis l'ordre des titres ou modifier automatiquement les statuts.

### 4.3 Objets hors GTD

**`Topic` et `Deadline` restent hors GTD.** Un Topic organise un sujet ; son domaine est facultatif. Une Deadline représente une contrainte datée externe avec son propre modèle, sans statut ni workflow GTD. Préserver un éventuel `gtd_domaine` légitime sur ces objets. Ne pas fusionner Deadlines, `gtd_echeance` et dates Tasks dans un échéancier implicite.

**Les notes ordinaires gardent leur souplesse.** Sous `pages/`, hors archives, hubs et notes techniques, le minimum documentaire est `topic` OU `parent` renseigné ; `relations` seul ne suffit pas. Hors de ce périmètre, ne pas imposer ce minimum. Aucun lien GTD ni rattachement métier unique n'est exigé d'un Log, Meeting, source, pensée, référence ou fleeting. Conserver leurs liens utiles et leurs parents.

**Le type exact `hub` est réservé aux accueils de dossiers de bases.** Ne pas l'appliquer à un sujet ou un projet. Les types des autres collections, les listes `#list/`, les checklists locales et les pièces jointes ne sont pas reclassés en bloc. L'Inbox reste une vue de tri, pas un nouveau dossier ni une instruction de classement automatique.

## 5. Employer les statuts exacts du catalogue

**Relire les fiches de valeurs à chaque migration.** L'instantané ci-dessous a été vérifié dans leurs propriétés le 2 décembre 2026 ; il sert de repère, pas de remplacement d'une lecture fraîche. Les statuts sont des textes au format numéro.description_snake_case, sans accent. Une valeur ressemblante n'est pas valide par approximation.

| Propriété | Valeurs exactes de l'instantané |
|---|---|
| `gtd_statut_projet` | `0.cadrage_agent`, `1.en_attente`, `2.actif`, `3.en_pause`, `4.bloque`, `7.transfere`, `8.termine`, `9.abandonne` |
| `gtd_statut_etape` | `0.cadrage_agent`, `1.en_attente`, `2.a_demarrer`, `3.en_cours`, `4.bloquee`, `5.delegation_agent`, `6.delegue`, `7.validation`, `8.terminee`, `9.abandonnee` |
| `gtd_statut_objectif` | `1.propose`, `2.actif`, `3.en_pause`, `8.atteint`, `9.abandonne` |
| `gtd_statut_routine` | `1.en_essai`, `2.active`, `3.en_pause`, `9.abandonnee` |

**Pas de délégation au niveau du projet.** `gtd_statut_projet` n'a pas de valeur `5.delegation_agent` : un projet se délègue par ses étapes, un monolithe par son `gtd_statut_etape`. Une ancienne valeur `4.delegation_agent` ou `5.delegation_agent` sur un projet est à revoir, sans conversion automatique. `4.bloque` reste un statut projet ouvert et connu, affiché au Portefeuille, sans engagement ni charge projet. `7.transfere` (projet confié à une autre personne ou équipe) est un statut projet clos, comme `8.termine` et `9.abandonne` ; il n'existe pas pour les étapes. Le volet étape conserve `4.bloquee` et `5.delegation_agent`, sans renumérotation. Comparer les consommateurs au catalogue avant toute conversion et ne pas propager un ancien alias de statut. Les anciens statuts d’étape `1.a_preparer` et `2.prete` ne figurent pas dans le catalogue effectif.

| Ancien `statut` | Proposition pour projet | Proposition pour étape ou volet étape d'un monolithe |
|---|---|---|
| `1. A cadrer` | `1.en_attente`, à valider | `1.en_attente`, à valider |
| `2. A démarrer` | `1.en_attente`, à valider | `2.a_demarrer`, si les prérequis sont satisfaits |
| `3. En cours` | `2.actif`, à valider | `3.en_cours`, à valider |
| `4. Bloqué` | `4.bloque`, avec motif conservé | `4.bloquee`, si ce sens est confirmé |
| `5. En pause` | `3.en_pause`, à valider | À décider : le catalogue étape n'a pas de statut pause |
| `6. Recette` | À décider | `7.validation` seulement si le résultat est effectivement produit |
| `7. Lotit` | Examiner lots, contenu et indices de clôture | Aucune correspondance automatique |
| Absence ou contradiction de statut | Proposition explicite, sans activité inventée | Proposition explicite, sans activité inventée |
| `8. Terminé` ou `9. Abandonné` | Conserver l'historique par défaut | Pas de conversion ni de réouverture implicite |

**Les deux statuts d'un monolithe sont indépendants.** Ne pas copier un statut projet dans `gtd_statut_etape` ni créer un statut manquant par symétrie. `6.delegue` qualifie une délégation humaine d'étape ; `5.delegation_agent` une délégation agent. Un statut ou un tag de délégation ne donne aucune autorisation d'agir.


## 6. Préserver Tasks comme source unique

1. Conserver chaque tâche à sa source par défaut. Une conversion de note n'autorise ni déplacement des tâches vers le journal, ni copie dans une étape. Les vues réutilisent la même occurrence source et la dédupliquent par fichier et ligne/bloc.
2. Distinguer une tâche suivie portant le tag exact `#Todo`, une checklist sans ce tag et une liste `#list/`. Les exemples, blocs de code et commentaires ne sont pas des tâches à migrer. Ne pas transformer toutes les cases en tâches.
3. Préserver description, symbole, indentation, sous-items, tags, liens, ancre, priorité, dates et récurrence. Conserver `#Agent` lorsqu'il existe ; ne l'ajouter que sur attribution explicite, sans lui donner le sens d'une priorité ou d'un mandat général.
4. Garder la date d'échéance `📅 YYYY-MM-DD` et la date planifiée `⏳ YYYY-MM-DD` après le texte et les liens, en fin de ligne avant un éventuel identifiant de bloc. Préserver aussi les métadonnées existantes de création, début, achèvement ou annulation. Ne pas confondre ces dates, ni déduire une création de la date du journal ou du fichier.
5. Conserver l'expression `🔁` et ses dates à l'identique. La migration ne complète aucune tâche et ne génère aucune occurrence suivante. La fréquence d'une routine reste portée par sa tâche récurrente, pas par une propriété inventée. Une routine en pause conserve sa tâche et sa récurrence ; ne pas les supprimer pour faire disparaître un contrôle.
6. Si un support est utile, conserver une seule ligne de tâche avec sa case, ses dates et sa récurrence. Le support reçoit détails et lien simple vers cette source, sans seconde tâche.

| Symboles | Traitement décidé pour les vues et contrôles |
|---|---|
| `[ ]`, `[/]`, `[>]`, `[!]`, `[?]`, `[*]` | Ouverts. `[>]` est une tâche transférée / déléguée active. |
| `[x]`, `[X]`, `[-]` | Terminés ou annulés, exclus du travail actif. |
| `[I]` et la case dont le symbole est un guillemet double | Notes, pas actions, exclues. |
| Tout autre symbole, dont `[f]` | Non qualifié ; conserver et signaler sans sens inventé. |

**Le contexte de la tâche est direct, pas hérité.** Dans un journal, un lien interne explicite sur sa ligne fournit le contexte ; plusieurs liens sont possibles sans choix arbitraire du premier. Une tâche ouverte sans lien relève de l'Inbox seulement. Hors journal, la page hôte suffit, sans lien supplémentaire. Ne pas faire remonter les tâches par `parent`, `gtd_projet` ou le nommage et ne pas ajouter de masquage automatique selon les statuts GTD. Un lien introuvable est distinct d'une absence de lien.

**Une édition impossible ne se remplace pas par un doublon.** Pour un journal accessible en ajout seulement, ne pas réécrire une section ou le fichier entier pour modifier une ligne. Utiliser uniquement une édition de tâche autorisée ou laisser l'opération à l'utilisateur dans Obsidian. Vérifier le contrat réel de création avant d'utiliser un outil historique avec une fiche GTD. Les nouvelles tâches vont au journal par défaut ; une insertion locale explicitement choisie, notamment dans une routine, reste possible.

**Les gestes Tasks se valident dans Tasks.** Pour compléter une récurrence ou changer un symbole personnalisé, utiliser l'édition ou la complétion Tasks à la source, pas un clic Dataview supposé équivalent. Aucune image n'est introduite dans une ligne `#Todo`. Ne pas modifier les réglages du plugin pour qualifier un symbole inconnu.


## 7. Sauvegarder et préparer les lots pilotes

1. Obtenir une sauvegarde indépendante dans une destination autorisée avant toute mutation. Couvrir les sources exactes, leurs pièces jointes, le registre et les dépendances techniques nécessaires au retour arrière. Une synchronisation ou une corbeille n'est pas une sauvegarde vérifiée.
2. Relire la sauvegarde et vérifier ses empreintes ; tester une restauration dans un emplacement isolé autorisé. Ne pas restaurer sur les données actives pour prouver qu'elle fonctionne. Si la restauration n'a pas été exercée, conserver cette limite et ne pas annoncer un retour arrière vérifié.
3. Préparer en mémoire ou hors vault les candidats à partir des sources lues, sans ressaisir le corps. Définir les transformations, leurs préconditions et leurs contrôles. Produire un diff par fichier et une liste explicite des clés retirées.
4. Conserver contenu, dates, archives, liens et identifiants de bloc. Si un contenu est extrait, établir où chaque fragment est conservé à l'identique et remplacer seulement la partie validée par un renvoi. Ne pas laisser deux sources actives de la même tâche.
5. Organiser les lots ci-dessous, puis les lots suivants selon les relations et le risque. Une durée ou une taille de lot n'est pas un critère de réussite.

| Lot | Périmètre | Porte de sortie |
|---|---|---|
| Pilote fictif | Exemple synthétique de la section 11, sans accès à des données réelles | Décisions, préservation, blocages et reprise vérifiés en simulation |
| Pilote simple | Une conversion validée et un support lié, dans le périmètre autorisé | Relecture exacte par API, contenu conservé, liens vérifiés et validation d'usage |
| Pilote sensible | Cas autorisés de parent existant, étape partagée ou récurrence ; archive comme témoin inchangé | Aucun lien perdu, aucune seconde tâche, cas ambigus isolés |
| Généralisation | Petits lots indépendants du même registre | Mêmes contrôles, puis accord de passage au lot suivant selon le mandat |

**Un fichier n'a qu'un propriétaire à la fois.** Si un autre agent ou utilisateur l'édite, attendre ou convenir d'un transfert. Retirer les cibles transférées des payloads encore exécutables. Une lecture fraîche réduit le risque de collision mais ne fournit pas de verrou transactionnel.

## 8. Appliquer puis reprendre sans doublon

### 8.1 Écriture d'un lot autorisé

1. Relire chaque cible juste avant écriture et comparer à la source validée. Si elle a changé, arrêter cette ligne et reconstruire le candidat depuis la nouvelle source. Ne pas écraser une édition concurrente.
2. Vérifier à nouveau l'absence de note équivalente avant une création : chemin exact, titre, alias et sens métier. Ne pas considérer les outils de création comme idempotents.
3. Construire les nouvelles fiches depuis le modèle actuel complet. Une écriture par API n'exécute pas Templater : résoudre les placeholders, conserver les guillemets valides, le frontmatter attendu et une première ligne de corps vide. Ne pas produire silencieusement un ancien `type: Projet`.
4. Pour une mise à jour de propriétés, privilégier `patch_frontmatter`. Pour le corps, relever les cibles avec `vault_get_document_map`, puis utiliser `vault_patch` sur une section ou un bloc précis. Ne pas cibler un titre de niveau 1 englobant toute la fin de note. Relire la section entière et préserver ses sous-titres, vues, code et images.
5. Retirer les anciennes clés seulement si le nettoyage est validé. Préserver au préalable valeurs utiles et liens dans le registre ou dans la destination validée selon leur sens. `patch_frontmatter` avec `null` vide une clé, il ne la supprime pas. Une suppression de clé exige une réécriture complète autorisée, construite depuis une lecture fraîche, avec comparaison du corps et des propriétés hors cible.
6. Conserver par défaut le corps historique. Ajouter ou remplacer les seules vues validées d'après le modèle actuel, sans blocs anciens contradictoires. Les fiches d'action utilisent une seule vue `related-tasks` directe, pas une seconde liste Tasks brute ; le monolithe n'affiche pas une vue d'étapes enfants. Les nouvelles intégrations Bases sont en callouts ouverts par défaut ; le rappel GTD reste replié. Un bloc Dataview dans un callout garde `> ` sur chaque ligne.
7. Écrire un fichier à la fois par propriétaire, puis relire immédiatement la cible exacte. Vérifier contenu, valeurs, type des propriétés, corps préservé et liens attendus. Un accusé de succès n'est pas une vérification.
8. Inscrire dans le registre l'identifiant, la version de décision, la source sauvegardée, le candidat, les opérations réellement faites, la relecture et les limites. Distinguer « proposé », « validé », « écriture tentée », « relu vérifié » et « bloqué » ; ces états appartiennent au registre, pas à une nouvelle propriété des fiches.

**Un renommage ou une fusion est une opération distincte.** Préférer un renommage dans Obsidian par l'utilisateur lorsque c'est le canal prévu pour mettre les liens à jour. Pour une fusion autorisée, conserver le contenu et les liens entrants avant de proposer l'archivage de la fiche absorbée. Ne pas supprimer la source sous prétexte que ses métadonnées ont été reportées. Les emplacements et noms existants sont conservés sans demande explicite contraire.

### 8.2 Reprise après interruption ou résultat incertain

| État de la cible après relecture | Action de reprise |
|---|---|
| Identique au candidat attendu | Marquer la relecture vérifiée ; ne pas réécrire et ne pas recréer. |
| Identique à la source sauvegardée | L'opération n'est pas appliquée ; la réexécuter une seule fois si elle est encore autorisée et valide. |
| Différente de la source et du candidat | Conflit ; arrêter cette cible, conserver les versions et demander une réconciliation. |
| Absente alors qu'une création était prévue | Rechercher aussi titre, alias et autre chemin avant toute nouvelle création. |
| Lecture refusée, timeout ou résultat partiel | Effet inconnu ; ne pas rejouer en aveugle et ne pas contourner le refus. |

**La reprise compare les objets, pas seulement un drapeau de succès.** Pour une création de tâche, relire la source et le registre avant toute relance : répéter l'appel peut créer une seconde ligne. Pour un append, vérifier le fragment déjà présent au lieu de le réinsérer. Les modifications de propriétés sont rejouables seulement si leurs valeurs attendues et la fraîcheur de la cible sont encore établies.

### 8.3 Arrêt et retour arrière

1. Arrêter le lot sur perte de contenu, lien non préservé, type ou statut inconnu, source concurrente, sauvegarde non vérifiable ou refus d'accès. Isoler les lignes non concernées ; ne pas élargir le mandat pour débloquer le lot.
2. Comparer les cibles au registre et proposer un retour arrière limité aux écritures du lot. Respecter les dépendances dans l'ordre inverse, sans restaurer par-dessus une édition plus récente.
3. Restaurer les versions sauvegardées uniquement avec l'autorisation applicable, puis les relire. Le retrait d'une nouvelle note exige l'accord prévu pour une suppression ; sinon la conserver et signaler son état. Ne jamais réécrire un journal d'ajout pour annuler une opération.
4. Conserver les sources closes et archives par défaut. Un archivage autorisé utilise le tag `archived` sans changer le type ni déplacer mécaniquement le contenu. Les liens historiques et les pièces jointes restent traçables.

## 9. Séparer les validations

| Niveau | Contrôle à effectuer | Ce que cela ne prouve pas |
|---|---|---|
| Préparation locale | Diff, validité YAML/Markdown utile, clés et valeurs du modèle, invariants, liens du jeu fictif, reprise | Ni moteur Obsidian, ni création Templater réelle, ni synchronisation |
| Relecture documentaire | Relire chaque cible exacte, comparer au candidat et à la sauvegarde, vérifier propriétés, corps, liens et couverture | Ni sélection native d'une Base, ni rendu des vues |
| Moteur Bases | Interroger les vues publiées avec leur définition exacte, leur contexte et toute leur pagination | Ni regroupements/kanban rendus, ni clics, ni Tasks |
| Obsidian et Tasks | Ouvrir les fiches, naviguer les liens, vérifier le rendu et les gestes natifs dans le client cible | Ni état d'un autre client, ni synchronisation mobile |
| Synchronisation | Vérifier le changement sur les clients concernés | Ni conformité métier, ni sauvegarde restaurable |

### 9.1 Relecture par API et conservation

1. Comparer la relecture au candidat, pas seulement le nombre d'octets. Pour une mutation de frontmatter seule, comparer aussi le corps UTF-8 à la sauvegarde. Pour une réorganisation validée, contrôler chaque fragment conservé, son ordre ou son renvoi et les différences expressément acceptées.
2. Contrôler `parent` scalaire, listes de liens, auto-liens, ascendants de bon type, absence d'auto-dépendance et de cycle. Un champ rempli n'établit ni l'existence ni le type de sa cible.
3. Rechercher les anciens types, clés, statuts et vues uniquement sur les cibles migrées et les dépendances convenues. Les projets clos, archives et lignes non validées restent des exceptions explicites, pas des résidus à supprimer.
4. Rapprocher notes sources, cibles créées, extractions, fusions et exclusions du registre. Vérifier les occurrences sources de tâches, leurs états, dates et récurrences sans compter deux fois une ligne vue dans plusieurs tableaux.

### 9.2 Résultats Bases natifs

1. Découvrir les chemins avec `bases_list`, puis lire chaque définition avec `base_describe`. Relever noms exacts des vues, filtres, tris, exclusions, propriétés et `definition_sha256`.
2. Appeler `base_query_view` avec `path`, `view`, `context_path` lorsque la vue dépend de `this`, `expected_sha256`, `limit` et `offset`. Ne pas ajouter `#Vue` au chemin `.base`. Suivre la pagination et conserver les résultats complets dans le périmètre privé autorisé.
3. Vérifier les vues pertinentes : portefeuille, sprint, étapes du projet, relations directes, Inbox et contrôles concernés. Ne pas substituer une recherche JsonLogic à la sélection native d'une Base. Les tableaux Dataview se valident séparément dans Obsidian.
4. Comparer les identifiants attendus et les exclusions, pas uniquement les totaux. Chaque page peut être réévaluée : si les sources changent pendant la pagination, stabiliser le périmètre avant de conclure à l'exhaustivité.
5. Sur refus de dépendance, confidentialité, cohérence ou timeout, conserver le code exact et la limite. Ne pas modifier une Base ou un contrôle de sécurité pour obtenir un succès. Une vue refusée, partielle ou vide ne prouve pas l'absence d'objets. Un témoin positif exige un mandat de test isolé ; sinon laisser la validation ouverte.

### 9.3 Recette Obsidian, Tasks et synchronisation

1. Ouvrir chaque type du pilote dans Obsidian. Vérifier propriétés natives, callouts, vues intégrées, sections conservées et liens aller/retour, y compris alias et blocs.
2. Vérifier que les vues d'action restent directes, que les monolithes ne se listent pas comme leurs propres étapes et que les archives ne réapparaissent pas en travail actif.
3. Sur un témoin fictif autorisé, vérifier les symboles Tasks, l'édition à la source, la complétion et la récurrence par Tasks. Ne pas compléter une tâche réelle pour tester une migration. Laisser un verdict et un espace d'anomalie au responsable.
4. Vérifier la visibilité sur les clients concernés et signaler qu'une synchronisation manuelle peut être nécessaire après une écriture par API. Ne pas lancer de commande de synchronisation absente du contrat ni changer sa configuration.
5. Rapporter séparément les verdicts de chaque niveau, la preuve et sa date. Ne pas annoncer « migration validée » sur la seule réussite des écritures ou d'une simulation.

## 10. Checklist de clôture et cas ambigus

### Checklist de clôture

- [ ] Le périmètre, les exclusions et chaque opération sensible sont couverts par un mandat applicable.
- [ ] L'inventaire est paginé, compté et rapproché des sources, avec ses refus et limites.
- [ ] Le tableau de correspondance a été relu après validation ; aucune décision vide n'a été appliquée.
- [ ] Les sauvegardes sont lisibles ; l'état du test de restauration et les conditions du retour arrière sont explicites.
- [ ] Chaque fichier a un propriétaire et chaque écriture annoncée a été relue sur sa cible exacte.
- [ ] Le corps, les archives, dates, alias, ancres, liens et pièces jointes sont conservés ou leurs changements expressément validés sont tracés.
- [ ] Les types, propriétés et statuts viennent des modèles et catalogues effectifs ; les divergences sont arbitrées ou isolées.
- [ ] `parent` est scalaire sur les cibles traitées ; aucun parent multiple n'a été tronqué ni remplacé par un auto-parent.
- [ ] Les auto-liens ne sont pas confondus avec les ascendants ; étapes partagées et dépendances gardent leur sens.
- [ ] Les tâches restent à source unique ; aucun symbole inconnu, changement de date ou doublon n'a été inventé.
- [ ] Le résultat de reprise est vérifié et les cas concurrents ou incertains restent bloqués sans relance aveugle.
- [ ] Les validations locale, API, Bases, Obsidian/Tasks et synchronisation ont chacune un verdict ou une limite explicite.
- [ ] Les totaux et exceptions du registre sont réconciliés ; les objets hors GTD et les projets clos n'ont pas été réactivés.
- [ ] Les supports de test ont le sort convenu ; aucune suppression n'est déduite de la clôture.
- [ ] Le responsable a validé l'usage et la clôture. Les suites non couvertes sont proposées séparément, sans modifier automatiquement le plan de projet.

| Cas ambigu | Conduite à tenir |
|---|---|
| Ancien statut et indices Operon contradictoires | Présenter les deux preuves ; demander l'état cible sans supprimer les indices. |
| Fiche entre projet, monolithe, routine ou référence | Faire valider son résultat, sa fin et son usage avant de choisir le type. |
| Parent liste avec plusieurs liens ou parent réel opposé au préremplissage | Conserver tous les liens ; pas de choix arbitraire ni d'ajout d'un second parent. |
| Domaine/objectif absent ou Topic sans domaine | Ne rien inventer. Le premier peut bloquer la structure GTD ; le second n'est pas une anomalie GTD. |
| Deux fiches ou tâches ressemblantes | Comparer identité, contenu, dates, source et liens avant de proposer une fusion. |
| Étape partagée ou dépendance abandonnée | Préserver les liens ; faire décider le résultat réellement bloquant. |
| Projet clos demandé en consultation | Le lire sans changer son statut ; une réouverture exige une décision distincte. |
| Symbole Tasks inconnu, date invalide ou récurrence non comprise | Conserver la ligne exacte, signaler et demander qualification ; ne pas corriger par intuition. |
| Renommage à casse seule, lien de bloc ou pièce jointe | Préparer une vérification native adaptée ; pas de déplacement improvisé par API. |
| Écriture incertaine, accès refusé ou nouvelle édition | Relire si autorisé, consigner la limite, suspendre la cible sans contourner. |
| Source technique et modèle en désaccord | Arrêter le changement concerné et proposer l'arbitrage hors du lot de données. |

## 11. Exemple fictif et vérification de la procédure

**L'exercice ne crée aucune note ni tâche dans le vault.** Le jeu minimal ci-dessous sert à une simulation en mémoire : ses objets sont volontairement partiels, pas des fiches modèles prêtes à importer. Les résolutions de cibles sont des données fictives déclarées ; elles ne prouvent pas la résolution native d'Obsidian. Les dates de 2030 sont des valeurs de test, pas des échéances proposées.

<!-- exemple-fictif-migration-gtd -->
```json
{
  "exemple": "FICTIF, aucune donnée réelle",
  "notes": [
    {"id": "N1", "titre": "Aménager le coin lecture", "type": "Projet", "statut": "3. En cours", "parent": "[[Habitat fictif]]", "corps": "## Notes\nConserver café, l’apostrophe, [[Référence de teintes|teintes]] et ^repere.\n"},
    {"id": "N2", "titre": "Référence de teintes", "type": "Documentation", "parent": "[[Aménager le coin lecture]]", "corps": "Une référence reste une référence.\n"},
    {"id": "N3", "titre": "Ancien coin lecture", "type": "Projet", "statut": "8. Terminé", "tags": ["archived"], "corps": "Historique à conserver.\n"},
    {"id": "N4", "titre": "Sujet partagé", "type": "Topic", "parent": ["[[Habitat fictif]]", "[[Loisirs fictifs]]"], "corps": "Deux parents historiques : décision nécessaire.\n"},
    {"id": "N5", "titre": "Entretenir la lampe", "type": "GTD-Routine", "gtd_statut_routine": "3.en_pause", "gtd_domaine": ["[[Habitat fictif]]"], "corps": "La pause ne supprime pas la récurrence.\n"}
  ],
  "taches": [
    {"id": "T1", "source": "journal-fictif.md", "ligne": "- [ ] #Todo Choisir la lampe [[Aménager le coin lecture]] ⏳ 2030-04-01 📅 2030-04-04"},
    {"id": "T2", "source": "journal-fictif.md", "ligne": "- [ ] #Todo Clarifier une idée"},
    {"id": "T3", "source": "journal-fictif.md", "ligne": "- [f] #Todo Attendre un avis [[Aménager le coin lecture]]"},
    {"id": "T4", "source": "journal-fictif.md", "ligne": "- [-] #Todo Ancienne piste [[Aménager le coin lecture]]"},
    {"id": "T5", "source": "N5", "ligne": "- [ ] #Todo Vérifier la lampe 🔁 every week 📅 2030-04-04"},
    {"id": "T6", "source": "N1", "ligne": "- [x] #Todo Mesurer le coin 📅 2030-03-20"}
  ],
  "cibles_fictives": {"Habitat fictif": "GTD-Domaine", "Loisirs fictifs": "Topic"},
  "decision_simulee": {"N1": {"type": "GTD-ProjetMonolithe", "gtd_statut_projet": "2.actif", "gtd_statut_etape": "3.en_cours", "gtd_domaine": ["[[Habitat fictif]]"], "retirer": ["statut"]}}
}
```

### 11.1 Reproduire le parcours sans écriture

1. Copier le jeu fictif dans un environnement local isolé ou le traiter en mémoire. Conserver une copie source intacte. Aucune connexion Obsidian n'est nécessaire.
2. Préparer le tableau : N1 est candidat monolithe ; N2 reste une référence ; N3 reste historique ; N4 attend une décision de parent ; N5 reste une routine en pause. Ne pas interpréter `decision_simulee` comme une approbation réelle.
3. Sans validation simulée, vérifier qu'aucune transformation n'est appliquée. Avec validation simulée de N1 seulement, changer les propriétés prévues, retirer uniquement `statut`, conserver son parent réel et ajouter son auto-lien `gtd_projet`. Garder son corps strictement identique.
4. Vérifier les six occurrences sources de tâches : T1 a un lien direct ; T2 relève uniquement de l'Inbox ; T3 est non qualifiée ; T4 et T6 sont exclues du travail actif ; T5 reste rattachée par sa page hôte et garde sa récurrence malgré la pause.
5. Faire apparaître T1 dans deux vues simulées, puis dédupliquer par son identité source. Vérifier qu'il reste six tâches sources, pas sept. Ne pas supprimer deux vraies tâches parce que leurs descriptions se ressemblent.
6. Rejouer depuis le même registre contre l'état candidat : aucune modification supplémentaire. Rejouer contre un N1 dont le corps a changé entre-temps : conflit, pas écrasement. Retirer le domaine d'un candidat auto-référencé : le rattachement structurel reste manquant.
7. Comparer tous les objets hors décision à leur source. N2, N3, N4 et N5 restent inchangés ; le parent multiple de N4 demeure signalé sans perte d'un lien.

### 11.2 Résultat observé et limites

**La simulation locale a réussi 20 contrôles, sans erreur ni écriture de données du vault.** Le jeu comporte cinq notes et six tâches sources. La seule conversion simulée est N1 ; la reprise n'ajoute aucune mutation. Le test couvre la porte de validation, les statuts, le parent réel scalaire, le corps UTF-8, les objets hors décision, l'archive, le parent multiple bloqué, la routine en pause, les symboles ouverts/exclus/non qualifiés, les contextes directs, l'unicité des sources, les dates et la récurrence, l'identité, l'ascendant structurel, la reprise et le conflit concurrent.

**Le jeu extrait de la relecture par API a également passé les 20 contrôles.** Il est identique au jeu testé avant publication. Les valeurs de statut utilisées par le contrôle ont été comparées aux 27 fiches de valeurs effectives ; les huit modèles GTD ont été relus. La vérification documentaire couvre aussi les rubriques requises, la fermeture des blocs de code, le confinement des exemples de tâches et l'absence de données personnelles ou de chemins de poste dans ce document.

**Ce résultat vérifie le parcours simulé et la relecture documentaire, pas une migration réelle.** Les écritures réelles de données, l'application complète des modèles, l'exécution native Bases, le rendu Obsidian, les gestes Tasks et la synchronisation ne sont pas exercés par cet exemple. Leurs validations restent distinctes et ouvertes.


## Sources techniques de cette édition

- [[r_templates/CONVENTIONS|CONVENTIONS]], notamment typage, auto-liens, Tasks, Topics, archivage et lecture Bases.
- Modèles effectivement relus : `type_GTD-RaisonDetre`, `type_GTD-Vision`, `type_GTD-Domaine`, `type_GTD-Objectif`, `type_GTD-Projet`, `type_GTD-ProjetMonolithe`, `type_GTD-Etape`, `type_GTD-Routine`, `type_Topic` et `type_Deadline`, sous `r_templates/templates/`.
- Catalogues de statuts et fiches `gtd_projet`, `gtd_predecesseurs`, `topic`, sous `r_templates/resources/bases_properties/`. Les propriétés des fiches de valeurs ont été vérifiées, pas seulement leurs alias dans une note d'index.
- Contrats effectifs de l'outil d'accès au vault (lecture, recherche, écriture, patch, propriétés, Bases). Leurs capacités et refus doivent être redécouverts dans l'instance d'exécution.

**Cette édition ne contient aucune donnée de migration réelle.** Les inventaires, décisions, preuves et sauvegardes d'une future exécution appartiennent à son registre privé autorisé, pas à cette ressource réutilisable.
