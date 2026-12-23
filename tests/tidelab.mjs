import fs from 'node:fs';
import assert from 'node:assert/strict';
const html=fs.readFileSync(process.argv[2],'utf8');
const lib=html.slice(html.indexOf('const TIDE_BASE='),html.indexOf('tideLab.bind();')).replace('return {protect,step,result,bias','return {init:()=>{ready=true;state.enabled=true},state:()=>state,checkpoint,save,install,bundle,unpack,pack,birth,check,C,emit,queue,protect,step,result,bias');
const run=new Function('assert',`
const TAU=2*Math.PI,expandedWorld=true, $=()=>({}),T=0,compact=0;
let seed=8123;const old=Math.random;Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
let vim={life:{homeNeeds:{energy:.7,warmth:.7,hygiene:.7},garden:[]},seen:new Set(),entries:[],landAction:{kind:'guitar'}};
const F=[0,-14,0,0],CX=0,CY=1,CZ=2,YAW=3,walking=false,visibleLife=[],relics=[{name:'Glocke',x:1,y:-14,z:-1}],
 vimIslandObjects={gear:[]},vimKitRemaining=()=>true,vimRockClearance=()=>1,densityDistance=()=>-2,
 mix=(x,y,k)=>x+(y-x)*k,itemGroundAt=()=>-25,vimLandTaskFamily=t=>t.kind,readSheet=v=>v.sheet;
${lib}
const L=tideLab;L.init();L.birth('Luma');
const a=L.state().actors[1],b=L.state().actors[0],C=L.C;
const initial=JSON.stringify(TIDE_BASE),z=C.speak(a,'frage',0);
console.log('Sample:',z);assert(z.length>1);
assert.throws(()=>C.register('bad',{...TIDE_BASE,W:[NaN]}));
const oldBias=L.bias('gear');
L.result(vim,{kind:'gear'},false);L.result(vim,{kind:'gear'},false);
assert(L.bias('gear')<oldBias);
for(let i=0;i<6500;i++){
 F[0]=.004*i;F[2]=Math.sin(i/120)*2;
 L.step(vim,.1);
}
assert(L.state().enabled);assert(a.skill[0]>=2);assert(a.skill[1]>0);
assert(a.head.some(n=>n!==0));assert(a.social[b.id].contacts>=9);
a.energy=.03;a.next=0;L.step(vim,.1);assert(b.social[a.id].help>0);
console.log('skills',a.skill,'stage',a.phase,'contacts',a.social[b.id].contacts,'actions',Object.keys(a.stats));
assert(a.skill[2]>=3&&a.skill[3]>=2);
assert(a.lex.some(n=>n!==0));assert.equal(JSON.stringify(TIDE_BASE),initial);
const snapshot=L.pack(L.bundle());
assert.throws(()=>L.unpack({...snapshot,text:snapshot.text+' '}));
const copy=L.unpack(snapshot);L.install(copy);
assert.deepEqual(L.state().actors[1],a);
L.birth('Echo');assert.notEqual(L.state().actors[2].id,a.id);assert(L.state().actors[2].head.every(x=>x===0));
assert.equal(L.state().actors[1].skill[2],a.skill[2]);assert.equal(L.state().actors[2].facts.length,0);
const malformed=L.unpack(snapshot);malformed.state.actors[0].head=[];assert.throws(()=>L.install(malformed));
Math.random=old;
console.log('PASS: offline model, agency, care, revision, adaptation, snapshot integrity, isolation.');
`);run(assert);
