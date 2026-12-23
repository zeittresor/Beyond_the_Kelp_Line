import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const html=readFileSync(process.argv[2],'utf8');
function slice(start,end){
  const i=html.indexOf(start),j=html.indexOf(end,i);
  assert(i>0 && j>i);
  return html.slice(i,j);
}
const F=[0,3.62,0,0,0],world={
  F,CX:0,CY:1,CZ:2,YAW:3,TIME:4,PI:Math.PI,TAU:Math.PI*2,WALK_EYE:1.62,
  localSeaElevation:()=>0,seaSideRadius:()=>300,radiusLimit:300,
  densityDistance:()=>-2,blocksIslandWalk:()=>false,walkStep:()=>2,
  uprightRockClearance:()=>1,vimRockClearance:()=>1,vimBodyClearance:()=>1,
  turnDelta:(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b)),
  clamp:(v,l,h)=>Math.max(l,Math.min(v,h)),mix:(a,b,t)=>a+(b-a)*t,
  sstep:(a,b,t)=>Math.max(0,Math.min(1,(t-a)/(b-a))),ceilLife:Math.ceil,
};
for(const name of ['atan2','min','max','abs','hypot','sin','cos']) world[name]=Math[name];
const floor=(x,z)=>z< -2?-6:2;
world.terrainFooting=world.landFooting=world.vimLandingGround=floor;
const {find,reject}=vm.runInNewContext([
  slice('function vimClearOffshore(', 'function vimLandExit('),
  slice('function vimShoreJump(', 'function beginVimShoreExit('),
  slice('function rejectVimBeach(', 'function beginVimLanding('),
  '({find:nearbyVimShoreExit,reject:rejectVimBeach})'
].join('\n'),world);
const m=find(0,3.62,0,0);
assert.equal(m.kind,'shore-jump');
assert(m.run.points.length>=4);
assert(Math.abs(m.arc(0)[2]-m.run.points.at(-1)[2])<1e-5);
assert(m.arc(.25)[1]>3.62);
assert.deepEqual([...m.arc(1)].map(n=>n.toFixed(5)),[...m.end].map(n=>n.toFixed(5)));
world.vimLandingGround=()=>2;
assert.equal(find(0,3.62,0,0),null,'No jump on solid ground');
const trip={port:{x:5,z:6},rejected:[],until:90,site:{id:'atoll'}};
reject({time:89},trip);
assert.equal(trip.site.id,'atoll');
assert.equal(trip.port,null);
assert(trip.until>170 && trip.rejected.length===1);
console.log('PASS: ledge, run-up, splash, blocked jump and retry on the same island.');
