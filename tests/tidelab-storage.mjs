import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const html=readFileSync(process.argv[2],'utf8');
const lib=html.slice(html.indexOf('const TIDE_BASE='),html.indexOf('tideLab.bind();')).replace('return {protect,step,result,bias','return {start,enable:()=>state.enabled=true,state:()=>state,checkpoint,save,install,bundle,unpack,pack,birth,check,C,emit,queue,protect,step,result,bias');
const make=new Function('indexedDB',`
const expandedWorld=true,$=()=>({}),navigator={},vim=null,saveGameSnapshot=()=>({version:1,fixture:true});
${lib}
return tideLab;`);
const stores={slots:new Map(),journal:new Map(),copies:new Map()};
function result(value){
 const r={result:structuredClone(value)};queueMicrotask(()=>r.onsuccess());return r;
}
const indexedDB={open:()=>resultRef(db)};
function resultRef(value){const r={result:value};queueMicrotask(()=>r.onsuccess());return r;}
const db={transaction(){
 const t={objectStore(name){
  const m=stores[name];
  return {put:(v,k)=>m.set(k,structuredClone(v)),getAll:()=>result([...m.values()]),get:k=>result(m.get(k))};
 }};
 setTimeout(()=>t.oncomplete?.(),1);return t;
}};
const a=make(indexedDB);await a.start();await a.checkpoint('before');a.birth('Luma');a.enable();
const initial=a.state().actors[1].id;
await a.save(true);const before=a.state().serial;
assert.equal(stores.slots.size,2);
a.emit(a.state().actors[1],'Beobachtung','Probe');await a.save();
assert.equal(stores.journal.size,2);assert.equal(stores.copies.size,1);
const b=make(indexedDB);await b.start();assert.equal(b.state().actors[1].id,initial);assert.equal(b.state().events.length,2);
stores.slots.get(b.state().serial%2).text+='x';
const c=make(indexedDB);await c.start();assert.equal(c.state().serial,before);
assert.equal(c.state().actors[1].id,initial);assert.equal(c.state().events.length,1);
assert.equal(stores.journal.size,2);
console.log('PASS: IndexedDB test double: rotating generations, checkpoint, simulated reload, journal retained after corrupted newest slot.');
