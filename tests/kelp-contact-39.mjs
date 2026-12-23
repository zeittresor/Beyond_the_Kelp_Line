import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const html=readFileSync(process.argv[2],'utf8');
const range=(start,end)=>{
  const at=html.indexOf(start),stop=html.indexOf(end,at+start.length);
  assert(at>=0&&stop>at,start);
  return html.slice(at,stop);
};

const audio=vm.runInNewContext(range('function holdAudioParam(', '// called on every click / key / touch')+'holdAudioParam');
const calls=[];
audio({value:.27, cancelScheduledValues(at){calls.push(['cancel',at]);},
  setValueAtTime(value,at){calls.push(['write',value,at]);}}, 6.05);
assert.deepEqual(calls,[['cancel',6.05],['write',.27,6.05]]);
audio({cancelAndHoldAtTime(at){calls.push(['native',at]);}}, 7);
assert.deepEqual(calls.at(-1),['native',7]);

const F=[0];
const diagnostics=vm.runInNewContext(range('const VIM_DEBUG_LOG_LIMIT=','function vimDebugPosition()')+
    `;vimDebugLogging=true;({event:vimDebugEvent,log:vimDebugLog})`,
  {settings:{debugMode:true},F,TIME:0});
for(let i=0;i<60;i++){
  F[0]=i/10;
  diagnostics.event('audio-error',{message:'missing AudioParam'});
  diagnostics.event('sample',{xyz:[i,0,0]});
}
const errors=diagnostics.log.filter(e=>e.event==='audio-error');
assert.equal(errors.length,1);
assert.equal(errors[0].count,60);
assert.equal(diagnostics.log.filter(e=>e.event==='sample').length,60);

let stone=false,foliage=false;
const VIM_TENT_WIDTH=1.22,VIM_TENT_LENGTH=1.51;
const decor=[];
const tentAt=vm.runInNewContext(range('function vimTentHitsDecor(', 'function recoverVimTentSite(')+'vimTentGround',{
  VIM_TENT_WIDTH,VIM_TENT_LENGTH,dryShelfDecor:decor,F,TIME:0,
  max:Math.max,min:Math.min,abs:Math.abs,hypot:Math.hypot,
  vimBuildOverlap:()=>false,cenoteLandClear:()=>true,localSeaElevation:()=>0,terrainFooting:()=>2,
  vimLocal:(_t,u,v)=>[u,v],vimTentLocal:(_t,x,z)=>[x,z],
  rockFooting:(x,z)=>stone&&Math.abs(x-.42)<.01&&Math.abs(z-.37)<.01?2.45:-Infinity,
  vimRockClearance:()=>1,
  vimMusicSeatClear:()=>!foliage,
});
const tent={x:0,z:0,y:2.065,heading:0};
assert.equal(tentAt(tent),2.065);
stone=true;
assert.equal(tentAt(tent),null,'reject a boulder inside the footprint, between center and corner probes');
stone=false;
decor.push({x:.68,y:2,z:-.91,h:.84,r:.32});
assert.equal(tentAt(tent),null,'reject decoration that is not a walk collider');
decor.length=0;foliage=true;
assert.equal(tentAt(tent),null,'reject dense foliage');
foliage=false;

const bridge=vm.runInNewContext(range('function cenoteBridgeLayout(', 'function makeCenoteLip(')+
  `({deck:cenoteBridgeFooting,landings:cenoteLadderLandings})`,{
  CENOTE_ATOLL:{x:220,z:212},WALK_EYE:1.62,caveShelfGround:()=>4.2,max:Math.max,abs:Math.abs,
  mix:(x,y,u)=>x+u*(y-x),sstep:(a,b,x)=>{const u=Math.max(0,Math.min(1,(x-a)/(b-a)));return u*u*(3-2*u);},
});
assert(Number.isFinite(bridge.deck(224.14,212)));
assert.equal(bridge.deck(224.14,213.1),undefined,'no invisible support to either side');
assert.equal(bridge.deck(220,212),undefined);
const {top,lower,hinge}=bridge.landings();
assert(Math.abs(top[1]-bridge.deck(top[0],top[2])-1.62)<1e-10);
assert(lower[1]<0&&hinge[1]>5);
console.log('PASS: AudioParam fallback, log aggregation, full tent footprint, and supported ladder deck.');
