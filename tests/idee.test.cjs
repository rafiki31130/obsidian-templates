const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {test} = require('node:test');

const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
const root = path.join(__dirname, '..');
const read = p => fs.readFileSync(path.join(root, p), 'utf8');
const file = p => ({path: p, name: path.posix.basename(p), basename: path.posix.basename(p, '.md'), extension: 'md'});

const expected = [
  '---', 'parent:', 'type: Idee', 'topic: []', 'tags:', '---', '',
  "## L'idée", '', '',
  '## Pourquoi', '', '',
  '## À creuser', '',
  '- ', '',
  '> [!note]+ Notes liées',
  '> ![[Relations.base#Notes liées]]', '',
].join('\n');

test('type_Idee : en-tête et corps attendus', () => {
  assert.equal(read('templates/type_Idee.md'), expected);
});

test('type_Idee : ni code Templater ni jeton', () => {
  assert.doesNotMatch(read('templates/type_Idee.md'), /<%|\{\{/);
});

test('type Idee : fiche de type présente et renvoi depuis Pensées', () => {
  const sheet = read('properties/type/Idee.md');
  assert.match(sheet, /^---\ntype: Idee\n---\n/);
  assert.ok(sheet.includes('`templates/type_Idee.md`'));
  assert.match(read('properties/type/Pensées.md'), /\*\*Idee\*\*/);
});

test('type Idee : absente des listes de types du Journal', () => {
  const lists = read('resources/bases/Relations.base').split('\n')
    .filter(l => /containsAny\(.*"Journal"/.test(l));
  assert.ok(lists.length >= 3, 'listes du Journal trouvées');
  for (const line of lists) assert.ok(!line.includes('"Idee"'), line);
});

// Lanceur et disposition réels ; API Obsidian et Templater simulées, aucun vault touché.
test('type Idee : page enfant créée avec son parent et sans préfixe', async () => {
  const script = read('templater/Script-CreateChildPage.md');
  const launcher = /^<%\*\n([\s\S]*?)\n-%>\s*$/.exec(script)[1];
  const source = file('pages/Parent.md');
  const folder = 'r_templates/templater/';
  const selector = file(folder + 'Inline-ChoosePageType.md');
  const layout = file(folder + 'Page-DynHierarchy.md');
  const type = file('r_templates/templates/type_Idee.md');
  const files = [selector, layout, type];
  let created = null;
  const editor = {
    getValue: () => '',
    somethingSelected: () => false,
    getCursor: () => ({line: 0, ch: 0}),
    listSelections: () => [{anchor: {line: 0, ch: 0}, head: {line: 0, ch: 0}}],
    setCursor: () => {}, setSelections: () => {}, replaceRange: () => {},
    posToOffset: () => 0, offsetToPos: () => ({line: 0, ch: 0}),
  };
  const app = {
    vault: {
      getFileByPath: p => files.find(f => f.path === p) || null,
      getMarkdownFiles: () => files,
      read: async () => read('templater/Page-DynHierarchy.md'),
    },
    metadataCache: {getFileCache: () => null},
    fileManager: {generateMarkdownLink: child => '[[' + child.basename + ']]'},
    workspace: {activeEditor: {file: source, editor}, getLeaf: () => ({openFile: async () => {}})},
    commands: {executeCommandById: () => {}},
  };
  const tp = {
    config: {target_file: source, template_file: file(folder + 'Script-CreateChildPage.md')},
    file: {
      selection: () => '',
      include: async () => type.path,
      create_new: async (text, title) => { created = {text, title}; return file('pages/' + title + '.md'); },
    },
    date: {now: () => '2026-12-05 18h00'},
    system: {prompt: async () => 'Une piste'},
    hooks: {on_all_templates_executed: () => {}},
  };
  class Notice {}
  await new AsyncFunction('tp', 'app', 'Notice', 'let tR="";\n' + launcher + '\nreturn tR;')(tp, app, Notice);

  assert.equal(created.title, 'Une piste');

  // Rendu minimal des blocs <%* … %> du texte transmis à la page enfant.
  let code = '';
  let rest = created.text;
  for (let m; (m = /<%\*([\s\S]*?)(-?)%>(\n)?/.exec(rest));) {
    code += 'tR += ' + JSON.stringify(rest.slice(0, m.index)) + ';\n' + m[1] + '\n';
    if (m[3] && !m[2]) code += 'tR += "\\n";\n';
    rest = rest.slice(m.index + m[0].length);
  }
  code += 'tR += ' + JSON.stringify(rest) + ';\n';
  const parseYaml = text => Object.fromEntries(text.split('\n')
    .map(l => /^([A-Za-z_]+):\s*(.*)$/.exec(l)).filter(Boolean).map(m => [m[1], m[2] || null]));
  const rendered = await new AsyncFunction('tp', 'app', 'Notice', 'window', 'let tR="";\n' + code + 'return tR;')(
    {
      file: {title: created.title, cursor: () => '', include: async () => read('templates/type_Idee.md')},
      config: {template_file: layout},
      obsidian: {parseYaml},
    },
    {vault: {getFileByPath: () => type}},
    Notice,
    {moment: () => ({format: () => '2026-12-05'})},
  );

  assert.match(rendered, /^---\nparent: "\[\[Parent\.md\]\]"\ntype: Idee\ntopic: \[\]\ntags:\n---\n/);
  assert.equal((rendered.match(/^parent:/gm) || []).length, 1);
  assert.ok(rendered.includes("## L'idée"));
});
