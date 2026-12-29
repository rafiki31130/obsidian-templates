# GTD : modèle de délégation aux agents

**Ce document définit le contrat de délégation à reprendre dans un autre vault disposant de `r_templates`.** Il fixe le mandat, les signaux, l’acquittement, la reprise et la remise. Il ne prescrit aucun dispositif technique et ne prouve pas qu’une exécution automatique est disponible.

## Mandat et limites

**Une attribution ne vaut que pour le travail explicitement confié.** Avant de prendre la demande, lire sa source exacte et établir le responsable, le résultat attendu, le mode cadrage ou réalisation, le périmètre, les critères de fin et les approbations applicables. Un tag, un statut, un lien ou un accusé n’élargit jamais ce mandat. Si une information indispensable manque ou qu’une cible est ambiguë, demander une clarification sans exécution spéculative.

**Aucun mandat ne se transmet par voisinage.** Une tâche ne délègue pas son projet ; un projet ne délègue pas toutes ses étapes ; une étape partagée ne devient pas plusieurs demandes. Les exemples, blocs de code, modèles, mentions narratives, archives, tâches terminées ou annulées ne sont pas de nouvelles demandes.

## Signaler une demande

- Une tâche suivie attribuée à l’agent est une ligne Tasks ouverte portant les deux tags `#Todo` et `#Agent`, quelle que soit leur casse (`#agent` vaut `#Agent`). `#Todo` seul ne délègue pas l’action ; `#Agent` n’est ni une priorité ni une échéance.
- Une checklist locale reste sans `#Todo`. Une checklist `#agent` sans `#Todo` peut détailler le travail explicitement confié dans une fiche, par exemple pour un seul agent chargé de toutes les traiter d’un coup ; elle n’est pas un signal autonome de délégation et ne remplace pas `#Todo #Agent`. Ne pas normaliser les tags ni créer une seconde tâche globale pour la même action.
- Dans un journal, résoudre les liens explicites sur la ligne sans choisir arbitrairement le premier. Hors journal, la page hôte fournit le contexte. Une tâche sans projet peut être légitime : ne lui inventer ni rattachement ni date ; clarifier seulement le contexte indispensable au travail.

### Cadrage ou réalisation

| Objet | Propriété de statut | Demande de cadrage | Travail délégué |
|---|---|---|---|
| `GTD-Projet` | `gtd_statut_projet` | `0.cadrage_agent` | Aucun statut projet : déléguer ses étapes. |
| `GTD-Etape` | `gtd_statut_etape` | `0.cadrage_agent` | `5.delegation_agent` |
| `GTD-ProjetMonolithe` | Les deux propriétés, indépendantes | Lire le mode demandé sur chaque axe, sans les fusionner. | `5.delegation_agent` sur `gtd_statut_etape` seulement. Une seule fiche et une seule demande pour le travail confié, pas une prise en charge par axe. |

**`0.cadrage_agent` demande une proposition, pas sa réalisation.** Accuser réception, préciser résultat, périmètre et critère de fin, remettre la proposition puis attendre l’accord humain. L’acquittement et la proposition remise ne changent pas ce statut. Le passage à la réalisation exige un accord explicite sur le travail confié ; il n’est jamais déduit du cadrage. Si les deux axes d’un monolithe expriment des demandes incompatibles, clarifier le mode avant toute réalisation.

**`5.delegation_agent` permet seulement l’exécution convenue.** Ce statut existe pour les étapes et le volet étape des monolithes, pas pour `gtd_statut_projet`. Vérifier le rattachement réel de la fiche. Un monolithe se rattache à un domaine ou à un objectif, les deux étant admis. Une étape porte ses liens `gtd_projet`, éventuellement vers plusieurs projets. Ne pas modifier le contexte pour le rendre éligible.

### Conditions d’exécution d’une étape

1. Vérifier qu’au moins un parent de type `GTD-Projet` est engagé, en `2.actif`. Un projet `4.bloque` reste ouvert, mais ne suffit pas à autoriser l’exécution de ses étapes. Pour une étape partagée, un seul parent engagé suffit ; conserver les autres liens.
2. Vérifier tous les `gtd_predecesseurs` applicables, sans en inventer si la liste est vide. Chaque cible doit être une `GTD-Etape` ou un `GTD-ProjetMonolithe` en `gtd_statut_etape: 8.terminee`, y compris si elle appartient à un autre projet. `7.validation` ou un abandon ne lèvent pas une dépendance. Une cible introuvable, inaccessible, de mauvais type, une auto-dépendance ou un cycle imposent une revue, pas un démarrage.
3. Pour un monolithe, son propre `gtd_statut_projet` établit l’engagement ; son `gtd_statut_etape` porte le travail et les dépendances. Son auto-lien n’est pas un parent d’étape enfant. Le monolithe conserve ses actions dans la même fiche, sans étape enfant.

## Reconnaître la prise en charge

**La réservation précède tout acquittement visible et n’admet qu’un propriétaire à la fois.** Identifier la demande, vérifier qu’elle n’est pas déjà prise, réserver son ID et contrôler son unicité avant publication. Un signal reçu deux fois retrouve la même demande, sans second propriétaire ni second lancement. Le tag d’acquittement est une trace visible, pas le verrou d’exclusivité ni une preuve que le travail a démarré. L’accusé précise le responsable, le résultat et le mode de travail reçus, ainsi que l’éventuelle condition d’attente.

**L’acquittement a le format exact `ack-agent/<ID>`.** L’ID comporte de un à cinq caractères alphanumériques parmi `A-Z`, `a-z` et `0-9`. Il désigne la même demande pendant sa reprise. Préserver sa casse et tous les autres tags.

| Support | Emplacement de l’acquittement |
|---|---|
| Fiche projet, étape ou monolithe | Ajouter `ack-agent/<ID>` à la propriété `tags`, sans `#` et sans écraser ses autres valeurs. |
| Tâche suivie | Ajouter `#ack-agent/<ID>` sur sa ligne Tasks, distinct de `#Agent`, avant les éventuelles dates qui restent en fin de ligne. Conserver texte, liens et récurrence. |

**Les exemples suivants sont fictifs et ne réservent aucun ID.** Ne pas recopier leur ID dans une demande réelle.

```yaml
tags:
  - ack-agent/K7M2Q
```

```markdown
- [/] #Todo #Agent Préparer le résultat convenu #ack-agent/K7M2Q
```

**Le nom et le chemin restent les repères ordinaires.** Le tag permet de rapprocher une source de la demande déjà acquittée ; aucun nouveau champ d’identité ni identifiant de bloc n’est imposé. Un tag copié, plusieurs sources portant le même acquittement ou une correspondance incertaine exigent une réconciliation. Ne pas choisir le premier résultat ni lancer un second travail pour résoudre l’ambiguïté.

### Statuts après acquittement et remise

**L’acquittement ne change pas le mode métier de la fiche.** Le cadrage reste `0.cadrage_agent` ; une réalisation déléguée reste `5.delegation_agent`. Ne pas passer une étape agent en `6.delegue` : cette valeur est réservée à la délégation à une autre personne. Les transitions ci-dessous concernent la réalisation confiée, pas la simple remise d’une proposition de cadrage.

| Objet | Blocage établi du travail | Résultat produit, vérifié et remis | Clôture après décision humaine |
|---|---|---|---|
| Projet, `gtd_statut_projet` | `4.bloque` si le projet lui-même est bloqué. | Tracer séparément la remise ; aucun `7.validation` projet n’existe. | `8.termine` |
| Étape, `gtd_statut_etape` | `4.bloquee`, sans bloquer tous ses projets ni ses autres étapes par héritage. | `7.validation`, avec parent encore engagé et prédécesseurs terminés. | `8.terminee` |
| Monolithe | Appliquer le sens de chaque propriété, sans les confondre. | `7.validation` appartient uniquement à son volet étape. Son volet projet reste indépendant. | Valider chaque volet selon ses critères, sans déduire une clôture de l’autre. |

**Les catalogues projet et étape ne sont pas interchangeables.** `6.delegue` n’est ni un acquittement agent ni un statut projet ; `7.validation` n’est pas un statut projet. Une étape en validation reste ouverte et ne libère pas ses successeurs. Seul `8.terminee`, après validation humaine, lève sa dépendance.

**Le parcours Tasks est une cible à qualifier dans le vault destinataire.** Il prévoit `[/]` pour la prise en charge, `[!]` pour le blocage, `[?]` pour la remise à valider, puis `[x]` ou `[X]` après validation ; `[-]` correspond à une annulation explicite. Ces correspondances ne garantissent ni les réglages ni le rendu de Tasks. Les conventions générales donnent encore à `!` le sens « importante » et à `?` le sens « question » : ne pas leur appliquer les sens de blocage et de remise avant alignement et qualification explicites. En attendant, décrire ces états en texte. Ne pas réinterpréter les autres symboles ni traiter une ligne déjà en cours, transférée ou remise comme une demande neuve.

## Dialoguer et reprendre sans doublon

**Une tâche simple peut être traitée seule ; un travail complexe exige un pilotage explicite.** Conserver un dialogue de travail identifié pour la demande, sur une destination autorisée. Il sert aux informations manquantes, blocages, demandes d’approbation et remises. Toute aide intervient sous un mandat borné, sans créer un second propriétaire de la demande ni des effets concurrents sur la même cible.

**Une attente nomme ce qui empêche la suite et la condition de reprise.** Pour un acte réservé, demander un accord précis sur la cible, l’action, l’effet, les limites et le risque, sans exécuter l’acte en attendant. Un refus ne se contourne pas par un autre outil ou acteur. Un blocage n’est ni une annulation ni une autorisation de réessayer sans fin.

**Après interruption, reprendre au premier effet réellement manquant.** Relire la source, le mandat, le propriétaire, l’acquittement, les effets déjà reçus et les préconditions applicables. Avant un transfert, établir que l’ancien propriétaire ne peut plus produire d’effets concurrents. Une réponse incertaine impose de lire la cible exacte : l’absence de reçu ne prouve pas l’absence d’effet. Si l’effet existe, le réutiliser ; si son absence ou la continuité de la demande ne sont pas établies, suspendre pour réconciliation, sans rejeu aveugle.

**Une correction reste dans la demande existante.** Réutiliser les livrables et traces reçus et compléter seulement ce qui manque. Un retrait puis retour de tag, un renommage ou un signal répété ne crée pas une nouvelle demande. Une annulation, une pause, une attribution retirée ou un changement matériel du mandat impose une revue avant reprise ; ne pas rouvrir silencieusement une demande close.

## Suivre sans déplacer l’atelier dans le vault

**La fiche donne l’état actuel et les liens importants, pas le détail de l’atelier.** Travailler et tester hors du vault. Mettre à jour la fiche concernée aux jalons utiles, en préservant ses vues, les contributions humaines et les anciens journaux. Ne pas recopier le dossier de travail, les brouillons, essais, traces brutes ou chaque retour d’agent dans le vault.

**Les pages `Log` portent les jalons significatifs et les pages `Scratch` les analyses intermédiaires partageables.** Un Log distingue le fait établi, sa preuve, son effet, ses limites et la décision ou la suite attendue. Un Scratch reste explicitement provisoire et réutilise la même note pour le même sujet. Ne pas créer un Log à chaque démarrage, tentative ou retour répétitif. Une même remise et son résultat vérifié peuvent former un seul jalon utile.

**Chaque publication se rattache à une fiche hôte exacte.** Écrire un `parent` texte scalaire, par exemple `parent: "[[Nom de la fiche]]"`, jamais une liste ; ne pas multiplier les parents d’un Log pour une étape partagée. Utiliser les modèles du vault par un moyen autorisé et qualifié. Si la création ou le rendu du modèle n’est pas disponible, déclarer la publication incomplète plutôt que fabriquer une note typée brute ou annoncer sa réussite.

**Vérifier le contenu publié et son accès depuis la fiche.** Contrôler le rattachement et la visibilité du Log dans le Journal (ou dans Logs sur une ancienne fiche) et du Scratch dans Notes liées, selon les vues présentes. Un document final n’apparaît pas nécessairement dans Notes liées : ajouter un lien direct vers chaque livrable important dans la fiche, dans `Notes et artéfacts`, ou dans `Livrables` sur une ancienne fiche qui a cette section. Le résultat doit rester durable et consultable sans accéder à l’espace de travail de son auteur. Ne pas confondre contenu relu, sélection par une vue et affichage dans un client.

## Remettre sans clore à la place de l’humain

**La livraison ne clôture pas : la validation appartient à l’humain mandant.** Remettre le résultat, le livrable consultable, les preuves effectivement obtenues, les limites, les effets incertains et la décision attendue. Ne pas cocher une tâche ni terminer une fiche sur la seule fin du travail d’un agent. Appliquer une clôture uniquement après la décision humaine explicite correspondant à cette demande et à ce résultat. La remise d’un cadrage attend toujours un accord distinct avant réalisation.

## Références portables

- [[r_templates/CONVENTIONS#Modèle de tâches|Tâches et symboles]] et [[r_templates/CONVENTIONS#Cadrage et délégation aux agents|Cadrage et délégation]].
- [[r_templates/resources/bases_properties/GTD/gtd_statut_projet/gtd_statut_projet|Catalogue des statuts projet]] et [[r_templates/resources/bases_properties/GTD/gtd_statut_etape/gtd_statut_etape|Catalogue des statuts étape]].
- [[r_templates/resources/bases_properties/GTD/gtd_predecesseurs|Dépendances]] et [[r_templates/templates/type_GTD-ProjetMonolithe|Modèle du projet monolithe]].
- [[r_templates/templates/type_Log|Modèle Log]], [[r_templates/templates/type_Scratch|Modèle Scratch]], [[r_templates/resources/bases/Relations.base#Journal par type|Vue Journal]], [[r_templates/resources/bases/Relations.base#Logs|Vue Logs]] et [[r_templates/resources/bases/Relations.base#Notes liées|Vue Notes liées]].
