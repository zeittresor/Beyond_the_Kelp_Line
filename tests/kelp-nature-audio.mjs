import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const html=readFileSync(process.argv[2],'utf8');
const start=html.indexOf('const NIGHT_INSECT_SITES='),end=html.indexOf('function mkSound(ac)',start);
assert(start>=0 && end>start);
const sstep=(low,hi,n)=>{
  const t=Math.max(0,Math.min(1,(n-low)/(hi-low)));
  return t*t*(3-2*t);
};
const env={hypot:Math.hypot,max:Math.max,min:Math.min,floor:Math.floor,exp:Math.exp,sin:Math.sin,cos:Math.cos,TAU:Math.PI*2,PI:Math.PI,
  mix:(a,b,t)=>a+(b-a)*t,sstep,clamp:(n,a,b)=>Math.max(a,Math.min(b,n)),
  coastBirdPosition:(c,i)=>[c.x+i*.5,4,c.z],
  coastBirds:{colonies:[]},coastWildlife:[],
  F:[0],TIME:0,shoreGardens:[],islandScenery:{trunks:[]},
  vimRestSites:()=>[{id:'home',x:0,z:0,rx:22,rz:22},{id:'atoll',x:800,z:800,rx:32,rz:32}],
  landFooting:()=>2,blocksIslandWalk:()=>false,vimIslandRoofAt:()=>false,
  activeVimFires:()=>[],
  setMixGain(target,value){target.value=value;},
};
const {gate,source,weather,birds,sample,build}=vm.runInNewContext(html.slice(start,end)+
  '\n({gate:surfaceNatureGate,source:coastalAudioSource,weather:cricketWeather,birds:nearbyCallingBirds,sample:natureVoiceSample,build:buildCoastalNature})',env);
const air={active:true,y:.22,sea:.1,interior:false};
assert(gate(false,air));
assert(!gate(false,{...air,y:.16}),'a small crest does not turn calls back on');
assert(gate(true,{...air,y:.079}),'hysteresis avoids rapid changes at the waterline');
assert(!gate(true,{...air,y:-.04}));
assert(!gate(false,{...air,interior:true}));
assert(!gate(false,{...air,active:false}));
assert.equal(weather(.8,0,0),0);
assert.equal(weather(0,.84,0),0);
assert(weather(0,0,.91)<weather(0,0,.1));
assert(source([0,2,0],[4,2,0],[1,24],[1,0]).pan>0);
assert.equal(source([0,2,0],[0,2,36],[1,24],[1,0]),null);
const flock=[
  {x:52,z:0,r:45,count:3,shore:'home'},
  {x:-14,z:3,r:37,count:2,shore:'tern'},
  {x:209,z:0,r:41,count:3,shore:'atoll'},
];
const calls=birds(flock,[0,3,0],[1,0],4,new Set());
assert.equal(calls.length,5,'distant colony not audible');
assert.equal(calls[0].kind,'tern');
assert(calls.some(row=>row.kind==='gull'));
assert(calls[0].pan<0);
for(const kind of ['gull','tern','cricket','fire','pop']){
  const a=sample(kind,24000,529),b=sample(kind,24000,1971);
  assert(a.every(Number.isFinite));
  const energy=Math.sqrt(a.reduce((sum,n)=>sum+n*n,0)/a.length);
  assert(energy>.010 && energy<.48,kind+' plausible level');
  assert(a[0]===0);
  assert.notDeepEqual(a,b,kind+' variations');
}
const sources=[],params=[];
function makeNode(){
  const p={value:0},node={connect(){},disconnect(){},gain:{value:0},pan:{value:0},
    frequency:{value:0},Q:{value:0},playbackRate:p,start(t){sources.push({node,t});}};
  params.push(node);
  return node;
}
const ac={sampleRate:24000,createGain:makeNode,createBiquadFilter:makeNode,
 createStereoPanner:makeNode,createBufferSource:makeNode,
 createBuffer:(_,length)=>({getChannelData:()=>new Float32Array(length),length})};
const update=build(ac,{}, {},()=>.5);
const dry={enabled:true,aboveLand:true,interior:false,sea:0,light:0,rain:0,wind:.1,
  windTurbulence:1,right:[1,0],cover:false};
assert.equal(sources.length,3,'two fire loops and foliage run but start silent');
function probe(from,to,position,flags=dry){
  for(let t=from;t<=to;t+=.25) update(t,position,flags);
}
probe(0,6,[0,3,0],{...dry,light:.9});
assert.equal(sources.length,3,'no daytime crickets or birds without nearby birds');
probe(6.25,11,[0,3,0]);
assert(sources.slice(3).some(s=>s.node.buffer.length===Math.ceil(1.58*ac.sampleRate)),'night cricket phrase');
const afterCrickets=sources.length;
probe(11.25,18,[800,3,800]);
assert.equal(sources.length,afterCrickets,'bare atoll has no insects');
env.coastBirds.colonies=[{x:10,z:0,r:40,count:2,shore:'tern'}];
probe(18.25,25,[0,3,0],{...dry,aboveLand:false,light:.87});
assert(sources.slice(afterCrickets).some(s=>s.node.buffer.length===Math.ceil(1.55*ac.sampleRate)),'shore birds audible over water');
const afterBirds=sources.length;
env.activeVimFires=()=>[{x:3,y:2,z:0}];
probe(25.25,31,[0,3,0],{...dry,light:.89});
assert(sources.slice(afterBirds).some(s=>s.node.buffer.length===Math.ceil(.32*ac.sampleRate)),'burning fire pops');
const beforeDive=sources.length;
probe(31.25,60,[0,-3,0],{...dry,aboveLand:false,light:.9});
assert.equal(sources.length,beforeDive,'underwater stops scheduling outdoor audio');
assert.equal(params[0].gain.value,0,'underwater outdoor bus silent');
env.activeVimFires=()=>[];
probe(60.25,66,[0,3,0],{...dry,light:.9});
assert(!sources.slice(beforeDive).some(s=>s.node.buffer.length===Math.ceil(.32*ac.sampleRate)),'extinguished fire stays silent');
assert.equal(params[2].gain.value,0);
assert.equal(params[4].gain.value,0);
console.log('PASS: coastal audio follows birds, island night insects, active fires, weather and the waterline.');
