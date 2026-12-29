const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {test} = require('node:test');

const root = path.join(__dirname, '..');
const read = p => fs.readFileSync(path.join(root, p), 'utf8');
const exists = p => fs.existsSync(path.join(root, p));

// Contenu de l'ancien modèle « Pensées », à la ligne `type:` près.
const expected = [
  '---',
  'type: Idée',
  'date: "[[{{date:YYYY-MM-DD}}]]"',
  '# Sous pages/ : renseigner topic OU parent ; ni l’un ni l’autre => à trier. Hors pages/, aucun des deux n’est requis.',
  '# relations est facultatif et ne satisfait pas ce minimum ; les champs GTD ne sont pas requis ici.',
  'topic: []',
  'person:',
  'rating:',
  'tags:',
  '---',
  '',
].join('\n');

test('type Idée : modèle attendu, sans code Templater', () => {
  const template = read('templates/type_Idée.md');
  assert.equal(template, expected);
  assert.doesNotMatch(template, /<%/);
});

test('type Idée : fiche de type présente', () => {
  const sheet = read('properties/type/Idée.md');
  assert.match(sheet, /^---\ntype: Idée\n---\n/);
  assert.ok(sheet.includes('`templates/type_Idée.md`'));
});

test('type Idée : filtre de la vue Réflexions', () => {
  const view = read('resources/bases/Relations.base')
    .split('\n  - type: ')
    .find(block => /\n\s*name: Réflexions\n/.test(block));
  assert.ok(view, 'vue Réflexions trouvée');
  assert.ok(view.includes('- type == "Idée"'));
});

test('type Idée : noms et valeur accentués en forme composée (NFC)', () => {
  for (const dir of ['templates', 'properties/type']) {
    for (const name of fs.readdirSync(path.join(root, dir))) assert.equal(name, name.normalize('NFC'));
  }
  for (const p of ['templates/type_Idée.md', 'properties/type/Idée.md', 'resources/bases/Relations.base']) {
    assert.equal(read(p), read(p).normalize('NFC'), p);
  }
});

test('type Idée : anciens fichiers absents', () => {
  for (const p of [
    'templates/type_Pensées.md', 'properties/type/Pensées.md',
    'templates/type_Idee.md', 'properties/type/Idee.md',
  ]) assert.equal(exists(p), false, p);
});

test('type Idée : plus aucune désignation de l’ancien type dans le dépôt', () => {
  const walk = dir => fs.readdirSync(path.join(root, dir), {withFileTypes: true}).flatMap(entry => {
    const p = path.posix.join(dir, entry.name);
    if (entry.name === '.git' || entry.name === 'node_modules' || p === 'tests') return [];
    return entry.isDirectory() ? walk(p) : [p];
  });
  const files = walk('');
  assert.ok(files.includes('CONVENTIONS.md'), 'parcours du dépôt effectif');
  for (const p of files) {
    const text = `${p}\n${read(p)}`.normalize('NFC');
    // « Pensées » avec majuscule nomme le type ; \bIdee\b désigne le doublon retiré.
    assert.doesNotMatch(text, /Pensées|\bIdee\b|dérivées \(pensées|source, pensée/, p);
  }
});
