
Classe toute note de contenu sous un ou plusieurs sujets transversaux : fiches de type `Topic` ou domaines de type `GTD-Domaine` jouant aussi ce rôle. La propriété commune `topic` reste distincte du formalisme GTD.

Chaque domaine est systématiquement aussi un Topic : sa fiche garde l’unique `type: GTD-Domaine` et porte son propre lien dans `topic`, en conservant les autres Topics. Ce rôle transversal est légitime, pas seulement une compatibilité historique. Ne pas créer une seconde fiche ou ajouter un second type pour le matérialiser.

Le type `Topic` reste indépendant et hors GTD. L’identité thématique systématique des domaines ne transforme pas tous les Topics en objets GTD et n’élargit pas le signalement d’absence de Topic hors `pages/`.

## Type et rôle

- Propriété canonique : `topic`.
- Type attendu : **Liste de liens**.
- Schéma : [[r_templates/resources/bases_properties/Commun/Commun|Commun]].
- Définition : [[r_templates/properties/type/Topic|Topic]].

Le classement thématique traverse les types de notes, y compris les huit types GTD. Ce n’est ni une action, ni un rattachement métier GTD, ni une dépendance. `parent` désigne un parent direct ; `relations` relie librement des notes. Ces champs ne remplacent pas `topic`.

## Saisie et tri

Sous `pages/`, hors archives, hubs et notes techniques, le rattachement minimum est **`topic` OU `parent` renseigné**. Une note avec un parent n’a pas besoin d’un Topic additionnel. **`relations` seul ne satisfait pas ce critère.** Hors `pages/`, notamment dans `fleeting/`, `bases/`, `briefings/` et `journals/`, cette obligation de rattachement minimum ne s’applique pas. Une note du périmètre ne reste à trier pour ce critère que si `topic` et `parent` sont tous deux absents. Ne pas inventer de rattachement ni en déduire une suppression.

Les contrôles structurels GTD restent indépendants : un objet GTD dans `bases/` reste contrôlé pour son ascendant et ses propriétés GTD attendues. L’auto-parent GTD remplit la présence du rattachement minimum générique, mais ne valide jamais un ascendant GTD structurel. Domaine → `gtd_vision` OU `gtd_raison_detre` reste notamment inchangé.

Sur une fiche `Topic`, `topic` contient l’auto-lien et peut conserver les Topics parents utiles aux vues. L’auto-topic n’est pas un rattachement à un domaine. Le domaine d’un Topic est facultatif : un `parent` direct peut suffire à l’organiser ; un `gtd_domaine` existant est préservé et reste facultatif.

## Préservation

Restaurer la clé `topic` en préservant les valeurs et l’union des liens si les deux clés coexistent. Conserver les liens vers les domaines : ce sont des Topics légitimes tout en gardant leur type unique `GTD-Domaine`. Leur auto-topic est systématique ; ne pas inventer d’autres affectations. Les notes ordinaires gardent leurs anciens liens `gtd_*` ; aucune migration destructive ni règle de multirattachement GTD ne leur est imposée.

Les valeurs personnelles restent dans les notes de données, pas dans ce catalogue.

Décision actuelle de Christian, 29 novembre 2026 : https://discord.com/channels/1570093649499525302/1575236812933169245/1576601081838829621

Précision de portée, 29 novembre 2026 : https://discord.com/channels/1570093649499525302/1575236812933169245/1576611348895371355

Décision sur le rôle des domaines, 29 novembre 2026 : https://discord.com/channels/1570093649499525302/1575236812933169245/1576614789067571321

Dernière décision de rattachement, 29 novembre 2026 : https://discord.com/channels/1570093649499525302/1575236812933169245/1576615690066989251
