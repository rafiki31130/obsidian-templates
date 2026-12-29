const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {test} = require('node:test');

// Contrôles statiques des modèles de fiches et des vues du Journal. Le calcul des vues
// reste du ressort d'Obsidian : rien ici ne l'évalue.
const root = path.join(__dirname, '..');
const read = rel => fs.readFileSync(path.join(root, rel), 'utf8');
const fiches = ['GTD-Projet', 'GTD-ProjetMonolithe', 'GTD-Etape'];
const base = read('resources/bases/Relations.base');

function view(name) {
  const blocks = base.slice(base.indexOf('\nviews:\n'), base.indexOf('\nformulas:\n')).split(/^ {2}- type: /m);
  const found = blocks.filter(b => b.split('\n')[1] === `    name: ${name}`);
  assert.equal(found.length, 1, `vue unique attendue : ${name}`);
  return found[0];
}
const typesOf = block => {
  const m = /list\(type\)\.containsAny\(([^)]*)\)/.exec(block);
  assert.ok(m, 'liste de types');
  return m[1].split(',').map(v => v.trim().replace(/^"|"$/g, ''));
};
const journalTypes = ['Log', 'Meeting', 'EntretienTech', 'Decision', 'Incident', 'Changement', 'Briefing', 'Journal'];

test('les trois vues partagent la même liste de types horodatés, Person en plus hors journal', () => {
  assert.deepEqual(typesOf(view('Journal par type')), journalTypes);
  assert.deepEqual(typesOf(view('Journal chronologique')), journalTypes);
  assert.deepEqual(typesOf(view('Notes liées hors journal')), [...journalTypes, 'Person']);
});

test('les deux vues du journal trient par date, heure puis nom, en ordre décroissant', () => {
  for (const name of ['Journal par type', 'Journal chronologique']) {
    assert.match(view(name), /sort:\n {6}- property: date\n {8}direction: DESC\n {6}- property: time\n {8}direction: DESC\n {6}- property: file\.name\n {8}direction: DESC\n/);
  }
  assert.match(view('Journal par type'), /groupBy:\n {6}property: type\n/);
  assert.doesNotMatch(view('Journal chronologique'), /groupBy/);
  assert.match(view('Journal chronologique'), /order:\n {6}- type\n {6}- file\.name\n/);
  assert.doesNotMatch(view('Notes liées hors journal'), /groupBy/);
  assert.match(view('Notes liées hors journal'), /sort:\n {6}- property: file\.ctime\n {8}direction: DESC\n/);
  assert.match(view('Notes liées hors journal'), /!file\.inFolder\("journals"\)/);
});

for (const type of fiches) test(`${type} : un seul titre Notes, une seule liste de tâches, vues du journal`, () => {
  const text = read(`templates/type_${type}.md`);
  assert.deepEqual(text.match(/^## Notes.*$/gm), ['## Notes et artéfacts']);
  assert.equal((text.match(/GTD\.Taches\.base/g) || []).length, 1);
  assert.deepEqual(text.match(/Relations\.base#[^\]]+/g),
    ['Relations.base#Journal par type', 'Relations.base#Notes liées hors journal']);
  for (const match of text.matchAll(/!\[\[Relations\.base#([^\]]+)\]\]/g)) view(match[1]);
  assert.doesNotMatch(text, /%%/);
  assert.equal(/GTD\.Etapes\.base#Étapes du projet/.test(text), type === 'GTD-Projet');
  assert.doesNotMatch(text, /^#+ Étapes\s*$/m);
});

test('GTD-Projet : étapes en tableau, après les Deadlines et avant le Journal', () => {
  const text = read('templates/type_GTD-Projet.md');
  assert.ok(text.includes([
    '> [!info]+ Deadlines rattachées',
    '> ![[Deadlines.base#Rattachées à la page]]',
    '',
    '> [!abstract]+ Étapes du projet',
    '> ![[GTD.Etapes.base#Étapes du projet - tableau]]',
    '',
    '### Journal',
  ].join('\n')));
  assert.deepEqual(text.match(/GTD\.Etapes\.base#[^\]]+/g), ['GTD.Etapes.base#Étapes du projet - tableau']);
  assert.match(read('resources/bases/GTD.Etapes.base'), /- type: table\n {4}name: Étapes du projet - tableau\n/);
});

test('Page-DynHierarchy n’ajoute pas de second titre Notes', () => {
  const source = read('templater/Page-DynHierarchy.md');
  const literal = /const hasNotes = \/(.*)\/m\.test\(bodyOut\);/.exec(source)?.[1];
  assert.ok(literal);
  const hasNotes = new RegExp(literal, 'm');
  for (const type of fiches) assert.ok(hasNotes.test(read(`templates/type_${type}.md`)), type);
  assert.ok(hasNotes.test('## Notes\n'), 'ancien titre toujours reconnu');
  assert.ok(!hasNotes.test('## Notes rapides\n'));
  assert.ok(!hasNotes.test('### Notes rapides / Blocages\n'));
});

test('type_Decision est la copie de type_Log au type et à la garde près', () => {
  const guard = 'if (tp.config.target_file.path.startsWith("r_templates/")) throw new Error("Modèle laissé intact."); ';
  assert.equal(read('templates/type_Decision.md'), read('templates/type_Log.md')
    .replace('type: Log\n', 'type: Decision\n')
    .replace('<%* await', `<%* ${guard}await`));
  assert.match(read('properties/type/Decision.md'), /^---\ntype: Decision\n---\n/);
});
