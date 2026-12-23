import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const html=readFileSync(process.argv[2],'utf8');
assert(!html.slice(html.indexOf('<div id=menu-utilities>'),html.indexOf('<legend>Funktionsschalter')).includes('tl-open'));
for(const k of ['enabled','talk','science','notices','open'])assert.equal(html.split('id="tl-'+k+'"').length,2);
const lib=html.slice(html.indexOf('const TIDE_BASE='),html.indexOf('tideLab.bind();'))
.replace('return {protect,step,result,bias','return {nameDaughter,C,state:()=>state,install,bundle,protect,step,result,bias');
const elements={};
const $=id=>elements[id]??={options:[],replaceChildren(...c){this.options=c}};
const stores={copies:new Map(),slots:new Map(),journal:new Map()};
function result(value){const obj={result:value};queueMicrotask(()=>obj.onsuccess());return obj}
const db={transaction(){
 const t={objectStore(k){const m=stores[k];return {put:(v,id)=>m.set(id,structuredClone(v)),getAllKeys:()=>result([...m.keys()]),getAll:()=>result([...m.values()])}}};
 setTimeout(()=>t.oncomplete?.(),1);return t;
}};
const make=new Function('indexedDB','$',`
const expandedWorld=true,navigator={},saveGameSnapshot=()=>({}),language='de',document={addEventListener(){}},addEventListener=()=>{},setInterval=()=>{};
class Option{constructor(text,value){Object.assign(this,{text,value})}}
const vim={entries:[{label:'Riff'}],life:{homeNeeds:{energy:.7,warmth:.7,hygiene:.7}},seen:new Set()},vimLandTaskFamily=t=>t.kind;
${lib}
tideLab.bind();return {L:tideLab,vim};`);
const {L,vim}=make({open:()=>result(db)},$);
await new Promise(r=>setTimeout(r,25));
const set=async(k,on)=>{let el=$('tl-'+k);el.checked=on;await el.onchange({target:el,currentTarget:el});assert(!$('tl-feedback').textContent);};
assert($('tl-extra').hidden);assert($('tl-watch').hidden);
const b=L.state().actors[0];
const prior=L.bias('gear');L.result(vim,{kind:'gear'},false);assert(L.bias('gear')<prior);
L.seen({label:'Solo',type:'site'});L.step(vim,.1);assert(b.facts.includes('Solo')&&b.facts.includes('Riff'));assert.equal(b.age,.1);
await set('enabled',true);
assert(!$('tl-extra').hidden&&$('tl-talk').checked&&!$('tl-science').checked);
const a=L.state().actors[1];assert.equal(a.name,'Tochter');
await set('science',true);assert(!$('tl-data').hidden);
await set('talk',false);assert(!L.state().talk);
await set('enabled',false);assert($('tl-extra').hidden&&$('tl-data').hidden);
L.step(vim,.1);assert.equal(a.age,0);assert.equal(b.age,.2);
await set('enabled',true);assert.equal(L.state().actors.length,2);assert($('tl-talk').checked&&!$('tl-science').checked);
a.phase=2;L.C.social(b,a).contacts=8;
const snap=structuredClone(L.bundle());L.nameDaughter(a);assert(a.namedByVim);assert.equal(a.name,'Tochter');
L.install(snap);const [mom,kid]=L.state().actors;mom.interest.creative=.95;
L.nameDaughter(kid);assert.equal(kid.name,'Lyra');assert.equal(kid.id,a.id);
mom.interest.creative=0;L.nameDaughter(kid);assert.equal(kid.name,'Lyra');
L.install(structuredClone(L.bundle()));assert.equal(L.state().actors[1].name,'Lyra');
console.log('PASS: solo learning, settings, resume, both naming paths, persistence');
