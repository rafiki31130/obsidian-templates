---
type: Log
parent: null
date: '[[{{date:YYYY-MM-DD}}]]'
# Contenu : au moins un Topic pertinent ; laisser à trier si aucun sujet réel ne se dégage, sans en inventer.
# parent et relations sont facultatifs ; les champs GTD ne sont pas requis ici.
topic: []
person: null
rating: null
tags: null
---
<%*
// Nommage des pages Log : « YYYY-MM-DD HHhmm - », sans prompt.
// (« : » est interdit dans un nom de fichier, d'où le « h »).
// Exécuté par « Définir le type » (Script_ApplyType) et à la création de page
// (Page-DynHierarchy). Le titre peut ensuite être complété manuellement.
const logFile = tp.config.target_file;
const logTitle = logFile.basename;
const logAt = logTitle.lastIndexOf("@");
const logParent = logAt > -1 ? logTitle.slice(0, logAt).trim() : "";
const logBase = (logAt > -1 ? logTitle.slice(logAt + 1) : logTitle).trim();
if (![logTitle, logBase].some(title => /^\d{4}-\d{2}-\d{2} \d{2}h\d{2} -(?: |$)/.test(title))) {
  // Le parent porté par le titre (« Parent @ … ») est conservé en propriété
  if (logParent) await app.fileManager.processFrontMatter(logFile, fm => { if (!fm.parent) fm.parent = `[[${logParent}]]`; });
  try { await tp.file.rename(`${tp.date.now("YYYY-MM-DD HH[h]mm")} - `); }
  catch (e) { new Notice(`Log : renommage impossible (${e.message})`, 6000); }
}
-%>
