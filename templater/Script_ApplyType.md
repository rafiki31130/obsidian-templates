<%*
// Dossier des templates : celui du plugin de base « Modèles » (Templates),
// d'où les type_* sont insérés ("" = non configuré → tout le vault)
const tplRoot = String(
  app.internalPlugins?.getPluginById?.("templates")?.instance?.options?.folder
  ?? app.internalPlugins?.plugins?.templates?.instance?.options?.folder
  ?? ""
).trim().replace(/^\/+|\/+$/g, "");
const typeFiles = app.vault
  .getMarkdownFiles()
  .filter(f => f.basename.startsWith("type_") && (tplRoot === "" || f.path.startsWith(tplRoot + "/")))
  .sort((a, b) => a.basename.localeCompare(b.basename));

if (typeFiles.length === 0) {
  new Notice(`Aucun template type_* trouvé dans ${tplRoot || "le vault"}`);
  return;
}

const labels = typeFiles.map(f => f.basename.replace(/^type_Props-/, "").replace(/^type_/, ""));
const chosen = await tp.system.suggester(labels, typeFiles, false, "Quel type appliquer ?");
if (!chosen) return;

// Le template est rendu par Templater (un type_* peut contenir du code Templater,
// ex. type_Log qui renomme la page), puis la syntaxe du plugin « Modèles »
// ({{date}}, {{time}}, {{title}}), que Templater n'interprète pas, est résolue ici.
let content = await tp.file.include(chosen);
const now = window.moment();
content = content
  .replace(/{{\s*date(?::([^}]+))?\s*}}/g, (_, f) => now.format(f || "YYYY-MM-DD"))
  .replace(/{{\s*time(?::([^}]+))?\s*}}/g, (_, f) => now.format(f || "HH:mm"))
  .replace(/{{\s*title\s*}}/g, () => tp.file.title);

// Séparation frontmatter / corps du template
const fmMatch = content.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
const body = fmMatch ? content.slice(fmMatch[0].length) : content;
const target = tp.config.target_file ?? app.workspace.getActiveFile();
const before = await app.vault.read(target);
const beforeFm = before.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
const beforeProps = beforeFm ? (tp.obsidian.parseYaml(beforeFm[1]) ?? {}) : {};
const beforeBody = beforeFm ? before.slice(beforeFm[0].length) : before;
let preserveTypedBody = false;

// Fusion des propriétés dans le frontmatter de la page courante.
// Un `---` inséré au curseur ne serait pas un frontmatter : on passe par processFrontMatter.
//  - clé absente            → ajoutée
//  - clé présente mais vide → remplie par la valeur du template
//  - clé présente et remplie → conservée (listes : union des valeurs)
if (fmMatch) {
  const tplProps = tp.obsidian.parseYaml(fmMatch[1]) ?? {};
  const gtd = ["GTD-RaisonDetre","GTD-Vision","GTD-Domaine","GTD-Objectif","GTD-Projet","GTD-ProjetMonolithe","GTD-Etape","GTD-Routine"].includes(tplProps.type);
  const array = v => v == null || v === "" ? [] : Array.isArray(v) ? v : [v];
  const isEmpty = v => v == null || v === "" || (Array.isArray(v) && v.length === 0);
  const parents = array(beforeProps.parent).filter(value => value != null && value !== "");
  const templateParents = array(tplProps.parent).filter(value => value != null && value !== "");
  if (parents.length > 1 || templateParents.length > 1) {
    new Notice("Plusieurs parents existent : choisir un parent texte avant d'appliquer le type. Aucun changement effectué.");
    return;
  }
  // Réappliquer un type n'est pas une migration des vues d'une fiche existante.
  preserveTypedBody = (gtd || tplProps.type === "Topic") && beforeProps.type === tplProps.type && beforeBody.trim() !== "";
  await app.fileManager.processFrontMatter(target, fm => {
    // Un parent réel reste prioritaire. Normaliser seulement une ancienne liste singleton.
    if (gtd || "parent" in fm || "parent" in tplProps) {
      const currentParents = array(fm.parent).filter(value => value != null && value !== "");
      if (currentParents.length > 1) throw new Error("Plusieurs parents : application interrompue sans choix arbitraire.");
      fm.parent = currentParents[0] ?? templateParents[0] ?? (gtd ? `[[${tp.file.title}]]` : null);
    }
    for (const [k, v] of Object.entries(tplProps)) {
      if (k === "parent") continue;
      if (!(k in fm) || isEmpty(fm[k])) {
        fm[k] = v;
      } else if (Array.isArray(fm[k]) && Array.isArray(v)) {
        for (const item of v) if (!fm[k].includes(item)) fm[k].push(item);
      }
    }
  });
}

// Corps : ajouté en fin de page, dans le fichier, après le frontmatter fusionné.
// Ne pas l'insérer au curseur (tR) : dans une page neuve le curseur est en position 0,
// et le corps se retrouvait AVANT le frontmatter que processFrontMatter vient d'écrire.
// Rien n'est ajouté si le corps est déjà présent dans la page.
const bodyText = body.replace(/^(?:[ \t]*\r?\n)+/, "").replace(/\s+$/, "");
if (preserveTypedBody && bodyText !== "" && !before.includes(bodyText)) {
  new Notice("Propriétés mises à jour ; corps existant conservé. Migrer ses vues séparément, sans réappliquer le modèle complet.");
}
if (bodyText !== "" && !preserveTypedBody) {
  await app.vault.process(target, data => {
    if (data.includes(bodyText)) return data;
    const sep = data.trim() === "" ? "" : (data.endsWith("\n\n") ? "" : data.endsWith("\n") ? "\n" : "\n\n");
    return data + sep + bodyText + "\n";
  });
}
-%>
