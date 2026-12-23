import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const html=readFileSync(process.argv[2],'utf8');
const start=html.indexOf('function vimCanFlyDrone('),end=html.indexOf('const VIM_CAMERA_NAMES',start);
assert(start>=0 && end>start);
const flags={roof:false,cave:false,station:false};
const env={F:[0,2,0,0,0],CX:0,CY:1,CZ:2,YAW:3,TIME:4,
  xrRun:null,walking:true,VIM_SELFIE_DRONE:'selfie-drone',
  localSeaElevation:()=>.18,landFooting:()=>.3,densityDistance:()=>-2,vimRockClearance:()=>2,
  islandScenery:{trunks:[[6,0,.4,0,1]]},shoreGardens:[],cliffVegetation:[],blocksIslandWalk:()=>false,
  floor:Math.floor,clamp:(v,a,b)=>Math.max(a,Math.min(v,b)),atan2:Math.atan2,vimIslandRoofAt:()=>flags.roof,caveModeAt:()=>flags.cave,stationDryAt:()=>flags.station,
  sin:Math.sin,cos:Math.cos,exp:Math.exp,min:Math.min,max:Math.max,hypot:Math.hypot,
  mix:(a,b,t)=>a+(b-a)*t, turnDelta:(a,b)=>a-b,
  lookVim:(x,y,z,tx,ty,tz)=>({yaw:Math.atan2(tx-x,z-tz),pitch:Math.atan2(ty-y,Math.hypot(tx-x,z-tz))})
};
const {canFly,point,frame,tree}=vm.runInNewContext(html.slice(start,end)+'\n({canFly:vimCanFlyDrone,point:vimDroneDestination,frame:vimDroneCamera,tree:vimDroneTreeBlocked})',env);
const a={life:{gear:new Set()}};
assert(!canFly(a));
a.life.gear.add(env.VIM_SELFIE_DRONE);
assert(canFly(a));
env.walking=false;
assert(!canFly(a)); env.walking=true;
for(const flag of ['roof','cave','station']){
  flags[flag]=true;
  assert(!canFly(a),flag);
  flags[flag]=false;
}
assert(!canFly({...a,raftRide:{}}));
assert(!canFly({...a,coastMotion:{kind:'shore-jump'}}));
env.xrRun={};assert(!canFly(a));env.xrRun=null;
assert(tree(6,4,0,.42),'crown is detected above trunk height');
assert(tree(6,1,0,.42),'trunk is detected');
assert(!tree(6,7,0,.42),'free flight above the crown');
assert(point(0,2,0,0,2,8)[1]>point(0,2,0,0,2,0)[1]+8);
assert(point(0,2,0,0,3,7)[1]>14);
env.F[3]=-Math.PI/2;
const avoidsCrown=frame({...a},0,2,0,.033);
assert(avoidsCrown?.y>6.05,'an obstructed follow position diverts above or around the crown');
assert(!tree(avoidsCrown.x,avoidsCrown.y,avoidsCrown.z,.42));
env.F[3]=0;
const first=frame(a,0,2,0,.033);
a.droneFlight.mode=1;
for(let i=1;i<200;i++){
  env.F[4]=i*.033;
  const shot=frame(a,0,2,0,.033);
  assert(shot?.y>1.33,'always flies above waves');
}
const last=a.droneFlight.position;
assert(Math.hypot(first.x-last[0],first.z-last[2])>2,'orbit progresses');
console.log('PASS: drone is gated by discovery and open dry ground; the flight paths stay above water.');
