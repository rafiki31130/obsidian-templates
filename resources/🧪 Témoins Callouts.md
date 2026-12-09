---
type: Reference
---
## Notes & Résumés

> [!note] Note
> Ceci est un bloc **note**.

> [!abstract] Abstract
> Ceci est un bloc **abstract** (alias : summary, tldr).

## Informations & Conseils

> [!info] Info
> Ceci est un bloc **info**.

> [!tip] Tip
> Ceci est un bloc **tip** (alias : hint, important).

> [!success] Succès
> Ceci est un bloc **success** (alias : check, done).

## Questions & Aide

> [!question] Question
> Ceci est un bloc **question** (alias : help, faq).

## Avertissements & Problèmes

> [!warning] Warning
> Ceci est un bloc **warning** (alias : caution, attention).

> [!failure] Failure
> Ceci est un bloc **failure** (alias : fail, missing).

> [!danger] Danger
> Ceci est un bloc **danger** (alias : error).

> [!bug] Bug
> Ceci est un bloc **bug**.

## Exemples & Citations

> [!example] Exemple
> Ceci est un bloc **example**.

> [!quote] Citation
> Ceci est un bloc **quote** (alias : cite).

---

## Démonstration repliable

> [!note]- Note repliée par défaut
> Le contenu est masqué tant qu’on n’a pas cliqué.
> Ce ci est rendu possible grâce à la syntaxe `[!<Callout>]-`

> [!tip]+ Astuce ouverte par défaut
> Ici le contenu est affiché directement.
> Ce ci est rendu possible grâce à la syntaxe `[!<Callout>]+`




###### Related tasks
```dataview
TASK
FROM ""
WHERE !completed
FLATTEN choice(length(outlinks) > 0, outlinks, list(null)) AS l
FLATTEN choice(parent, default(parent.file.name, parent), null) AS parentRaw
FLATTEN regexreplace(string(this.file.name), "\s*@\s*", "@") AS curN
FLATTEN regexreplace(string(file.name), "\s*@\s*", "@") AS fileN
FLATTEN choice(parentRaw, regexreplace(string(parentRaw), "\s*@\s*", "@"), null) AS parentN
FLATTEN choice(l, regexreplace(string(l.file.name), "\s*@\s*", "@"), null) AS linkN
FLATTEN choice(
  (l AND (linkN = curN OR startswith(linkN, curN))),
  "[[" + file.name + "]]",
  null
) AS key
WHERE key
GROUP BY key
SORT ASCENDING
```

