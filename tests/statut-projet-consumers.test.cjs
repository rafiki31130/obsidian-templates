const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {test} = require('node:test');
const root = path.join(__dirname, '..');
const onePager = path.join(root, 'resources/GTD - Pilotage/GTD - OnePager.md');

// Dataview simulé uniquement pour exercer le bloc réellement publié, pas une réécriture de sa règle.
function dataArray(items) {
  const a = Array.from(items);
  a.where = f => dataArray(a.filter(f));
  a.sort = f => dataArray([...a].sort((x,y) => String(f(x)).localeCompare(String(f(y)), 'fr')));
  a.map = f => dataArray(Array.prototype.map.call(a, f));
  a.concat = other => dataArray([...a, ...other]);
  a.array = () => [...a];
  Object.defineProperty(a, 'file', {get: () => dataArray(a.map(p => p.file))});
  Object.defineProperty(a, 'tasks', {get: () => dataArray(a.flatMap(f => f.tasks || []))});
  return a;
}
function page(name, type, status, extra={}) {
  const file = {path:`pages/${name}.md`,name,link:`[[${name}]]`,tasks:[],tags:[]};
  return {file,type,gtd_statut_projet:status,gtd_statut_etape:'5.delegation_agent',...extra};
}

test('le OnePager ne compte que les projets actifs : ni délégation projet, ni blocage, ni miroirs, ni archives', async () => {
  const raw = fs.readFileSync(onePager,'utf8');
  const code = /^```dataviewjs\n([\s\S]*?)^```/m.exec(raw)[1];
  const pages = [
    page('Actif','GTD-Projet','2.actif'),
    page('Délégué','GTD-Projet','5.delegation_agent'),
    page('Monolithe','GTD-ProjetMonolithe','2.actif'),
    page('Bloqué','GTD-Projet','4.bloque'),
    page('Ancien','GTD-Projet','4.delegation_agent'),
    page('Archivé','GTD-Projet','5.delegation_agent',{tags:['archived']}),
    page('Miroir','GTD-Projet','5.delegation_agent',{file:{path:'r_wiki/Miroir.md',name:'Miroir',link:'[[Miroir]]',tasks:[]}}),
    page('Partagée','GTD-Etape',undefined,{gtd_projet:['[[Actif]]','[[Délégué]]']}),
    page('Orpheline','GTD-Etape',undefined,{gtd_projet:['[[Délégué]]']}),
  ];
  const byName = new Map(pages.map(p => [p.file.name,p]));
  let heading;
  const tables = [], paragraphs = [];
  const dv = {
    pages: () => dataArray(pages),
    page: name => name === 'GTD - Pilotage' ? {seuil_charge_gtd:10} : byName.get(String(name).replace(/^\[\[|\]\]$/g,'')),
    header: (_,name) => {heading=name;},
    table: (headers,rows) => {tables.push({heading,headers,rows:Array.from(rows)});},
    paragraph: text => paragraphs.push(text),
    taskList: () => {},
  };
  const AsyncFunction = Object.getPrototypeOf(async function(){}).constructor;
  await new AsyncFunction('dv',code)(dv);
  const projects = tables.find(t => t.heading === 'Projets engagés');
  assert.deepEqual(projects.rows.map(r => r[0]).sort(), ['[[Actif]]','[[Monolithe]]'].sort());
  assert.match(paragraphs[0], /\*\*Charge : 3 \/ 10\*\*/);
  assert.equal(tables.find(t => t.heading === 'En cours, délégué ou en validation').rows.length,2);
});

test('les filtres projet et le kanban projet suivent le catalogue courant sans changer les statuts étape', () => {
  const projects = fs.readFileSync(path.join(root,'resources/bases/GTD.Projets.base'),'utf8');
  const steps = fs.readFileSync(path.join(root,'resources/bases/GTD.Etapes.base'),'utf8');
  const group = /    groupOrder:\n([\s\S]*?)    order:/.exec(projects)[1];
  assert.deepEqual(group.trimEnd().split('\n').map(l => l.trim().replace(/^-\s*/,'')), [
    '0.cadrage_agent','1.en_attente','2.actif','3.en_pause','4.bloque','7.transfere','8.termine','9.abandonne','',
  ]);
  for (const raw of [projects,steps]) {
    assert.equal(raw.includes('4.delegation_agent'),false);
    const active = [...raw.matchAll(/gtd_statut_projet == "([^"]+)"/g)].map(m => m[1]);
    assert.ok(active.length >= 2);
    assert.ok(active.includes('2.actif'));
  }
  const projectActive = [...projects.matchAll(/gtd_statut_projet == "([^"]+)"/g)].map(m => m[1]);
  assert.deepEqual([...new Set(projectActive)], ['2.actif']);
  assert.match(steps,/      - 4\.bloquee\n      - 5\.delegation_agent/);
});
