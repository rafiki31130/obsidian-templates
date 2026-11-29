---
type: Meeting
parent:
date: "[[{{date:YYYY-MM-DD}}]]"
# Sous pages/ : renseigner topic OU parent ; ni l’un ni l’autre => à trier. Hors pages/, aucun des deux n’est requis.
# relations est facultatif et ne satisfait pas ce minimum ; les champs GTD ne sont pas requis ici.
topic: []
person:
rating:
tags:
---
<%*
// Même nommage que Log : « YYYY-MM-DD HHhmm - », sans prompt.
// Le titre peut ensuite être complété manuellement.
const meetingFile = tp.config.target_file;
const meetingTitle = meetingFile.basename;
const meetingAt = meetingTitle.lastIndexOf("@");
const meetingParent = meetingAt > -1 ? meetingTitle.slice(0, meetingAt).trim() : "";
const meetingBase = (meetingAt > -1 ? meetingTitle.slice(meetingAt + 1) : meetingTitle).trim();
if (![meetingTitle, meetingBase].some(title => /^\d{4}-\d{2}-\d{2} \d{2}h\d{2} -(?: |$)/.test(title))) {
  // Le parent porté par le titre (« Parent @ … ») est conservé en propriété
  if (meetingParent) await app.fileManager.processFrontMatter(meetingFile, fm => { if (!fm.parent) fm.parent = `[[${meetingParent}]]`; });
  try { await tp.file.rename(`${tp.date.now("YYYY-MM-DD HH[h]mm")} - `); }
  catch (e) { new Notice(`Meeting : renommage impossible (${e.message})`, 6000); }
}
-%>

## Ordre du jour


## Échanges


## Décisions


## Actions
- [ ] 
