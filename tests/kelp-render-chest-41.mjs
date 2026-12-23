import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const html=readFileSync(process.argv[2],'utf8');
function slice(start,end,source=html){
  const at=source.indexOf(start),stop=source.indexOf(end,at+start.length);
  assert(at>=0&&stop>at,start);
  return source.slice(at,stop);
}
const url=vm.runInNewContext(slice('function gameOutputURL(','function restartGameOutput(')+'gameOutputURL',{URL});
assert.equal(url('https://game.example/?ausgabe=kompatibel&welt=kern#menu','direkt'),'https://game.example/?ausgabe=direkt&welt=kern#menu');
assert.equal(url('file:///D:/Game/play.html?extra=1','direkt'),'file:///D:/Game/play.html?extra=1&ausgabe=direkt');
assert.match(html, /\$\('direct-output-option'\)\.hidden=!readbackOutput/);

const clamp=(v,l,h)=>Math.max(l,Math.min(v,h));
const sstep=(a,b,x)=>{const u=clamp((x-a)/(b-a),0,1);return u*u*(3-2*u);};
const motion=vm.runInNewContext('const VIM_BEACH_LID_ANGLE=1.28;'+slice('function vimBeachChestMotion(','function vimBeachChestLid(')+'vimBeachChestMotion',{clamp,sstep,max:Math.max,sin:Math.sin});
for(const duration of [2.6,2.9]){
  const m=f=>motion(duration*f,duration);
  assert.equal(m(0).angle,0);
  assert.equal(m(0).crouch,0);
  assert.equal(m(.20).commit,false);
  assert(m(.4).angle>1.2);
  assert(m(.50).rummage>.9);
  assert(m(.55).commit && m(.55).crouch===1);
  assert(!motion(duration*.55,duration,.2).commit);
  assert(!m(.8).commit);
  assert(m(.82).angle<m(.70).angle);
  assert.equal(m(.95).angle,0);
  assert.equal(m(1).crouch,0);
}
const env={
  ...Object.fromEntries(['sin','cos','hypot','min','max'].map(k=>[k,Math[k]])),clamp,sstep,
  mix:(x,y,f)=>x+(y-x)*f, isVimInstrument:()=>true,
  rotateVimJoint:(_,v)=>v,
  vimDot:(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0),vimSwimJointFrame:()=>[0,0,0,1],
  vimChain:(index,s,w,pole,r,c)=>{c.set(index+1,[r,[.2,.25,.3]]);c.set(index+2,[r,w]);},
  vimGuitarArmClearance:()=>NaN
};
const hand=vm.runInNewContext(slice('function vimInstrumentHand(','\nfunction ',html)+'vimInstrumentHand',env);
env.vimInstrumentHand=hand;
const poison={kind:'guitar',fret:NaN,gesture:NaN,musicEvent:{tab:{string:NaN,fret:NaN}}};
assert(hand(-1,poison).grip.every(Number.isFinite));
const start='function poseVimSeatedHand(',end='function vimGroundSupport(';
const run=source=>vm.runInNewContext(slice(start,end,source)+'poseVimSeatedHand',env);
const arms=new Map();
const call=(fn,pose)=>fn(3,[0,0,0],{rotation:[0,0,0,1],position:[.1,.2,.3]},
  {grip:[.1,.2,.25]},{kind:'guitar',gesture:.3,settled:.9,...pose},{rotation:[0,0,0,1],point:p=>p},1,arms);
if(process.argv[3]){
  const base=readFileSync(process.argv[3],'utf8');
  assert.throws(()=>call(run(base)),/best is not iterable/);
  console.log('Reproduced 2.1.40 null arm candidate with an invalid clearance score.');
}
call(run(html));
assert.equal(arms.size,0,'keeps underlying pose if all guitar arm candidates are invalid');
env.vimGuitarArmClearance=()=>.034;
call(run(html));
assert.equal(arms.size,2,'a valid arm candidate is still applied');
console.log('PASS: mode and URL state, hinged chest timeline and commit window, safe guitar pose fallback');
const errorDetails=vm.runInNewContext(slice('function renderErrorDetails(','function reportGraphicsError(')+'renderErrorDetails',{tr:s=>s});
const error=new TypeError("best is null");
error.stack='poseVimSeatedHand@game.html:42:1';
assert.equal(errorDetails(error),'TypeError: best is null\nposeVimSeatedHand@game.html:42:1');
error.stack='TypeError: best is null\n    at poseVimSeatedHand (game.html:42:1)';
assert.equal(errorDetails(error),error.stack);
