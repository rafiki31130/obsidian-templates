<%*
// Include commun à type_Log, type_Meeting et type_Decision : « YYYY-MM-DD HHhmm - », sans prompt.
// Appelé par tp.file.include depuis type_Log, type_Meeting et type_Decision, APRÈS le frontmatter.
// Ne jamais écrire de balise fermante de Templater dans un commentaire de ce bloc.
// (« : » est interdit dans un nom de fichier, d'où le « h » : format Templater HH[h]mm.)
// Le titre peut ensuite être complété manuellement.
const tsFile = tp.config.target_file;
const tsTitle = tsFile.basename;
const tsAt = tsTitle.lastIndexOf("@");
const tsParent = tsAt > -1 ? tsTitle.slice(0, tsAt).trim() : "";
const tsBase = (tsAt > -1 ? tsTitle.slice(tsAt + 1) : tsTitle).trim();
// Déjà horodaté : titre complet ou partie après « @ ». Le suffixe peut être vide
// (trim() retire l'espace final), d'où « -(?: |$) ».
if (![tsTitle, tsBase].some(title => /^\d{4}-\d{2}-\d{2} \d{2}h\d{2} -(?: |$)/.test(title))) {
  // Le parent porté par le titre (« Parent @ … ») est conservé en propriété
  if (tsParent) await app.fileManager.processFrontMatter(tsFile, fm => { if (!fm.parent) fm.parent = `[[${tsParent}]]`; });
  try { await tp.file.rename(`${tp.date.now("YYYY-MM-DD HH[h]mm")} - `); }
  catch (e) { new Notice(`Renommage horodaté impossible (${e.message})`, 6000); }
}
-%>