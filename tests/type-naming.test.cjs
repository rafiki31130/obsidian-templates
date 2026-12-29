const assert = require("node:assert/strict");
const fs = require("node:fs/promises");
const path = require("node:path");
const { test } = require("node:test");

const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
const root = path.resolve(__dirname, "..");
// `-%>` supprime aussi le retour à la ligne qui suit, comme Templater.
const executionBlock = /<%\*([\s\S]*?)(-)?%>(\n)?/g;

// Test local : les API Obsidian/Templater sont simulées, aucun vault n'est touché.
// tp.file.include("[[Nom]]") lit templater/Nom.md et exécute ses blocs.
async function applyType(type, { title = "Sans titre", path: filePath = `pages/${title}.md`, frontmatter = {}, renameError, trace = {}, includeFilter = (source) => source } = {}) {
  const file = { basename: title, path: filePath };
  const result = Object.assign(trace, { prompts: [], renames: [], notices: [], includes: [], frontmatter: { ...frontmatter } });
  const tp = {
    config: { target_file: file },
    system: {
      async prompt(...args) {
        result.prompts.push(args);
        return "Titre saisi";
      },
    },
    date: {
      now(format) {
        assert.equal(format, "YYYY-MM-DD HH[h]mm", "mm doit représenter les minutes");
        return "2026-11-16 14h05";
      },
    },
    file: {
      async rename(name) {
        result.renames.push(name);
        if (renameError) throw new Error(renameError);
        file.basename = name;
      },
      async include(link) {
        const name = /^\[\[([^\]]+)\]\]$/.exec(link)?.[1];
        assert.ok(name, `lien d'include invalide : ${link}`);
        result.includes.push(name);
        const source = await fs.readFile(path.join(root, "templater", `${name}.md`), "utf8");
        return render(includeFilter(source));
      },
    },
  };
  const app = {
    fileManager: {
      async processFrontMatter(target, update) {
        assert.equal(target, file);
        update(result.frontmatter);
      },
    },
  };
  class Notice {
    constructor(message, duration) {
      result.notices.push({ message, duration });
    }
  }
  async function render(source) {
    let out = "";
    let last = 0;
    for (const match of source.matchAll(executionBlock)) {
      out += source.slice(last, match.index);
      last = match.index + match[0].length;
      await new AsyncFunction("tp", "app", "Notice", match[1])(tp, app, Notice);
      out += match[2] ? "" : match[3] || "";
    }
    return out + source.slice(last);
  }
  const source = await fs.readFile(path.join(root, "templates", `type_${type}.md`), "utf8");
  result.rendered = await render(source);
  result.source = source;
  return result;
}

const frontmatterOf = (type) =>
  `---\nparent: null\ntype: ${type}\ndate: '[[{{date:YYYY-MM-DD}}]]'\ntime: '{{time:HH[h]mm}}'\ntopic: []\nperson: null\nrating: null\n` +
  `gtd_domaine: []\ngtd_projet: []\ngtd_etape: []\ngtd_routine: []\ntags: null\n---\n`;

// Decision porte sa propre garde : il peut arriver sur un appareil avant le nouvel include.
const decisionGuard = 'if (tp.config.target_file.path.startsWith("r_templates/")) throw new Error("Modèle laissé intact."); ';

for (const type of ["Log", "Meeting", "Decision"]) {
  test(`${type} : le template appelle l'include après le frontmatter`, async () => {
    const result = await applyType(type);
    const frontmatter = frontmatterOf(type);
    assert.ok(result.source.startsWith(frontmatter));
    const call = `<%* ${type === "Decision" ? decisionGuard : ""}await tp.file.include("[[Inc-TimestampRename]]") -%>`;
    assert.ok(result.source.slice(frontmatter.length).startsWith(call));
    assert.equal((result.source.match(/<%\*/g) || []).length, 1, "pas de code de renommage dupliqué dans le template");
    assert.deepEqual(result.includes, ["Inc-TimestampRename"]);
  });

  test(`${type} : nom horodaté exact, sans prompt`, async () => {
    const result = await applyType(type);
    assert.deepEqual(result.prompts, [], "le titre ne doit plus être demandé");
    assert.deepEqual(result.renames, ["2026-11-16 14h05 - "]);
    assert.deepEqual(result.notices, []);
  });

  for (const title of ["2026-10-01 08h09 - ", "2026-10-01 08h09 -", "2026-10-01 08h09 - Sujet existant", "Parent @ 2026-10-01 08h09 -"]) {
    test(`${type} : ne renomme pas un titre déjà horodaté (${JSON.stringify(title)})`, async () => {
      const result = await applyType(type, { title });
      assert.deepEqual(result.prompts, []);
      assert.deepEqual(result.renames, [], "réappliquer le type doit conserver le titre et l'heure");
    });
  }

  test(`${type} : ne reprend pas l'ancien titre après l'horodatage`, async () => {
    const result = await applyType(type, { title: "Ancien titre" });
    assert.deepEqual(result.prompts, []);
    assert.deepEqual(result.renames, ["2026-11-16 14h05 - "]);
  });

  test(`${type} : titre vide`, async () => {
    const result = await applyType(type, { title: "" });
    assert.deepEqual(result.renames, ["2026-11-16 14h05 - "]);
    assert.deepEqual(result.notices, []);
  });

  test(`${type} : conserve la hiérarchie du titre en propriété parent`, async () => {
    const result = await applyType(type, { title: "Projet @ Sous-projet @ Sans titre" });
    assert.equal(result.frontmatter.parent, "[[Projet @ Sous-projet]]");
    assert.deepEqual(result.renames, ["2026-11-16 14h05 - "]);
  });

  test(`${type} : préserve un parent déjà renseigné`, async () => {
    const result = await applyType(type, {
      title: "Projet @ Sans titre",
      frontmatter: { parent: "[[Parent existant]]", topic: ["[[Sujet]]"] },
    });
    assert.deepEqual(result.frontmatter, { parent: "[[Parent existant]]", topic: ["[[Sujet]]"] });
  });

  test(`${type} : signale une erreur de renommage (collision simulée) par Notice`, async () => {
    const result = await applyType(type, { renameError: "Le fichier existe déjà" });
    assert.deepEqual(result.notices, [{
      message: "Renommage horodaté impossible (Le fichier existe déjà)",
      duration: 6000,
    }]);
    assert.deepEqual(result.renames, ["2026-11-16 14h05 - "]);
  });

  test(`${type} : le frontmatter rendu commence le fichier, placeholders intacts`, async () => {
    const result = await applyType(type);
    const frontmatter = frontmatterOf(type);
    assert.ok(result.rendered.startsWith(frontmatter));
    const body = result.rendered.slice(frontmatter.length);
    if (type === "Meeting") {
      assert.equal(body.trim(), "## Ordre du jour\n\n\n## Échanges\n\n\n## Décisions\n\n\n## Actions\n- [ ]");
    } else {
      assert.equal(body.trim(), "");
    }
  });
}

// Templater exécute aussi un fichier neuf reçu par synchronisation et ne le réécrit que si le
// rendu aboutit : l'include doit donc échouer, pas seulement s'abstenir de renommer.
for (const [type, title, filePath] of [
  ["Log", "type_Log", "r_templates/templates/type_Log.md"],
  ["Meeting", "type_Meeting", "r_templates/templates/type_Meeting.md"],
  ["Log", "type_Log 1", "ailleurs/type_Log 1.md"],
  ["Log", "CONVENTIONS", "r_templates/CONVENTIONS.md"],
  ["Decision", "type_Decision", "r_templates/templates/type_Decision.md"],
]) {
  test(`${filePath} : le rendu est abandonné, rien n'est renommé ni modifié`, async () => {
    const trace = {};
    await assert.rejects(applyType(type, { title, path: filePath, trace }), /laissé intact/);
    assert.deepEqual(trace.renames, []);
    assert.deepEqual(trace.frontmatter, {});
    assert.deepEqual(trace.notices, []);
  });
}

// L'include d'avant la garde : la synchronisation ne garantit pas qu'il soit remplacé avant
// l'arrivée du modèle.
const withoutIncludeGuard = (source) => {
  const old = source.replace(/^if \(tsFile\.basename\.startsWith\("type_"\)[\s\S]*?^}\n/m, "");
  assert.notEqual(old, source, "la garde de l'include n'a pas été retirée");
  return old;
};

test("type_Decision sous r_templates reste intact même avec l'ancien include", async () => {
  const trace = {};
  await assert.rejects(
    applyType("Decision", {
      title: "type_Decision",
      path: "r_templates/templates/type_Decision.md",
      includeFilter: withoutIncludeGuard,
      trace,
    }),
    /Modèle laissé intact/,
  );
  assert.deepEqual(trace.includes, [], "l'include ne doit même pas être appelé");
  assert.deepEqual(trace.renames, []);
  assert.deepEqual(trace.frontmatter, {});
});

test("témoin : sans sa garde, l'ancien include renommerait un modèle", async () => {
  const result = await applyType("Log", {
    title: "type_Log",
    path: "r_templates/templates/type_Log.md",
    includeFilter: withoutIncludeGuard,
  });
  assert.deepEqual(result.renames, ["2026-11-16 14h05 - "]);
});

// Ordre canonique des propriétés (hors type_GTD-* et type_SRC-*, schémas codifiés).
const head = ["parent", "type", "date", "time", "topic", "person", "rating"];
const gtd = ["gtd_domaine", "gtd_projet", "gtd_etape", "gtd_routine"];
const tail = ["tags", "aliases"];
const rank = (key, idx) => {
  if (head.includes(key)) return [0, head.indexOf(key), idx];
  if (gtd.includes(key)) return [2, gtd.indexOf(key), idx];
  if (tail.includes(key)) return [3, tail.indexOf(key), idx];
  return [1, 0, idx];
};

test("type_* : frontmatter dans l'ordre canonique", async () => {
  const names = (await fs.readdir(path.join(root, "templates")))
    .filter((n) => /^type_.*\.md$/.test(n) && !/^type_(GTD|SRC)-/.test(n));
  assert.ok(names.length > 15);
  for (const name of names) {
    const source = await fs.readFile(path.join(root, "templates", name), "utf8");
    const fm = source.slice(4, source.indexOf("\n---\n", 3));
    const keys = fm.split("\n").map((l) => /^([^\s#-][^:]*):/.exec(l)?.[1]).filter(Boolean);
    const sorted = keys
      .map((k, i) => [k, rank(k, i)])
      .sort((a, b) => a[1][0] - b[1][0] || a[1][1] - b[1][1] || a[1][2] - b[1][2])
      .map(([k]) => k);
    assert.deepEqual(keys, sorted, `${name} : ordre des propriétés`);
  }
});
