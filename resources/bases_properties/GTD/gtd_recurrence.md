
Fréquence de répétition d’une routine, au format RRULE.

## Type et rôle

- Propriété : `gtd_recurrence`.
- Type attendu : **Texte**.
- Schéma : [[r_templates/resources/bases_properties/GTD/GTD|GTD]].

Utilisée par : `GTD.Routines`.

## Saisie

Format iCalendar, par exemple `FREQ=WEEKLY;BYDAY=MO` ou `FREQ=DAILY;INTERVAL=2`. Une routine sans `gtd_recurrence` n’est pas répétée. Les anciennes tâches récurrentes `🔁` restent lues jusqu’à leur migration.
