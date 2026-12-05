---
type: Hub
---

## Définition

Le type exact `Hub` est réservé aux **pages de dossiers de bases** : notes d'accueil d'une collection, affichant la base correspondante. Ce n'est plus un type générique de navigation.

## Périmètre

- Notes de dossier : `bases/<Collection>/<Collection>.md`.
- Modèles de ces notes : `r_templates/resources/bases_folders/<Collection>/<Collection>.md`.
- Modèle générique conservé sous son nom historique : `r_templates/templates/type_Hub.md` ; il produit `type: Hub` et `![[{{title}}.base]]`.
- Ne pas appliquer ce type à une fiche métier, un projet, un domaine, un Topic, une note de documentation ou une simple page de liens.
- Les noms et corps des pages de dossier existantes restent conservés, notamment la vue précise intégrée.

## Inbox

Les hubs sont exclus globalement de toutes les vues de `GTD.Inbox.base`, y compris la candidate. La valeur historique `Hub` est également exclue par compatibilité, mais les nouvelles notes utilisent `Hub`.

Décision : https://discord.com/channels/1570093649499525302/1575236812933169245/1576583577544429661
