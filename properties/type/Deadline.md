---
type: Deadline
---

## Définition

**Contrainte datée externe** à ne pas manquer (renouvellement, contrôle, paiement…). `Deadline` reste hors GTD, comme `Topic` : ni statut, ni workflow, ni contrôle structurel GTD. Elle peut porter un `gtd_domaine` facultatif pour la relier à un domaine.

Son rattachement utilise `parent` (texte scalaire `"[[Nom exact]]"`) ou `topic`. Sa place dans les pages GTD sera traitée par [[Vues par défaut adaptées à chaque type GTD]] et [[Pages GTD structurées pour leur usage]].

## Caractéristiques

Listée dans `resources/bases/Deadlines.base` (vue *À venir* : échéances dans la fenêtre de préavis). À chaque échéance traitée, avancer `next_due` d'une `recurrence`.

## Propriétés

Template d'application : `templates/type_Deadline.md`.

- `type: Deadline`
- `parent:` texte scalaire facultatif `"[[Nom exact]]"` vers le projet ou le dossier auquel l’échéance se rattache (jamais une liste)
- `gtd_domaine:` lien facultatif vers un domaine, comme pour un Topic
- `next_due:` prochaine échéance (date)
- `recurrence:` périodicité en texte libre (`1 an`, `6 mois`…), vide si unique
- `notice_days:` préavis en jours (30 par défaut) : l'échéance remonte dans `Deadlines.base` quand `next_due` est à moins de `notice_days` jours
- `action:` ce qu'il faut faire à l'échéance
- `topic:` classement transverse facultatif si un `parent` est renseigné. Minimum sous `pages/`, hors archives, hubs et notes techniques : `topic` OU `parent` ; `relations` seul ne suffit pas. Hors `pages/`, ce minimum n’est pas requis ; voir [[r_templates/resources/bases_properties/Commun/topic|topic]]

Corps : aucun (page libre, section Notes).


## Différence avec les autres types

Un **Projet GTD** a un résultat et des actions ; une **Deadline** suit une contrainte datée externe, ponctuelle ou récurrente, sans devenir un objet GTD.
