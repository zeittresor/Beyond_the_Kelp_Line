import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const html=readFileSync(process.argv[2],'utf8');
function section(a,b){
  const i=html.indexOf(a), j=html.indexOf(b,i);
  assert(i>0 && j>i);return html.slice(i,j);
}
const loop=vm.runInNewContext(section('function turnDelta(', 'function nearDriftObstacles(')+
  section('function vimTurnLoop(', 'function freeTurningVim(')+'vimTurnLoop',
  {...Object.fromEntries(['sin','cos','atan2','hypot','abs','PI'].map(k=>[k,Math[k]])),TAU:Math.PI*2});
function trial(pose,props=()=>({}),duration=30){
  const actor={};
  for(let i=0;i<=duration*5;i++){
    const t=i/5;
    Object.assign(actor,{time:t},props(t));
    if(loop(actor,...pose(t))) return t;
  }
  return null;
}
const spin=t=>[0,0,0,t*1.1];
const moving=t=>({course:{water:true},goal:t%2<1?{}:null});
assert.equal(trial(spin,moving),12);
assert.equal(trial(t=>[.5*Math.sin(t),0,0,Math.PI+1.3*Math.sin(t)],moving),12);
assert.equal(trial(t=>[0,0,0,t*.41],moving),12);
assert.equal(trial(spin,()=>({nextUnstick:10})),22);
assert.equal(trial(spin,moving,11),null);
assert.equal(trial(t=>[0,-t*.5,0,t*2],moving),null);
assert.equal(trial(t=>[t,0,0,t*2],moving),null);
assert.equal(trial(t=>[0,0,0,t%2>1?-3.12:3.12],moving),null);
assert.equal(trial(t=>[0,0,0,Math.min(t*.5,Math.PI)]),null);
assert.equal(trial(()=>[0,0,0,0]),null);
for(const action of ['read','sleep','sun','dance','weatherWait'])
  assert.equal(trial(spin,()=>({landAction:{kind:action}})),null);
for(const props of [{surfaceSurvey:{}},{coastMotion:{}},{stationTrip:{stage:0}},{raftRide:{}},
                    {quadRide:{}},{caveTrip:{rest:true}},{waterPickup:{reachingAt:0}},{lookoutPause:40}])
  assert.equal(trial(spin,()=>props),null);
assert.equal(trial(spin,t=>({landAction:t>=10&&t<12?{kind:'read'}:null})),24);
console.log('PASS: spin, alternate turns, changing goals, 3D progress, protected activities and cooldown.');
const F=[0,0,0,0,0,0,0,0],actor={view:{}};
const step=vm.runInNewContext(section('function turnDelta(', 'function nearDriftObstacles(')+
    section('function stepVimRoll(', 'function paintVimStatus(')+'stepVimRoll',{
  ...Object.fromEntries(['sin','cos','atan2','hypot','abs','PI','exp','min'].map(k=>[k,Math[k]])),
  F,CX:0,CY:1,CZ:2,YAW:3,PIT:4,VX:5,VY:6,VZ:7,walking:false,WALK_EYE:1.6,
  landFooting:(x,z)=>1+x*.1,vimPose:()=>F.slice(0,5),mix:(x,y,f)=>x+(y-x)*f,
  sstep:(x,y,v)=>{const a=Math.min(1,Math.max(0,(v-x)/(y-x)));return a*a*(3-2*a)},
  clamp:(v,a,b)=>Math.max(a,Math.min(v,b)),vimRollStepClear:()=>true,
  easeVimView(){},finishVimRollRoute(){}
});
for(const ground of [true,false]){
  const y=ground?2.6:-21;
  F.splice(0,3,0,y,0);
  actor.unstickRoll={from:[0,y,0],to:[2,y,0],ground,elapsed:0,yaw:1};
  for(let n=0;n<100 && actor.unstickRoll;n++){
    const x=F[0];step(actor,1/30);
    assert(F.every(Number.isFinite));
    assert(F[0]>=x && F[0]-x<.12);
    assert(Math.abs(F[1]-(ground?y+F[0]*.1:y))<.00001);
  }
  assert(!actor.unstickRoll && F[0]===2);
  assert.deepEqual(F.slice(5),[0,0,0]);
}
console.log('PASS: gradual roll on sloping terrain and in water, stationary at completion.');
