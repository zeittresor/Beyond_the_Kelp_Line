import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const html=readFileSync(process.argv[2],'utf8');
function slice(start,end){
 const at=html.indexOf(start),stop=html.indexOf(end,at+start.length);
 assert(at>=0&&stop>at,start);
 return html.slice(at,stop);
}
const handlers={},storage={};
const run=vm.runInNewContext(slice('const BKL_GAME_VERSION=', '\ntry {\nconst BLENDER_ASSETS=')+
 '({get:()=>JSON.parse(JSON.stringify(saveFaults)),record:recordGameFault,version:BKL_GAME_VERSION})',
 {localStorage:storage,addEventListener:(key,handler)=>handlers[key]=handler,
  keep:(key,v)=>{storage[key]=v;}});
assert.equal(run.version,html.match(/const BKL_GAME_VERSION='([^']+)'/)[1]);
assert.equal(run.get().length,0);
handlers.error({target:{nodeName:'IMG'}});
assert.equal(run.get().length,0,'resource load warnings are not JS exceptions');
const testFault=new TypeError("Invalid joint at file:///private/saves/a.html:24:6");
testFault.stack='poseHand@https://example.test/secret?token=blocked:24:6';
handlers.error({error:testFault});
handlers.error({error:testFault});
assert.equal(run.get()[0].count,2);
assert.match(run.get()[0].message,/Invalid joint/);
assert.match(run.get()[0].where,/poseHand@:24:6/);
assert.doesNotMatch(JSON.stringify(run.get()),/secret|token|private/);
for(let i=0;i<13;i++) handlers.unhandledrejection({reason:new Error('failed '+i)});
assert.equal(run.get().length,8);
assert.equal(JSON.parse(storage.bklRecentFaults).length,8);
assert.match(html,/format:SAVE_FORMAT,version:1,gameVersion:BKL_GAME_VERSION/);

const floor=(x,z)=>Math.max(1.45,12-1.05*x)+.025*Math.cos(z);
const surface=(x,z)=>({floor:floor(x,z),grade:x<10?1.05:.05});
const env={
 F:[0],TIME:0, localSeaElevation:()=>.12, hypot:Math.hypot,max:Math.max,min:Math.min,abs:Math.abs,
 vimLandRockGrade:surface,landFooting:floor,vimLandSite:()=>({id:'shelf'}),VIM_ROCK_LIMIT:2.62,
 blocksIslandWalk:(x,z)=>x>2.6&&x<3.7&&Math.abs(z)<1.5,
 vimScrambleStep:(x,z,nx,nz)=>!(nx>2.6&&nx<3.7&&Math.abs(nz)<1.5),
 vimFirmShore:(x,z)=>x>10 && floor(x,z)>1.1,
};
const solver=vm.runInNewContext(slice('const VIM_HILL_STEP=', 'function vimExposedHill(')+'({plan:planVimHillEscape,edge:vimHillEdge})',env);
const route=solver.plan(0,0);
assert(route && !route.partial && route.end[0]>10);
let from=[0,0];
for(const to of route.path){
 assert(Math.hypot(to[0]-from[0],to[1]-from[1])<.92,'actual small contour steps');
 assert(solver.edge(...from,...to,surface(...from),surface(...to)),'route stays clear and dry');
 from=to;
}
assert(route.path.some(([x,z])=>x>2.6&&x<3.7&&Math.abs(z)>1.5),'goes around the obstacle');
assert.equal(solver.edge(0,0,1,0,surface(0,0),{grade:0,floor:-1}),false);
env.vimScrambleStep=()=>false;
assert.equal(solver.plan(0,0),null,'no teleport or dive out of a blocked start');
console.log('PASS: bounded fault metadata, build stamp, and a collision-checked descent around an obstacle.');
