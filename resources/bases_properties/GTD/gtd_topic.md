
Classe une note ou une information sous un ou plusieurs sujets documentaires (`GTD-Topic`), eux-mêmes rattachés à un domaine GTD par `gtd_domaine`.

## Type et rôle

- Propriété canonique : `gtd_topic`.
- Type attendu : **Liste de liens**.
- Schéma : [[r_templates/resources/bases_properties/GTD/GTD|GTD]], partagé avec les notes des autres familles.
- Définition du Topic : [[r_templates/resources/bases_properties/GTD/type/GTD-Topic|GTD-Topic]].

Ce champ fournit un contexte documentaire. Il est indépendant des rattachements métier `gtd_projet`, `gtd_objectif`, `gtd_domaine`, `gtd_vision`, `gtd_raison_detre` et `gtd_routine` : il peut coexister avec eux sans constituer un multirattachement métier. Ce n'est ni un lien projet ni une dépendance.

Sur une fiche `GTD-Topic`, il contient l'auto-lien et, si nécessaire, les Topics parents. Cet auto-lien ne remplace pas le domaine explicite obligatoire du Topic. Sur une autre note, il indique à quels sujets l'information est utile. Les Topics enfants et leurs Topics parents peuvent être conservés pour les vues de chaque niveau.

## Saisie et migration

Nommage aligné le 29 novembre 2026 sur décision de Christian. La clé est `gtd_topic` dans les fiches, modèles, exemples et requêtes. Sa définition n'est plus dans le schéma Commun.

Les cibles historiques vers des fiches `GTD-Domaine` sont préservées : migrer la clé ne change ni ne supprime ces liens et ne transforme pas un domaine en Topic. Pour les nouvelles notes documentaires, privilégier un Topic identifié. Chaque `GTD-Topic` doit lui-même avoir un `gtd_domaine` valide ; ne pas inventer le domaine.

Ne pas supprimer automatiquement une information sans Topic : revoir son utilité ou le classement encore manquant. Les valeurs personnelles restent dans les notes, pas dans le catalogue des propriétés.

## Inbox

Les vues normales conservent leurs règles par type. La vue « À trier candidate » sélectionne l'absence simultanée des sept champs de contexte ou rattachement : `gtd_projet`, `gtd_objectif`, `gtd_domaine`, `gtd_vision`, `gtd_raison_detre`, `gtd_routine`, `gtd_topic`. Un seul de ces champs rempli suffit à en sortir ; cette sélection exploratoire ne fait pas de `gtd_topic` un rattachement métier.
