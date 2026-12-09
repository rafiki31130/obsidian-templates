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
      read:async f=>{assert.equal(f.path,layout.path);return '<LAYOUT>';},
    },
    fileManager:{generateMarkdownLink:(child,origin)=>{assert.equal(origin,source.path);return '[['+child.basename+']]';}},
    workspace:{activeEditor:{file:options.noSource?null:source,editor},getLeaf:()=>({openFile:async child=>{
      trace.push(['open',child.basename]);if(options.openError)throw new Error('ouverture refusée');
    }})},
    commands:{executeCommandById:id=>trace.push(['cursor',id])},
  };
  const tp = {
    config:{target_file:options.noSource?null:source,template_file:file(folder+'Script-CreateChildPage.md')},
    file:{
      selection:()=>selected,
      include:async f=>{assert.equal(f.path,selector.path);trace.push(['type']);if(options.duringType)options.duringType({app,edit:text=>{value+=text;}});return type?.path||'';},
      create_new:async (text,title,open)=>{
        trace.push(['create',title,open]);
        if(options.createError)throw new Error('existe déjà');
        if(options.createNull)return null;
        const child=file('pages/'+title+'.md');created.push({child,title,text});return child;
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

for (const [type,title,expected] of [
  ['Scratch','Piste à creuser','Piste à creuser'],
  ['Log','Point du jour','2026-12-05 18h00 - Point du jour'],
  ['Meeting','2026-11-10 09h30 - Historique','2026-11-10 09h30 - Historique'],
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

for(const type of ['Log','Meeting']) for(const withSelection of [false,true]) test(type+' inchangé : horodatage sans préfixe GTD, sélection='+withSelection,async()=>{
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
