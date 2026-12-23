import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const html=readFileSync(process.argv[2],'utf8');
function section(first,last){
  const start=html.indexOf(first);
  const end=html.indexOf(last,start);
  assert.ok(start>=0 && end>start,first);
  return html.slice(start,end);
}

const code=section("const worldMap=$('world-map')","function chartFloor(")+
  section('function savedHeightCeiling(','function validSavePose(');
const near={id:'u-near',x:10,y:-30,z:10,name:'Kelp'};
const far={id:'u-far',x:500,y:-40,z:0,name:'Außenriff'};
const coreMark={id:'u-core',x:25,y:-5,z:10,name:'Kern'};
const expandedMark={id:'u-expanded',x:30,y:-20,z:0,name:'Erweitert'};
const legacy=JSON.stringify({points:[near,far],target:far.id});
const storage=new Map([['costaMapWaypoints',legacy]]);
function openWorld(expandedWorld,change){
  const radiusLimit=expandedWorld?600:150;
  const context={...Math, hypot:Math.hypot,max:Math.max,atan2:Math.atan2,expandedWorld,radiusLimit,
    LAKE_RADIUS:600,COAST_MARGIN:68,DIVE_LIMIT:-365,WALK_EYE:1.62,cliffLookout:null,
    coastlineRadius:(_angle,radius)=>radius,$:()=>({}),change,
    localStorage:{getItem:key=>storage.get(key),setItem:(key,value)=>storage.set(key,value)}};
  vm.createContext(context);
  vm.runInContext(code,context);
  if(change) vm.runInContext('waypoints.push(change); mapTarget=change.id; saveMap();',context);
  return JSON.parse(vm.runInContext('JSON.stringify({points:waypoints,target:mapTarget});',context));
}
assert.deepEqual(openWorld(false),{points:[near],target:''});
assert.deepEqual(openWorld(true,expandedMark),{points:[near,far,expandedMark],target:expandedMark.id});
assert.deepEqual(openWorld(false,coreMark),{points:[near,coreMark],target:coreMark.id});
assert.deepEqual(openWorld(true),{points:[near,far,expandedMark],target:expandedMark.id});
assert.equal(storage.get('costaMapWaypoints'),legacy);
console.log('PASS: each world preserves its own map data while migrating valid legacy points.');

storage.delete('bklCoreMapWaypoints');
const obsolete=Array.from({length:100},(_,i)=>({...far,id:'u-obsolete'+i}));
const malformed={...near,id:'u-contains spaces'};
const usable=Array.from({length:101},(_,i)=>({...near,id:'u-good'+i}));
storage.set('costaMapWaypoints',JSON.stringify({points:[...obsolete,malformed,...usable],target:'u-good0'}));
const restored=openWorld(false);
assert.deepEqual(restored.points,usable.slice(0,100),'Filtered entries do not consume the 100 valid waypoint slots.');
assert.equal(restored.target,'u-good0');
console.log('PASS: stored waypoint limits are applied to valid points after migration.');
