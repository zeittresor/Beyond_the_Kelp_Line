import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const html=readFileSync(process.argv[2],'utf8');
function section(first,last,offset=0){
  const start=html.indexOf(first,offset);
  const end=html.indexOf(last,start);
  assert.ok(start>=0&&end>start,first);
  return html.slice(start,end);
}
const finish=section('  saveLoot();','function downloadSaveGame(',html.indexOf('function applySaveGame('));
const code=section('function saveMap()','function inChartWater(')+
  'function applySaveGame({appearance}){\n'+finish+
  section('function bindSaveGame()','bindVimBookReader();');
for(const canWrite of [true,false]){
  const fields=new Map();
  const field=id=>{
    if(!fields.has(id)) fields.set(id,{focus(){}});
    return fields.get(id);
  };
  const writes=[];
  const point={id:'u-reef',name:'Riff',x:10,y:-25,z:5};
  const context={
    $:field, setLocalized(node,message){node.message=message;}, saveLoot(){},
    chartKey:'chart', waypoints:[point], mapTarget:point.id,
    localStorage:{setItem(key,value){if(!canWrite) throw Error('storage unavailable');writes.push([key,JSON.parse(value)]);}},
    settings:{debugMode:false}, SAVE_FILE_LIMIT:1024, parseSaveGame(){return {appearance:null};}
  };
  vm.runInNewContext(code,context);
  field('save-file').files=[{size:2,name:'dive.json',text:async()=> '{}'}];
  await field('save-file').onchange();
  field('save-apply').onclick();
  if(canWrite){
    assert.deepEqual(writes,[['chart',{points:[point],target:point.id}]]);
    assert.equal(field('save-status').message,'Spielstand geladen.');
  } else {
    assert.equal(field('save-status').message,'Spielstand geladen. Wegpunkte und Navigationsziel konnten im Browser nicht gespeichert werden.');
    assert.deepEqual(context.waypoints,[point]);
    assert.equal(field('map-status').message,'Speichern im Browser nicht verfügbar');
  }
  assert.equal(field('save-review').hidden,true);
}
console.log('PASS: save import warns at the file picker when the imported map cannot be persisted.');

const fields=new Map();
const field=id=>{
  if(!fields.has(id)) fields.set(id,{focus(){}});
  return fields.get(id);
};
let parses=0, applied=0;
vm.runInNewContext(section('function bindSaveGame()','bindVimBookReader();'),{
  $:field, setLocalized(node,message){node.message=message;}, SAVE_FILE_LIMIT:1024,
  parseSaveGame(){parses++;return {};}, applySaveGame(){applied++;return true;}
});
let finishRead;
field('save-file').files=[{size:2,name:'slow.json',text:()=>new Promise(resolve=>{finishRead=resolve;})}];
const reading=field('save-file').onchange();
assert.equal(field('save-review').hidden,false,'Cancel is available while reading.');
assert.equal(field('save-apply').hidden,true,'Confirm is hidden until validation completes.');
field('save-cancel').onclick();
assert.equal(field('save-review').hidden,true);
finishRead('{}');
await reading;
assert.equal(parses,0);
assert.equal(applied,0);
assert.equal(field('save-review').hidden,true,'A late read cannot reopen its cancelled preview.');

field('save-file').files=[{size:2,name:'next.json',text:async()=> '{}'}];
await field('save-file').onchange();
assert.equal(field('save-apply').hidden,false);
assert.equal(field('save-filename').textContent,'next.json');
field('save-apply').onclick();
assert.equal(applied,1);
console.log('PASS: slow imports can be cancelled and a subsequent file can be applied.');
