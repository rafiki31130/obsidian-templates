<%*
// À insérer depuis la note parente (ne pas utiliser « Créer une note à partir d'un modèle »).
const source = tp.config.target_file;
const active = app.workspace.activeEditor;
if (source?.extension !== "md" || !active?.editor || active.file?.path !== source.path) {
  new Notice("Ouvre la note parente en mode édition avant de lancer ce modèle.");
  return tR;
}
const editor = active.editor;
const selection = String(tp.file.selection() ?? "");
const hasSelection = selection.length > 0;
const original = hasSelection ? editor.getValue() : null;
const ranges = hasSelection ? editor.listSelections().map(r => ({ anchor: { ...r.anchor }, head: { ...r.head } })) : [];
const from = hasSelection ? { ...editor.getCursor("from") } : null;
const to = hasSelection ? { ...editor.getCursor("to") } : null;
let child = null;
let outcome = null;
const finish = async () => {
  if (hasSelection) {
    const stillSource = app.workspace.activeEditor?.editor === editor && app.workspace.activeEditor?.file?.path === source.path;
    if (!stillSource || editor.getValue() !== original) {
      if (child) new Notice("La note a été créée. La source ayant changé, le texte sélectionné n’a pas été remplacé.");
      return;
    }
    if (!outcome) { editor.setSelections(ranges); return; }
    const offset = editor.posToOffset(from);
    editor.replaceRange(outcome, from, to);
    editor.setCursor(editor.offsetToPos(offset + outcome.length));
  }
  if (!child) return;
  try {
    await app.workspace.getLeaf(false).openFile(child, { state: { mode: "source" } });
    app.commands.executeCommandById("templater-obsidian:jump-to-next-cursor-location");
  } catch (error) {
    new Notice(`La note a été créée, mais n’a pas pu être ouverte : ${error.message}`);
  }
};
// L'insertion Templater vide ne doit jamais effacer la sélection, même en cas d'annulation.
if (hasSelection) {
  editor.setCursor(to);
  tp.hooks.on_all_templates_executed(finish);
} else if (editor.somethingSelected()) editor.setCursor(editor.getCursor("to"));

if (hasSelection && (ranges.length !== 1 || selection.includes("<" + "%") || selection.includes("%" + ">"))) {
  new Notice("Choisis une seule sélection de texte, sans marqueurs Templater.");
  return tR;
}
let title = hasSelection
  ? selection.replace(/[\x00-\x1f\x7f\\/:*?"<>|#^\[\]]/g, " ").replace(/\s+/g, " ").trim().replace(/[. ]+$/, "")
  : (await tp.system.prompt("Titre de la page enfant"))?.trim();
if (hasSelection && /^(?:CON|PRN|AUX|NUL|COM[1-9]|LPT[1-9])(?:\.|$)/i.test(title)) {
  new Notice("Ce nom est réservé sur certains systèmes. Le texte source est conservé.");
  return tR;
}
if (!title) return tR;
if (/[\x00-\x1f\\/:*?"<>|#^\[\]]/.test(title) || title.endsWith(".")) {
  new Notice("Le titre doit être un nom de note valide, sans chemin.");
  return tR;
}

const sibling = name => app.vault.getFileByPath(tp.config.template_file.path.replace(/[^/]+$/, name));
const selector = sibling("Inline-ChoosePageType.md");
const layout = sibling("Page-DynHierarchy.md");
if (!selector || !layout) {
  new Notice("Modèles manquants : Inline-ChoosePageType ou Page-DynHierarchy.");
  return tR;
}
const typePath = (await tp.file.include(selector)).trim();
// Échap au type annule tout, avec ou sans sélection ; le hook restaure la sélection.
if (!typePath) return tR;
const type = typePath ? app.vault.getFileByPath(typePath)?.basename : null;
const gtdPrefixes = {
  "type_GTD-RaisonDetre": "RE-",
  "type_GTD-Vision": "V-",
  "type_GTD-Domaine": "D-",
  "type_GTD-Objectif": "O-",
  "type_GTD-Projet": "P-",
  "type_GTD-ProjetMonolithe": "P-",
  "type_GTD-Etape": "E-",
};
// Respecter tout préfixe majuscule existant, même différent de celui du type choisi.
if (gtdPrefixes[type] && !/^[A-Z]+-/.test(title)) title = gtdPrefixes[type] + title;
// Créer directement sous le nom final : le type n'a pas à renommer une note déjà créée.
if (["type_Log", "type_Meeting", "type_Decision"].includes(type) && !/^\d{4}-\d{2}-\d{2} \d{2}h\d{2} -(?: |$)/.test(title)) {
  title = `${tp.date.now("YYYY-MM-DD HH[h]mm")} - ${title}`;
}

if (hasSelection && app.vault.getMarkdownFiles().some(file => file.basename.toLocaleLowerCase("fr") === title.toLocaleLowerCase("fr"))) {
  new Notice("Une note de ce nom existe déjà. Le texte source est conservé.");
  return tR;
}

// Parent GTD : quand source et enfant sont des types GTD d'un couple prévu, la propriété GTD
// correspondante de l'enfant reçoit le lien vers la source (Page-DynHierarchy l'écrit en liste).
const gtdParents = {
  "GTD-Etape": { "GTD-Projet": "gtd_projet", "GTD-ProjetMonolithe": "gtd_projet" },
  "GTD-Projet": { "GTD-Objectif": "gtd_objectif", "GTD-Domaine": "gtd_domaine" },
  "GTD-ProjetMonolithe": { "GTD-Objectif": "gtd_objectif", "GTD-Domaine": "gtd_domaine" },
  "GTD-Objectif": { "GTD-Vision": "gtd_vision", "GTD-Domaine": "gtd_domaine" },
  "GTD-Domaine": { "GTD-Vision": "gtd_vision", "GTD-RaisonDetre": "gtd_raison_detre" },
  "GTD-Vision": { "GTD-RaisonDetre": "gtd_raison_detre" },
  "GTD-Routine": { "GTD-Domaine": "gtd_domaine" },
  "GTD-Tache": { "GTD-Projet": "gtd_projet", "GTD-ProjetMonolithe": "gtd_projet", "GTD-Etape": "gtd_etape", "GTD-Domaine": "gtd_domaine", "GTD-Routine": "gtd_routine" },
};
const sourceType = app.metadataCache?.getFileCache?.(source)?.frontmatter?.type;
const gtdProperty = typeof sourceType === "string" && type ? gtdParents[type.replace(/^type_/, "")]?.[sourceType] : null;
const gtdParent = gtdProperty ? { property: gtdProperty, link: `[[${source.basename}]]` } : undefined;

// Passage de données au moteur du modèle enfant, sans délimiteur Templater dans le JSON.
const context = JSON.stringify({ parent: `[[${source.name}]]`, typePath, gtdParent })
  .replace(/</g, "\\u003c").replace(/>/g, "\\u003e");
const bootstrap = "<" + `%* const childPageContext = ${context}; %` + ">";
try {
  const layoutSource = await app.vault.read(layout);
  if (hasSelection && (app.workspace.activeEditor?.editor !== editor || app.workspace.activeEditor?.file?.path !== source.path || editor.getValue() !== original)) {
    new Notice("La source a changé pendant la préparation. Relance la commande depuis la bonne sélection.");
    return tR;
  }
  child = await tp.file.create_new(bootstrap + layoutSource, title, false);
  if (child) {
    if (hasSelection) outcome = app.fileManager.generateMarkdownLink(child, source.path);
    else tp.hooks.on_all_templates_executed(finish);
  }
} catch (error) {
  new Notice(child
    ? "La note a été créée, mais le lien n’a pas pu être préparé. Le texte source est conservé."
    : `La création n’a pas abouti (${error.message}). Le texte source est conservé.`);
}
-%>
