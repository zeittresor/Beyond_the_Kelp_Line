import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const html=readFileSync(process.argv[2],'utf8');
function section(first,last){
  const start=html.indexOf(first);
  const end=html.indexOf(last,start);
  assert.ok(start>=0&&end>start,first);
  return html.slice(start,end);
}

const code=section('function validWaypointPosition(','function validWaypointId(')+
  section('function savedHeightCeiling(','function validSavePose(')+
  section('function inChartWater(','function chartFloor(')+
  section('function draftWaypoint(','chart.onclick=');
const ui={value:'existing',focus(){}};
const context=vm.createContext({
  mapSelection:'existing',mapDraft:null,mapList:ui,mapName:ui,status:'',
  $:()=>({}),setLocalized(_control,text){context.status=text;},refreshMapSelection(){},
  hypot:Math.hypot,max:Math.max,atan2:Math.atan2,coastlineRadius:(_angle,radius)=>radius,
  radiusLimit:600,LAKE_RADIUS:600,COAST_MARGIN:68,DIVE_LIMIT:-365,WALK_EYE:1.62,
  cliffLookout:{top:{x:0,z:-597,y:23}}
});
vm.runInContext(code,context);
const draft=(x,y,z)=>vm.runInContext('draftWaypoint('+[x,y,z].join(',')+');',context);

draft(0,0,-605);
assert.equal(context.mapDraft,null,'Off-map positions must not create invisible waypoints.');
assert.equal(context.mapSelection,'existing','Invalid positions preserve the current selection.');
assert.ok(context.status);
draft(20,25,30);
assert.equal(context.mapDraft,null,'Positions that cannot be reloaded must not be drafted.');
draft(0,24.62,-597);
assert.deepEqual(JSON.parse(JSON.stringify(context.mapDraft)),{x:0,y:24.62,z:-597});
assert.equal(context.status,'');
draft(20,-22,30);
assert.deepEqual(JSON.parse(JSON.stringify(context.mapDraft)),{x:20,y:-22,z:30});
console.log('PASS: only visible and reloadable coordinates can become a waypoint draft.');
