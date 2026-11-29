
Classe une note ou une information sous un ou plusieurs sujets documentaires (`type: Topic`), eux-mêmes rattachés à un domaine GTD par `gtd_domaine`.

## Type et rôle

- Propriété : `topic`.
- Type attendu : **Liste de liens**.
- Schéma : [[r_templates/resources/bases_properties/Commun/Commun|Commun]], utilisé aussi par le modèle GTD étendu.
- Définition du Topic : [[r_templates/properties/type/Topic|Topic]].

La propriété existante est conservée ; aucun `gtd_topic` n'est créé. Sur la fiche Topic, elle contient l'auto-lien et, si nécessaire, ses Topics parents. Sur une note documentaire, elle identifie les sujets auxquels cette information est utile. Elle n'est ni un lien projet ni une dépendance.

## Saisie

Les anciens liens vers des domaines sont préservés pour compatibilité ; privilégier un Topic identifié pour les nouvelles notes documentaires. Un Topic doit lui-même avoir un `gtd_domaine` valide. Ne pas inventer le domaine ni supprimer automatiquement une note sans Topic : décider de son utilité ou du classement encore manquant.

Les valeurs personnelles restent dans les notes, pas dans le catalogue des propriétés.
