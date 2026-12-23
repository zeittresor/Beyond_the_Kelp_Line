import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const html = readFileSync(process.argv[2], 'utf8');
function section(first,last,from=0,optional=false){
  const start=html.indexOf(first,from);
  if(optional && start<0) return '';
  const end=html.indexOf(last,start);
  assert.ok(start>=0 && end>start,first);
  return html.slice(start,end);
}

const helpers=section('function savedHeightCeiling(','function validSavePose(',0,true)+
  section('function validWaypointPosition(','try {\n  const saved=JSON.parse(localStorage.getItem(chartKey)',0,true);
const browserStorage=section('try {\n  const saved=JSON.parse(localStorage.getItem(chartKey)','function saveMap()');
const importPoints=section('  const ids=new Set();\n  const points=diver.points.map','  let holdingFlare=false;',html.indexOf('function parseSaveGame('));
const options={max:Math.max,hypot:Math.hypot,WALK_EYE:1.62,DIVE_LIMIT:-365,
  LAKE_RADIUS:600,COAST_MARGIN:68,cliffLookout:{top:{x:0,z:-597,y:23}}};
const lookout={id:'u-lookout',name:'Nordausguck',x:0,y:24.62,z:-597};
const tooHigh={id:'u-high',name:'Ungültig',x:0,y:100,z:-597};
const elsewhere={id:'u-elsewhere',name:'Ungültig',x:100,y:24.62,z:20};
function fromStorage(points){
  const context={...options,localStorage:{getItem:()=>JSON.stringify({points})},chartKey:'waypoints',expandedWorld:true,waypoints:[]};
  vm.runInNewContext(helpers+'\n'+browserStorage,context);
  return context.waypoints;
}
function fromFile(points,cliffLookout=options.cliffLookout){
  return vm.runInNewContext(helpers+'\n'+importPoints+'\nJSON.stringify(points);',{...options,cliffLookout,diver:{points}});
}

assert.deepEqual(JSON.parse(JSON.stringify(fromStorage([lookout,tooHigh,elsewhere]))),[lookout]);
assert.deepEqual(JSON.parse(fromFile([lookout])),[lookout]);
for(const point of [tooHigh,elsewhere]) assert.throws(()=>fromFile([point]),/format/);
assert.throws(()=>fromFile([lookout],null),/format/);
const regular={id:'u-basin',name:'Am Grund',x:10,y:-30,z:10};
assert.deepEqual(JSON.parse(fromFile([regular])),[regular]);
console.log('PASS: Nordausguck waypoint survives browser storage and file import.');
