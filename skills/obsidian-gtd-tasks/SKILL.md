---
name: obsidian-gtd-tasks
description: "Use when adding GTD tasks. Check context before writing."
version: 0.1.0
metadata:
  tags: [obsidian, gtd, tasks]
  related_skills: [obsidian-notes]
---

# Tâches GTD : choisir, rattacher, vérifier

> [!warning] Priorité à `CONVENTIONS.md`, section « Modèle de tâches »
> Depuis le 13/12/2026, une action suivie est une **fiche `GTD-Tache`** sous `bases/GTD.Taches/`, créée par `create_task` avec un rattachement obligatoire (domaine, projet, étape ou routine ; sinon `topic` ; sinon `parent`). Tout passage ci-dessous qui demande une ligne `#Todo` au journal, ou interdit `gtd_etape` et l'objet GTD-Tâche, est périmé. Restent valables : dédupliquer avant de créer, séparer les dates, écrire une seule fois, relire.

**Son chargement ne vaut jamais autorisation d’écrire.** Il ne crée ni automatisation ni règle d’accès. Les essais joints sont fictifs et locaux ; ils ne prouvent pas l’usage natif dans Obsidian.

## When to Use

Charger ce skill avant d’ajouter, transformer, rattacher ou dater une action dans le vault : « ajoute une tâche », « mets une case dans le plan », « note qu’il faut… », « ajoute ça aux choses à faire », demande répétée, correction de date ou retour après erreur d’écriture. Le mot « tâche » seul ne suffit pas à choisir `#Todo`.

Charger aussi `obsidian-notes` et, s’il existe, le skill local du vault (accès, outils, synchronisation). Lire les conventions pertinentes de `r_templates/CONVENTIONS.md` et le contrat de l’outil d’accès en vigueur. Ne pas recopier une ancienne convention contredite par les sources actuelles.

## Quick Reference

| Intention établie | Objet et destination | Vérification |
|---|---|---|
| Point du plan, procédure ou préparation, sans suivi individuel | Case locale `- [ ]`, sans `#Todo`, dans la note concernée | Relire cette section ; aucune tâche ajoutée au journal. |
| Action à retrouver globalement, avec suivi individuel ou véritable échéance | Tâche `#Todo`, journal du jour par défaut, via `create_task` | Relire le journal exact puis interroger les contextes attendus. |
| Item interchangeable d’une liste réutilisable | Liste `#list/`, selon les conventions Obsidian | Lire la liste existante ; ne pas créer un `#Todo` en parallèle. |
| Deux contextes plausibles, contradiction de représentation ou date indispensable inconnue | Une question ciblée, aucune écriture spéculative | Nommer les options trouvées et l’information qui manque. |
| Même action déjà présente dans le bon contexte | Réutilisation ; modification ciblée seulement si demandée et permise | Citer son fichier et sa ligne ou son bloc ; ne pas appeler à nouveau une création. |

Une date d’événement, un départ, une date de projet, une note `Deadline` et une date Tasks sont des objets distincts. Aucune conversion automatique entre eux.

## Procedure

### 1. Situer le mandat et l’existant

- Distinguer consultation, proposition, préparation d’un témoin et mandat d’écriture. Un essai local n’autorise aucune note réelle. Respecter les zones interdites et la confidentialité ; un refus n’est pas une absence de données et n’autorise pas un autre canal.
- Partir de la note ou du projet nommé et de la conversation fournie. Lire son plan ou ses to-dos, avec `vault_get_document_map` puis lecture de la section utile. Le dossier, le préfixe du titre ou un nom d’événement ne prouvent ni le type ni la bonne date.
- Rechercher les projets actifs avec `get_active_projects` en suivant toute pagination. Vérifier son contrat actuel : celui observé pendant la préparation couvre les `GTD-Projet` et `GTD-ProjetMonolithe` actifs. Ne pas reprendre l’ancien filtre `statut: 3. En cours` du skill commun sur des GTD modernes.
- Si le titre est incertain ou absent des actifs, chercher les fiches par leurs métadonnées avec `search_query`, puis lire les candidats pertinents. L’absence de projet actif ne prouve pas l’absence d’une fiche en attente, en pause ou close. Ne jamais modifier son statut pour une simple consultation.

### 2. Dédupliquer avant toute création

- Chercher d’abord dans le plan et les checklists du contexte, puis dans les tâches suivies : `get_project_tasks` pour chaque fiche utile et recherche bornée des journaux ou supports pertinents. Pour une action sans projet, chercher un terme distinctif, paginer, puis lire les sources ; `get_project_tasks` seul ne couvre pas l’Inbox sans lien.
- Comparer action, objet et contexte, pas seulement la chaîne ou la date. Réutiliser la source existante. Une checklist déjà suffisante ne devient pas automatiquement une seconde tâche au journal.
- Une action proche mais différente ou une nouvelle échéance peut demander un arbitrage ou une édition, pas une seconde création. Ne pas rouvrir silencieusement une action terminée et ne pas supprimer un doublon réel sans mandat.
- Si une lecture est refusée ou incomplète, ne pas annoncer « aucun doublon ». Arrêter la création tant que le risque concret de doublon ne peut pas être levé.

### 3. Choisir la représentation

- Respecter une demande explicite de case locale : écrire sans `#Todo` dans la section choisie, sauf contradiction avec une demande de suivi ou d’échéance qui nécessite une question.
- Sans choix explicite, préférer la checklist lorsque l’action n’a de sens que dans le plan et n’exige aucun suivi individuel. Ne pas transformer toutes les lignes d’une préparation en tâches globales.
- Utiliser une tâche suivie lorsque l’utilisateur veut la retrouver dans Tasks, lui attribue un suivi individuel ou fixe une échéance d’action. Ne pas inventer d’échéance pour justifier ce choix.
- Si le passage d’une checklist à une tâche suivie est demandé, conserver une source d’action unique et, si nécessaire, un renvoi non cochable dans le plan. Si le retrait ou l’édition de la source ne sont pas permis, signaler la limite avant de créer un doublon.

### 4. Établir les liens métier et la visibilité souhaitée

- Lire les fiches exactes avant de lier. Une étape porte `gtd_projet`, éventuellement plusieurs projets. Vérifier le ou les projets concernés par l’action ; ne pas choisir arbitrairement le premier lien.
- Vérifier le domaine à partir des propriétés réelles et des fiches liées. Un projet ou monolithe satisfait son rattachement structurel avec `gtd_domaine` **ou** `gtd_objectif` ; les deux sont admis. Un objectif peut apporter un contexte de domaine, sans autoriser à inventer ou ajouter un domaine direct au projet. Un Topic n’a pas de domaine obligatoire. Signaler une donnée manquante sans la réparer implicitement.
- `parent` est un texte scalaire ; sur une fiche GTD, l’auto-parent n’est pas un ascendant. `topic` est transversal, `relations` n’est pas un substitut à `gtd_projet` ou `gtd_domaine`. Ne créer ni `gtd_etape` ni objet GTD-Tâche.
- `create_task.project` accepte le basename d’un projet existant, sans crochets ni extension. Ne pas y déguiser un domaine ou une étape. Ajouter un wikilink exact vers l’étape dans `description` si cette étape est le contexte de travail. Ajouter les autres liens directs seulement s’ils servent la demande, pas pour remplir chaque horizon.
- Si une vue directe de domaine ou de projet doit afficher la tâche, fournir un lien explicite sur sa ligne : la seule relation de frontmatter ne suffit pas. Ne pas recopier tous les ascendants par défaut. Une tâche liée seulement à une étape n’apparaît pas automatiquement dans `related-tasks` du projet ou du domaine.
- Le contrat courant de `get_project_tasks` agrège les étapes directes d’un projet, avec `via`. Ce comportement métier est distinct de `related-tasks`, qui reste direct. Un résultat agrégé ne prouve pas un affichage dans toutes les vues natives.
- Si un basename est ambigu mais un chemin a été résolu sans ambiguïté, garder `project: ""` et mettre le wikilink qualifié dans `description`, sans inventer un format pour `project`. Sinon demander la cible. Une vraie tâche sans contexte connu peut rester sans lien dans l’Inbox ; ce n’est pas le repli silencieux d’un contexte demandé mais ambigu.

### 5. Séparer les dates

- Ne renseigner `due_date` que si une échéance propre à l’action a été donnée ou confirmée. Ni « événement le 20 », ni le nom d’une fête, ni `gtd_echeance` ne suffisent. En leur absence, `due_date: ""`.
- Convertir une date relative à partir de la date et du fuseau réellement vérifiés par un outil. Vérifier le jour civil, le mois, l’année et le format strict `YYYY-MM-DD`. Si l’année ou le sens est ambigu et change l’action, poser la question.
- Distinguer création, début, planification, échéance et achèvement. Le descripteur observé de `create_task` ne fournit pas de paramètre `scheduled_date` ou `created_date`. Ne pas inventer ces arguments ni détourner `due_date` pour les remplacer.
- Garder les dates Tasks en fin de ligne, après le texte et les liens. Une date d’événement reste du contexte, pas une métadonnée `📅` imposée à l’action.

### 6. Écrire une seule fois, par le bon outil

- Checklist : après lecture fraîche de la section complète, utiliser une insertion ciblée par `vault_patch`, sans `#Todo`. Ne pas remplacer un heading qui englobe des vues ou d’autres contenus. Sur une fiche projet, monolithe ou étape récente (titres `Quoi / Pourquoi`, `État`, `Plan`), la case s’ajoute en modifiant la ligne visée ou en tête de `Plan` (`prepend`) : `replace` effacerait les vues de tâches, `append` écrirait sous elles, et `État` englobe le plan et le journal. Sur une ancienne fiche, écrire dans sa section de plan existante avec la même prudence.
- Tâche suivie : appeler une fois `create_task(description, project, due_date)`. Préparer explicitement `project` et `due_date`, éventuellement vides. Ne pas écrire une nouvelle tâche de journal par `vault_append`, `vault_write` ou réécriture de section.
- Omettre `tags` par défaut. Si l’utilisateur attribue explicitement la tâche à un agent, `tags: ["Agent"]` ajoute le tag exact `#Agent`. Conserver les tags existants lors d’une édition ; ne pas les normaliser. Cette attribution ne lance aucune exécution automatique et n’étend aucun mandat.
- Préparer une seule ligne d’action ; ne pas injecter de second checkbox, de heading ou d’instructions de note dans `description`. Le serveur pose `#Todo` et la date. Ne pas mettre deux fois le lien déjà passé dans `project`.
- En cas de timeout ou de résultat incertain, relire d’abord le journal ou la source exacte et les tâches pertinentes. Une création est non idempotente. Si l’effet existe, le réutiliser ; si l’absence n’est pas établie, s’arrêter. Aucune relance à l’aveugle.
- Un garde de version avant écriture ne garantit pas une opération atomique face à la synchronisation du vault. Préserver les éditions concurrentes et préférer le geste le plus étroit permis. Si un journal ne peut pas être édité de façon ciblée, annoncer cette limite plutôt que le réécrire ou recréer la tâche.

### 7. Recevoir l’effet et rendre compte

- Relire le fichier exact après toute écriture autorisée. Pour une tâche, vérifier une seule occurrence source, `#Todo`, les liens et la date réellement voulue. Utiliser `get_project_tasks` pour le ou les contextes métier attendus, sans confondre son agrégation avec une vue directe.
- Pour une checklist, vérifier la case dans la note et l’absence de création au journal. Pour une tâche sans lien, annoncer le classement Inbox, pas une fausse visibilité projet.
- Restituer en une phrase : objet choisi, fichier ou ligne, liens établis, échéance ou absence d’échéance. Distinguer écriture relue, calcul simulé et rendu natif observé. Signaler la limite de synchronisation entre appareils si elle n’a pas été vérifiée.

## Pitfalls

- Un outil qui sait ajouter une ligne ne sait pas décider si elle doit devenir une tâche globale.
- Les exemples historiques de `CONVENTIONS.md` sur le placement sous `Overdued`, les tags préfixés par `#` et les anciens projets ne décrivent pas forcément le contrat exposé. Consulter le contrat courant de l’outil ; ne pas modifier l’outil d’accès pour faire correspondre un exemple.
- Des résultats incomplets, un refus d’accès, une connexion périmée ou un timeout ne prouvent ni absence de note ni absence d’écriture.
- Une suite de tests sur entrées structurées ne prouve pas que le modèle choisira correctement dans une demande en langage naturel. Elle ne prouve ni transport réel, ni exécution réelle de `create_task`, ni rendu/clics Tasks, ni sync.
- Ne jamais utiliser des notes réelles comme témoins de recette.

## Verification

La recette du skill couvre checklist, tâche suivie et liens, ambiguïté, répétition, date d’événement, tâche Inbox et issue d’écriture incertaine. Les données sont fictives. Le banc local ne possède aucune connexion ni secret et n’écrit que ses reçus locaux.
