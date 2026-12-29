const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {test} = require('node:test');
const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
const root = path.join(__dirname, '..');
const script = fs.readFileSync(process.env.CHILD_PAGE_SCRIPT || path.join(root, 'templater/Script-CreateChildPage.md'), 'utf8');
const body = /^<%\*\n([\s\S]*?)\n-%>\s*$/.exec(script)?.[1];
assert.ok(body, 'un seul bloc exécutable sans sortie parasite');
const file = p => ({path:p, name:path.posix.basename(p), basename:path.posix.basename(p,'.md'), extension:'md'});
const source = file('pages/Parent.md');
const folder = 'r_templates/templater/';

// Aucune écriture réseau ou dans un vault. Les doubles reproduisent l'insertion vide de Templater.
function fixture(options = {}) {
  const src = options.sourcePath ? file(options.sourcePath) : source;
  const selected = options.selection || '';
  let value = 'Avant ' + selected + ' Après';
  const original = value;
  const position = offset => {
    const lines = value.slice(0,offset).split('\n');
    return {line:lines.length-1, ch:lines.at(-1).length};
  };
  const offset = pos => value.split('\n').slice(0,pos.line).reduce((n,line)=>n+line.length+1,0) + pos.ch;
  const from = position(6), to = position(6+selected.length);
  let ranges = options.ranges || [{anchor:from, head:to}];
  const initialRanges = structuredClone(ranges);
  const trace=[], notices=[], created=[], hooks=[];
  let replaced=0;
  const editor = {
    getValue:()=>value,
    somethingSelected:()=>ranges.some(r=>offset(r.anchor)!==offset(r.head)),
    getCursor:which=>which==='from'? {...from}:{...to},
    listSelections:()=>structuredClone(ranges),
    setCursor:p=>{ranges=[{anchor:{...p},head:{...p}}];},
    setSelections:r=>{ranges=structuredClone(r);},
    posToOffset:offset, offsetToPos:position,
    replaceRange:(text,a,b)=>{value=value.slice(0,offset(a))+text+value.slice(offset(b)); replaced++;},
    replaceSelection:text=>{
      const r=ranges[0], a=Math.min(offset(r.anchor),offset(r.head)), b=Math.max(offset(r.anchor),offset(r.head));
      value=value.slice(0,a)+text+value.slice(b);
    },
  };
  const selector=file(folder+'Inline-ChoosePageType.md'), layout=file(folder+'Page-DynHierarchy.md');
  const type=options.type===null?null:file('r_templates/templates/type_'+(options.type||'Scratch')+'.md');
  const files=[selector,layout,...(type?[type]:[]),...(options.existing||[]).map(file)];
  const app = {
    vault:{
      getFileByPath:p=>options.missing===p?null:files.find(f=>f.path===p)||null,
      getMarkdownFiles:()=>files,
      read:async f=>{assert.equal(f.path,layout.path);return options.render?realLayout:'<LAYOUT>';},
    },
    metadataCache:{getFileCache:f=>f.path===src.path&&options.sourceType?{frontmatter:{type:options.sourceType}}:null},
    fileManager:{generateMarkdownLink:(child,origin)=>{assert.equal(origin,src.path);return '[['+child.basename+']]';}},
    workspace:{activeEditor:{file:options.noSource?null:src,editor},getLeaf:()=>({openFile:async child=>{
      trace.push(['open',child.basename]);if(options.openError)throw new Error('ouverture refusée');
    }})},
    commands:{executeCommandById:id=>trace.push(['cursor',id])},
  };
  const tp = {
    config:{target_file:options.noSource?null:src,template_file:file(folder+'Script-CreateChildPage.md')},
    file:{
      selection:()=>selected,
      include:async f=>{assert.equal(f.path,selector.path);trace.push(['type']);if(options.duringType)options.duringType({app,edit:text=>{value+=text;}});return type?.path||'';},
      create_new:async (text,title,open)=>{
        trace.push(['create',title,open]);
        if(options.createError)throw new Error('existe déjà');
        if(options.createNull)return null;
        const child=file('pages/'+title+'.md');
        created.push({child,title,text,rendered:options.render?await renderLayout(text,title,type?.basename):null});return child;
      },
    },
    date:{now:format=>{assert.equal(format,'YYYY-MM-DD HH[h]mm');return '2026-12-05 18h00';}},
    system:{prompt:async()=>{trace.push(['prompt']);return Object.hasOwn(options,'prompt')?options.prompt:'Titre invité';}},
    hooks:{on_all_templates_executed:fn=>hooks.push(fn)},
  };
  class Notice {constructor(message){notices.push(message);}}
  return {
    trace,notices,created,initialRanges,original,
    text:()=>value, ranges:()=>structuredClone(ranges), replacements:()=>replaced,
    edit:text=>{value+=text;}, switch:()=>{app.workspace.activeEditor=null;},
    launch:async()=>{const result=await new AsyncFunction('tp','app','Notice','let tR="";\n'+body+'\nreturn tR;')(tp,app,Notice);assert.equal(result,'');editor.replaceSelection(result);},
    finish:async()=>{for(const hook of hooks)await hook();},
  };
}

// --- Rendu réel de Page-DynHierarchy avec un moteur Templater minimal (blocs <%* … %> uniquement). ---
const realLayout = fs.readFileSync(path.join(root, 'templater/Page-DynHierarchy.md'), 'utf8');
function parseYaml(text) {
  const out = {};
  let key = null;
  for (const line of text.split(/\r?\n/)) {
    let m;
    if ((m = /^([A-Za-z_]+):\s*(.*)$/.exec(line))) {
      key = m[1];
      const v = m[2].trim();
      out[key] = v === '' ? null : v === '[]' ? [] : v.replace(/^"(.*)"$/, '$1');
    } else if ((m = /^\s*-\s+(.*)$/.exec(line)) && key) {
      if (!Array.isArray(out[key])) out[key] = [];
      out[key].push(m[1].trim().replace(/^"(.*)"$/, '$1'));
    }
  }
  return out;
}
async function renderTemplate(text, env) {
  let code = '';
  let rest = text;
  const re = /<%\*([\s\S]*?)(-?)%>(\r?\n)?/;
  for (let m; (m = re.exec(rest));) {
    if (m.index) code += 'tR += ' + JSON.stringify(rest.slice(0, m.index)) + ';\n';
    code += m[1] + '\n';
    if (m[3] && !m[2]) code += 'tR += ' + JSON.stringify(m[3]) + ';\n';
    rest = rest.slice(m.index + m[0].length);
  }
  if (rest) code += 'tR += ' + JSON.stringify(rest) + ';\n';
  return new AsyncFunction('tp', 'app', 'Notice', 'window', 'let tR="";\n' + code + '\nreturn tR;')(env.tp, env.app, env.Notice, env.window);
}
async function renderLayout(text, title, typeBasename) {
  const typeFile = typeBasename ? file('r_templates/templates/' + typeBasename + '.md') : null;
  const notices = [];
  const env = {
    Notice: class { constructor(m) { notices.push(m); } },
    window: {moment: () => ({format: f => f === 'YYYY-MM-DD' || !f ? '2026-12-19' : '10:00'})},
    app: {vault: {getFileByPath: p => typeFile && p === typeFile.path ? typeFile : null}},
    tp: {
      file: {title, cursor: () => '', include: async f => fs.readFileSync(path.join(root, 'templates', f.basename + '.md'), 'utf8')},
      config: {template_file: file(folder + 'Page-DynHierarchy.md')},
      obsidian: {parseYaml},
    },
  };
  return renderTemplate(text, env);
}
// Contexte direct (hors lanceur) pour exercer Page-DynHierarchy seul.
async function renderWithContext(context, title, typeBasename) {
  return renderLayout('<' + '%* const childPageContext = ' + JSON.stringify(context) + '; %' + '>' + realLayout, title, typeBasename);
}
const frontmatter = text => /^---\n([\s\S]*?)\n---\n/.exec(text)?.[1];

for (const [type,title,expected] of [
  ['Scratch','Piste à creuser','Piste à creuser'],
  ['Log','Point du jour','2026-12-05 18h00 - Point du jour'],
  ['Meeting','2026-11-10 09h30 - Historique','2026-11-10 09h30 - Historique'],
  ['Decision','Choix retenu','2026-12-05 18h00 - Choix retenu'],
]) test('sans sélection : parcours conservé '+type, async()=>{
  const f=fixture({type,prompt:title});await f.launch();
  assert.deepEqual(f.trace,[['prompt'],['type'],['create',expected,false]]);
  assert.equal(f.text(),f.original);
  assert.ok(f.created[0].text.includes('[[Parent.md]]'));
  assert.ok(f.created[0].text.endsWith('<LAYOUT>'));
  await f.finish();assert.deepEqual(f.trace.slice(3),[['open',expected],['cursor','templater-obsidian:jump-to-next-cursor-location']]);
});
test('sans sélection : annuler le titre conserve la source', async()=>{
  const f=fixture({prompt:null});await f.launch();await f.finish();
  assert.equal(f.created.length,0);assert.equal(f.text(),f.original);
});
test('la sélection multiligne nettoie les caractères interdits et les points finaux', async()=>{
  const f=fixture({selection:'  Alpha\nBêta / : * ? " < > | # ^ [ ] \u0000 Fin...  '});await f.launch();
  assert.equal(f.created[0]?.title,'Alpha Bêta Fin');await f.finish();
  assert.equal(f.text(),'Avant [[Alpha Bêta Fin]] Après');
});
test('un nom déjà présent, même avec une autre casse, ne crée aucun doublon', async()=>{
  const f=fixture({selection:'Nom choisi',existing:['autre/NOM CHOISI.md']});await f.launch();await f.finish();
  assert.equal(f.created.length,0);assert.equal(f.text(),f.original);assert.deepEqual(f.ranges(),f.initialRanges);
  assert.ok(f.notices.some(n=>n.includes('existe déjà')));
});
test('une erreur de création restaure la sélection sans exception ni perte', async()=>{
  const f=fixture({selection:'Nom choisi',createError:true});await f.launch();await f.finish();
  assert.equal(f.created.length,0);assert.equal(f.text(),f.original);assert.deepEqual(f.ranges(),f.initialRanges);
  assert.ok(f.notices.some(n=>n.includes('conservé')));
});
test('une source modifiée pendant le choix du type empêche la création', async()=>{
  const f=fixture({selection:'Nom choisi',duringType:({edit})=>edit(' modification')});await f.launch();await f.finish();
  assert.equal(f.created.length,0);assert.equal(f.text(),f.original+' modification');
});
test('une sélection dangereuse, réservée ou multiple est refusée sans perte', async()=>{
  for(const options of [
    {selection:'CON'}, {selection:'nul.txt'}, {selection:'<%* code %>'},
    {selection:'Nom choisi',ranges:[{anchor:{line:0,ch:6},head:{line:0,ch:9}},{anchor:{line:0,ch:10},head:{line:0,ch:12}}]},
  ]) {
    const f=fixture(options);await f.launch();await f.finish();
    assert.equal(f.created.length,0,JSON.stringify(options));assert.equal(f.text(),f.original);assert.deepEqual(f.ranges(),f.initialRanges);
    assert.ok(f.notices.length>0);
  }
});
for (const [label,options] of [
  ['sans source',{noSource:true}],['titre demandé invalide',{prompt:'../Autre'}],
  ['sélection blanche',{selection:'  \n '}],['sélection vide après nettoyage',{selection:' / : # [ ] ... '}],
  ['helper manquant',{selection:'Nom choisi',missing:folder+'Inline-ChoosePageType.md'}],
  ['création sans résultat',{selection:'Nom choisi',createNull:true}],
]) test('source conservée : '+label,async()=>{
  const f=fixture(options);await f.launch();await f.finish();assert.equal(f.created.length,0);assert.equal(f.text(),f.original);
});
test('B1 contrat : Échap au type avec sélection ne crée ni note ni lien et restaure la sélection',async()=>{
  const f=fixture({selection:'Nom annulé',type:null});await f.launch();await f.finish();
  assert.deepEqual({created:f.created.length,source:f.text()},{created:0,source:f.original});
  assert.deepEqual(f.ranges(),f.initialRanges);assert.equal(f.replacements(),0);
  assert.equal(f.trace.some(c=>['create','open','cursor'].includes(c[0])),false);
});
test('B2 contrat : Échap au type sans sélection ne crée aucune note',async()=>{
  const f=fixture({selection:'',prompt:'Nom annulé',type:null});await f.launch();await f.finish();
  assert.equal(f.created.length,0);assert.equal(f.text(),f.original);
  assert.equal(f.trace.some(c=>['create','open','cursor'].includes(c[0])),false);
});
test('une modification après création ne remplace pas la source et ne vole pas le focus',async()=>{
  const f=fixture({selection:'Nom choisi'});await f.launch();f.edit(' modification');await f.finish();
  assert.equal(f.created.length,1);assert.equal(f.text(),f.original+' modification');assert.equal(f.replacements(),0);assert.equal(f.trace.some(c=>c[0]==='open'),false);
});
test('un changement de note après création ne remplace pas la source',async()=>{
  const f=fixture({selection:'Nom choisi'});await f.launch();f.switch();await f.finish();assert.equal(f.text(),f.original);assert.equal(f.replacements(),0);
});
test('une erreur d’ouverture préserve la note créée et le lien',async()=>{
  const f=fixture({selection:'Nom choisi',openError:true});await f.launch();await f.finish();
  assert.equal(f.created.length,1);assert.equal(f.text(),'Avant [[Nom choisi]] Après');assert.ok(f.notices.some(n=>n.includes('ouverte')));
});
test('Log sélectionné garde le préfixe horodaté et vérifie le nom final',async()=>{
  const f=fixture({selection:'Point du jour',type:'Log'});await f.launch();await f.finish();assert.equal(f.created[0].title,'2026-12-05 18h00 - Point du jour');
  const collision=fixture({selection:'Point du jour',type:'Log',existing:['pages/2026-12-05 18h00 - Point du jour.md']});await collision.launch();await collision.finish();assert.equal(collision.created.length,0);
});
test('une collision tardive sans sélection conserve le parcours sans écrasement',async()=>{
  const f=fixture({createError:true});await f.launch();await f.finish();assert.equal(f.created.length,0);assert.equal(f.text(),f.original);assert.ok(f.notices.length);
});
test('Decision enfant : type, parent et aucun préfixe GTD', async()=>{
  const f=fixture({type:'Decision',prompt:'Choix retenu',render:true});await f.launch();await f.finish();
  assert.equal(f.created[0].title,'2026-12-05 18h00 - Choix retenu');
  const fm=frontmatter(f.created[0].rendered.replace(/<%\*[\s\S]*?-?%>\n?/g,''));
  assert.match(fm,/^parent: "\[\[Parent\.md\]\]"$/m);
  assert.match(fm,/^type: Decision$/m);
});
async function expectFinalTitle(type,title,expected,withSelection) {
  const f=fixture({type,prompt:title,selection:withSelection?title:''});
  await f.launch();
  assert.equal(f.created[0]?.title,expected);
  assert.ok(f.created[0].text.includes('r_templates/templates/type_'+type+'.md'));
  await f.finish();
  assert.equal(f.text(),withSelection?'Avant [['+expected+']] Après':f.original);
  return f;
}
for(const withSelection of [false,true]) test('GTD-Projet : nom final P- avec sélection='+withSelection,async()=>{
  await expectFinalTitle('GTD-Projet','Ma page','P-Ma page',withSelection);
});

for(const [type,prefix] of [
  ['GTD-RaisonDetre','RE-'],['GTD-Vision','V-'],['GTD-Domaine','D-'],
  ['GTD-Objectif','O-'],['GTD-ProjetMonolithe','P-'],['GTD-Etape','E-'],
  ['GTD-Routine',''],['Topic',''],
]) for(const withSelection of [false,true]) test(type+' : préfixe exact avec sélection='+withSelection,async()=>{
  await expectFinalTitle(type,'Ma page',prefix+'Ma page',withSelection);
});

for(const [type,title,expected] of [
  ['GTD-Projet','P-X','P-X'],
  ['GTD-Etape','P-X','P-X'],
  ['GTD-Etape','ABC-X','ABC-X'],
  ['GTD-Projet','p-x','P-p-x'],
]) for(const withSelection of [false,true]) test(type+' : conserver ou ajouter selon ^[A-Z]+- sur '+title+', sélection='+withSelection,async()=>{
  await expectFinalTitle(type,title,expected,withSelection);
});

for(const type of ['Log','Meeting','Decision']) for(const withSelection of [false,true]) test(type+' inchangé : horodatage sans préfixe GTD, sélection='+withSelection,async()=>{
  await expectFinalTitle(type,'Ma page','2026-12-05 18h00 - Ma page',withSelection);
});
test('doublon sélectionné : le contrôle porte sur P-Ma page, nom final',async()=>{
  const f=fixture({type:'GTD-Projet',selection:'Ma page',existing:['autre/P-Ma page.md']});
  await f.launch();await f.finish();
  assert.equal(f.created.length,0);assert.equal(f.text(),f.original);assert.deepEqual(f.ranges(),f.initialRanges);
  assert.ok(f.notices.some(n=>n.includes('existe déjà')));
});
test('un homonyme du titre brut ne bloque pas un nom final GTD différent',async()=>{
  const f=fixture({type:'GTD-Projet',selection:'Ma page',existing:['autre/Ma page.md']});
  await f.launch();await f.finish();
  assert.equal(f.created[0]?.title,'P-Ma page');assert.equal(f.text(),'Avant [[P-Ma page]] Après');
});
test('sans sélection : une collision tardive reçoit aussi le nom final préfixé',async()=>{
  const f=fixture({type:'GTD-Projet',prompt:'Ma page',createError:true});await f.launch();await f.finish();
  assert.deepEqual(f.trace.find(c=>c[0]==='create'),['create','P-Ma page',false]);
  assert.equal(f.created.length,0);assert.equal(f.text(),f.original);
});

test('la sélection donne directement le titre et devient un lien après insertion', async()=>{
  const f=fixture({selection:'Nom choisi'});await f.launch();
  assert.equal(f.created[0].title,'Nom choisi');assert.equal(f.trace.some(c=>c[0]==='prompt'),false);
  assert.equal(f.text(),f.original,'avant le hook, source intacte');
  await f.finish();assert.equal(f.text(),'Avant [[Nom choisi]] Après');assert.equal(f.replacements(),1);
  assert.equal(f.trace.filter(c=>c[0]==='open').length,1);
});

// --- Reprise du parent GTD dans la propriété GTD correspondante ---
const gtdTable = [
  ['GTD-Etape','GTD-Projet','gtd_projet'],['GTD-Etape','GTD-ProjetMonolithe','gtd_projet'],
  ['GTD-Projet','GTD-Objectif','gtd_objectif'],['GTD-Projet','GTD-Domaine','gtd_domaine'],
  ['GTD-ProjetMonolithe','GTD-Objectif','gtd_objectif'],['GTD-ProjetMonolithe','GTD-Domaine','gtd_domaine'],
  ['GTD-Objectif','GTD-Vision','gtd_vision'],['GTD-Objectif','GTD-Domaine','gtd_domaine'],
  ['GTD-Domaine','GTD-Vision','gtd_vision'],['GTD-Domaine','GTD-RaisonDetre','gtd_raison_detre'],
  ['GTD-Vision','GTD-RaisonDetre','gtd_raison_detre'],
  ['GTD-Routine','GTD-Domaine','gtd_domaine'],
  ['GTD-Tache','GTD-Projet','gtd_projet'],['GTD-Tache','GTD-ProjetMonolithe','gtd_projet'],
  ['GTD-Tache','GTD-Etape','gtd_etape'],['GTD-Tache','GTD-Domaine','gtd_domaine'],['GTD-Tache','GTD-Routine','gtd_routine'],
];
const listOf = (fm, key) => { const m = new RegExp('^' + key + ':\\n((?:  - .*\\n?)+)', 'm').exec(fm + '\n'); return m ? m[1].trim().split('\n').map(l => l.replace(/^\s*- /, '')) : null; };
async function childFrom(childType, sourceType, title = 'Enfant', sourcePath = 'pages/Source GTD.md', withSelection = false) {
  const f = fixture({type: childType, sourceType, sourcePath, render: true, prompt: title, selection: withSelection ? title : ''});
  await f.launch(); await f.finish();
  const fm = frontmatter(f.created[0]?.rendered);
  assert.ok(fm, 'frontmatter rendu');
  return {f, fm};
}
for (const [childType, sourceType, prop] of gtdTable) test(`GTD : ${childType} depuis ${sourceType} renseigne ${prop}`, async () => {
  const {f, fm} = await childFrom(childType, sourceType);
  assert.ok(fm, 'frontmatter rendu');
  assert.ok(listOf(fm, prop)?.includes('"[[Source GTD]]"'), `${prop} doit contenir le lien source :\n${fm}`);
  assert.match(fm, /^parent: "\[\[Source GTD\.md\]\]"$/m, 'parent reste le lien scalaire de la source');
  assert.equal((fm.match(new RegExp('^' + prop + ':', 'gm')) || []).length, 1, 'propriété non dupliquée');
});
test('GTD : Étape depuis Projet, cas de référence', async () => {
  const {fm} = await childFrom('GTD-Etape', 'GTD-Projet', 'Mon étape', 'pages/P-Mon projet.md');
  assert.match(fm, /^gtd_projet:\n  - "\[\[P-Mon projet\]\]"$/m);
  assert.match(fm, /^gtd_statut_etape: 1\.en_attente$/m);
});
test('GTD : Projet depuis Domaine garde l’auto-lien gtd_projet et laisse gtd_objectif vide', async () => {
  const {fm} = await childFrom('GTD-Projet', 'GTD-Domaine', 'Nouveau', 'pages/D-Maison.md');
  assert.deepEqual(listOf(fm, 'gtd_domaine'), ['"[[D-Maison]]"']);
  assert.deepEqual(listOf(fm, 'gtd_projet'), ['"[[P-Nouveau]]"']);
  assert.match(fm, /^gtd_objectif:$/m);
});
test('GTD : Tâche depuis Étape remplace le `[]` du modèle par une liste', async () => {
  const {fm} = await childFrom('GTD-Tache', 'GTD-Etape', 'Faire', 'pages/E-Étape.md');
  assert.deepEqual(listOf(fm, 'gtd_etape'), ['"[[E-Étape]]"']);
  assert.match(fm, /^gtd_projet: \[\]$/m);
  assert.match(fm, /^parent: "\[\[E-Étape\.md\]\]"$/m);
});
test('GTD : titre source avec apostrophe et accent, avec sélection', async () => {
  for (const withSelection of [false, true]) {
    const {fm} = await childFrom('GTD-Etape', 'GTD-Projet', 'Étape d’été', "pages/P-L'été à Paris.md", withSelection);
    assert.deepEqual(listOf(fm, 'gtd_projet'), ['"[[P-L\'été à Paris]]"'], fm);
    assert.match(fm, /^parent: "\[\[P-L'été à Paris\.md\]\]"$/m);
  }
});
test('GTD : source non GTD ou sans type, rendu strictement inchangé', async () => {
  const ref = await childFrom('GTD-Etape', undefined);
  for (const sourceType of ['Topic', 'Pensées', 'Log']) {
    const {fm} = await childFrom('GTD-Etape', sourceType);
    assert.equal(fm, ref.fm);
  }
  assert.match(ref.fm, /^gtd_projet:$/m);
  assert.equal(listOf(ref.fm, 'gtd_projet'), null);
});
test('GTD : couple hors table, rendu inchangé', async () => {
  for (const [childType, sourceType] of [['GTD-Etape','GTD-Domaine'],['GTD-Etape','GTD-Etape'],['GTD-Tache','GTD-Vision'],['GTD-Vision','GTD-Domaine'],['GTD-Routine','GTD-Projet'],['GTD-Domaine','GTD-Domaine']]) {
    const base = await childFrom(childType, undefined);
    const {fm} = await childFrom(childType, sourceType);
    assert.equal(fm, base.fm, `${childType} depuis ${sourceType}`);
  }
});
test('GTD : type enfant non GTD (Topic, Log) depuis un Projet, rendu inchangé', async () => {
  for (const childType of ['Topic', 'Log', 'Scratch']) {
    const base = await childFrom(childType, undefined);
    const {fm} = await childFrom(childType, 'GTD-Projet');
    assert.equal(fm, base.fm, childType);
  }
});
test('GTD : le contexte transmis au modèle enfant reste un parent scalaire et ne porte aucune clé GTD hors couple', async () => {
  const f = fixture({type: 'GTD-Etape', sourceType: 'GTD-Domaine', prompt: 'X'}); await f.launch();
  assert.equal(/gtdParent/.test(f.created[0].text), false);
  assert.ok(f.created[0].text.includes('[[Parent.md]]'));
});
test('GTD : Échap au type avec source GTD ne crée rien', async () => {
  const f = fixture({selection: 'Nom annulé', type: null, sourceType: 'GTD-Projet'}); await f.launch(); await f.finish();
  assert.equal(f.created.length, 0); assert.equal(f.text(), f.original);
});
test('GTD : auto-lien du modèle préservé, ajout sans doublon si la propriété visée le contient déjà', async () => {
  const link = '[[P-Auto]]';
  // La table n’y mène pas, mais Page-DynHierarchy doit rester sûr pour une même propriété.
  let out = await renderWithContext({parent: '[[Src.md]]', typePath: 'r_templates/templates/type_GTD-Projet.md', gtdParent: {property: 'gtd_projet', link: '[[Autre projet]]'}}, 'P-Auto', 'type_GTD-Projet');
  assert.deepEqual(listOf(frontmatter(out), 'gtd_projet'), ['"[[P-Auto]]"', '"[[Autre projet]]"']);
  out = await renderWithContext({parent: '[[Src.md]]', typePath: 'r_templates/templates/type_GTD-Projet.md', gtdParent: {property: 'gtd_projet', link}}, 'P-Auto', 'type_GTD-Projet');
  assert.deepEqual(listOf(frontmatter(out), 'gtd_projet'), ['"[[P-Auto]]"']);
  out = await renderWithContext({parent: '[[Src.md]]', typePath: 'r_templates/templates/type_GTD-Domaine.md', gtdParent: {property: 'gtd_vision', link: '[[V-Vie]]'}}, 'D-Maison', 'type_GTD-Domaine');
  const fm = frontmatter(out);
  assert.deepEqual(listOf(fm, 'gtd_domaine'), ['"[[D-Maison]]"']);
  assert.deepEqual(listOf(fm, 'topic'), ['"[[D-Maison]]"']);
  assert.deepEqual(listOf(fm, 'gtd_vision'), ['"[[V-Vie]]"']);
});
test('GTD : sans gtdParent, Page-DynHierarchy produit le même frontmatter qu’avant', async () => {
  const out = await renderWithContext({parent: '[[Src.md]]', typePath: 'r_templates/templates/type_GTD-Etape.md'}, 'E-X', 'type_GTD-Etape');
  assert.match(frontmatter(out), /^gtd_projet:$/m);
});
