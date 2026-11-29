---
type: Topic
---

## Définition

Un **Topic** est un sujet transversal qui organise les notes de contenu de tout type, y compris GTD. Il est hors du modèle d’action GTD et ne porte ni workflow, ni statut d’action, ni charge de travail.

La propriété commune [[r_templates/resources/bases_properties/Commun/topic|topic]] classe les notes par sujet. Sous `pages/`, hors archives, hubs et notes techniques, le rattachement minimum est **`topic` OU `parent` renseigné**. Une note avec un parent n’a pas besoin d’un Topic additionnel. **`relations` seul ne satisfait pas ce critère.** Hors `pages/`, notamment dans `fleeting/`, `bases/`, `briefings/` et `journals/`, cette obligation de rattachement minimum ne s’applique pas. Ne pas inventer un Topic pour une note déjà reliée par `parent`.

## Organisation

Chaque domaine est systématiquement aussi un Topic : sa fiche garde l’unique `type: GTD-Domaine` et porte son propre lien dans `topic`, en conservant les autres Topics. Ce rôle transversal est légitime, pas seulement une compatibilité historique. Ne pas créer une seconde fiche ou ajouter un second type pour le matérialiser.

Le type `Topic` reste indépendant et hors GTD. L’identité thématique systématique des domaines ne transforme pas tous les Topics en objets GTD et n’élargit pas le signalement d’absence de Topic hors `pages/`.

- `parent` est un lien direct facultatif, vers un autre Topic ou une autre note pertinente, sans imposer de chaîne GTD.
- Le domaine d’un Topic est facultatif. Un `gtd_domaine` existant est conservé mais n’est pas exigé ; son absence n’est pas une anomalie GTD.
- Le champ `topic` contient l’auto-lien d’identité et peut conserver les Topics parents utiles aux vues. Cet auto-topic n’est pas un rattachement à un domaine.
- Les autres parents et liens utiles sont préservés. Ne pas dupliquer ou convertir une fiche de domaine pour satisfaire le classement.

## Modèle et vues

Modèle existant : `r_templates/templates/type_Topic.md`. Aucun renommage en modèle GTD n’est nécessaire.

- `type: Topic`
- `topic:` auto-lien, avec les autres Topics utiles conservés.
- `parent:` direct, facultatif.
- `gtd_domaine:` facultatif, lorsqu’il existe et reste pertinent.

Le corps conserve les vues `Relations.base` et `Deadlines.base#Topic`. Le fichier [[GTD.Topics.base]] conserve son chemin historique uniquement : sa collection de Topics est hors GTD. Une vue intitulée « Sans domaine » est exploratoire, pas un contrôle d’incomplétude.

## Différence avec GTD et les hubs

Un domaine GTD est une responsabilité durable ; un projet produit un résultat et une routine entretient un niveau. Un Topic organise des connaissances ou un thème transversal : il ne compte ni au Sprint, ni dans la charge, ni comme engagement actif d’un domaine. Le type `hub` reste réservé aux accueils des dossiers de bases.

Décision actuelle de Christian, 29 novembre 2026 : https://discord.com/channels/1570093649499525302/1575236812933169245/1576601081838829621

Précision de portée, 29 novembre 2026 : https://discord.com/channels/1570093649499525302/1575236812933169245/1576611348895371355

Décision sur le rôle des domaines, 29 novembre 2026 : https://discord.com/channels/1570093649499525302/1575236812933169245/1576614789067571321

Dernière décision de rattachement, 29 novembre 2026 : https://discord.com/channels/1570093649499525302/1575236812933169245/1576615690066989251
