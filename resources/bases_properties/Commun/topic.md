
Classe toute note de contenu sous un ou plusieurs sujets transversaux de type `Topic`, hors du schéma GTD.

## Type et rôle

- Propriété canonique : `topic`.
- Type attendu : **Liste de liens**.
- Schéma : [[r_templates/resources/bases_properties/Commun/Commun|Commun]].
- Définition : [[r_templates/properties/type/Topic|Topic]].

Le classement thématique traverse les types de notes, y compris les huit types GTD. Ce n’est ni une action, ni un rattachement métier GTD, ni une dépendance. `parent` désigne un parent direct ; `relations` relie librement des notes. Ces champs ne remplacent pas `topic`.

## Saisie et tri

L’obligation d’au moins un `topic` concerne uniquement les notes de contenu sous `pages/`, hors archives, hubs et notes techniques. Hors `pages/`, notamment dans `fleeting/`, `bases/`, `briefings/` et `journals/`, `topic` est facultatif ; son absence ne doit pas être signalée. Une note de contenu sous `pages/` sans Topic reste à trier, même avec un parent, des relations ou des liens GTD. Ne pas inventer de Topic pour la faire sortir de l’Inbox et ne pas en déduire une suppression.

Les contrôles structurels GTD sont indépendants de ce périmètre thématique : un objet GTD dans `bases/` reste contrôlé pour son ascendant et ses propriétés GTD attendues, même si `topic` y est facultatif.

Sur une fiche `Topic`, `topic` contient l’auto-lien et peut conserver les Topics parents utiles aux vues. L’auto-topic n’est pas un rattachement à un domaine. Le domaine d’un Topic est facultatif : un `parent` direct peut suffire à l’organiser ; un `gtd_domaine` existant est préservé et reste facultatif.

## Préservation

Restaurer la clé `topic` en préservant les valeurs et l’union des liens si les deux clés coexistent. Conserver les cibles historiques vers un domaine sans transformer celui-ci en Topic et sans inventer de nouvelle affectation. Les notes ordinaires gardent leurs anciens liens `gtd_*` ; aucune migration destructive ni règle de multirattachement GTD ne leur est imposée.

Les valeurs personnelles restent dans les notes de données, pas dans ce catalogue.

Décision actuelle de Christian, 29 novembre 2026 : https://discord.com/channels/1570093649499525302/1575236812933169245/1576601081838829621

Précision de portée, 29 novembre 2026 : https://discord.com/channels/1570093649499525302/1575236812933169245/1576611348895371355
