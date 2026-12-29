<%*
const title = tp.file.title;
// Le lanceur enfant passe ce contexte dans le même rendu, sans état global.
const child = typeof childPageContext === "undefined" ? null : childPageContext;
const parentTitle = !child && title.includes("@") ? title.slice(0, title.lastIndexOf("@")).trim() : "";
const parent = child?.parent ?? (parentTitle ? `[[${parentTitle}]]` : null);

// Le lanceur a déjà demandé le type ; le parcours standard conserve le même sélecteur.
let identityParent = null; // texte scalaire ; un parent réel de création reste prioritaire
let typeName = "";
const typedViews = ["GTD-RaisonDetre", "GTD-Vision", "GTD-Domaine", "GTD-Objectif", "GTD-Projet", "GTD-ProjetMonolithe", "GTD-Etape", "GTD-Routine", "GTD-Tache", "Topic"];
let typeProps = [];   // lignes de frontmatter issues du template type_*
let typeBody = "";    // éventuel contenu hors frontmatter du template type_*
let typePath = child?.typePath ?? "";
if (!child) {
  const selectorPath = tp.config.template_file.path.replace(/[^/]+$/, "Inline-ChoosePageType.md");
  const selector = app.vault.getFileByPath(selectorPath);
  if (selector) typePath = (await tp.file.include(selector)).trim();
  else new Notice("Modèle manquant : Inline-ChoosePageType.");
}
const chosen = typePath ? app.vault.getFileByPath(typePath) : null;
if (chosen) {
  // Rendu Templater du type_*, puis résolution de la syntaxe du plugin « Modèles ».
  const now = window.moment();
  const raw = (await tp.file.include(chosen))
    .replace(/{{\s*date(?::([^}]+))?\s*}}/g, (_, f) => now.format(f || "YYYY-MM-DD"))
    .replace(/{{\s*time(?::([^}]+))?\s*}}/g, (_, f) => now.format(f || "HH:mm"))
    .replace(/{{\s*title\s*}}/g, () => title);
  const fm = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (fm) {
    const parentBlock = /^parent:[^\r\n]*(?:\r?\n(?:[ \t]+[^\r\n]*|-[ \t]+[^\r\n]*))*/m;
    let properties = fm[1];
    const parsedProperties = tp.obsidian.parseYaml(properties) ?? {};
    typeName = parsedProperties.type ?? "";
    if (/^type:\s*["']?GTD-(RaisonDetre|Vision|Domaine|Objectif|Projet|ProjetMonolithe|Etape|Routine)["']?\s*$/m.test(properties)) {
      const templateParent = parsedProperties.parent;
      if (Array.isArray(templateParent) && templateParent.length > 1) {
        new Notice("Le modèle contient plusieurs parents : choisir un parent texte avant création.");
        return;
      }
      identityParent = parent ?? (Array.isArray(templateParent) ? templateParent[0] : templateParent) ?? `[[${title}]]`;
      properties = properties.replace(parentBlock, "");
    } else if (parent) properties = properties.replace(parentBlock, "");
    // Parent GTD transmis par le lanceur : ajout dans la propriété visée, en liste, sans retirer
    // l'auto-lien ni les valeurs du modèle et sans doublon.
    const gtdParent = child?.gtdParent;
    if (/^gtd_[a-z_]+$/.test(gtdParent?.property ?? "") && typeof gtdParent.link === "string") {
      const key = gtdParent.property;
      const current = parsedProperties[key];
      const values = (Array.isArray(current) ? current : [current]).filter(v => typeof v === "string" && v.trim() !== "");
      if (!values.includes(gtdParent.link)) values.push(gtdParent.link);
      const block = new RegExp(`^${key}:[^\\r\\n]*(?:\\r?\\n(?:[ \\t]+[^\\r\\n]*|-[ \\t]+[^\\r\\n]*))*`, "m");
      const lines = `${key}:\n${values.map(v => `  - ${JSON.stringify(v)}`).join("\n")}`;
      properties = block.test(properties) ? properties.replace(block, () => lines) : `${properties}\n${lines}`;
    }
    typeProps = properties.split(/\r?\n/).filter(l => l.trim() !== "");
    typeBody = raw.slice(fm[0].length);
  } else {
    typeBody = raw;
  }
}

// --- Frontmatter unique : parent + propriétés du type ---
const hdFence = "---";
const props = [];
if (identityParent) props.push(`parent: ${JSON.stringify(identityParent)}`);
else if (parent) props.push(`parent: ${JSON.stringify(parent)}`);
props.push(...typeProps);

if (props.length > 0) {
  tR += `${hdFence}\n${props.join("\n")}\n${hdFence}\n`;
}

// --- Corps du type : placé en bas de page (après les blocs dynamiques, avant « ## Notes »).
// Curseur sous le premier titre à remplir du corps (en fin de ligne si c'est une amorce
// de liste comme « - », « 1. » ou « - Email : ») ; les titres suivis d'une intégration
// (![[Vue.base#…]]) sont sautés. À défaut, curseur sous « ## Notes ».
const cursor = tp.file.cursor();
let bodyOut = typeBody.replace(/^(?:[ \t]*\n)+/, "").replace(/(?:\n[ \t]*)+$/, "");
let cursorPlaced = false;
if (bodyOut) {
  const lines = bodyOut.split("\n");
  const i = lines.findIndex((l, k) => /^#{2,6} /.test(l) && !/^!\[\[/.test(lines[k + 1] ?? ""));
  if (i !== -1) {
    const next = lines[i + 1];
    if (next !== undefined && /^\s*(?:[-*]|\d+\.)(?: \[ \])?(?: [^:]*:)?\s*$/.test(next)) {
      lines[i + 1] = next.replace(/\s*$/, " ") + cursor;
    } else {
      lines.splice(i + 1, 0, cursor);
    }
    cursorPlaced = true;
  }
  bodyOut = lines.join("\n") + "\n\n";
}
// Les dix modèles GTD/Topic portent leur propre socle. Le repli pour les
// autres types intègre la vue de base, sans ajouter de seconde liste existante.
const hasTaskView = /GTD\.Taches\.base|r_templates\/scripts\/related-tasks/.test(typeBody);
const taskFallback = !typedViews.includes(typeName) && !hasTaskView
  ? '> [!success]+ Tâches liées\n> ![[GTD.Taches.base#Tâches de la page]]\n\n'
  : "";
const hasNotes = /^## Notes(?: et artéfacts)?\s*$/m.test(bodyOut);
const pageTail = bodyOut + (hasNotes ? "" : "## Notes\n\n") + (cursorPlaced ? "" : cursor);

%>
`button-applytype` `button-archive` `button-addjournal`

<%* tR += taskFallback + pageTail; if (!child) app.workspace.activeLeaf.view.editor.focus(); -%>
