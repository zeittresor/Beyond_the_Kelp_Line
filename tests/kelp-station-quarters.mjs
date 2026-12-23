import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const html=readFileSync(process.argv[2],'utf8');
function slice(start,end){
  const i=html.indexOf(start),j=html.indexOf(end,i);
  assert(i>0 && j>i);
  return html.slice(i,j);
}
const F=[8.85,-31.515,1.3,0,0,0];
const context={F,CX:0,CY:1,CZ:2,VX:3,VY:4,VZ:5,walking:true,
  expandedWorld:true,STATION_Y:-31,REGIONS:[{x:0,z:0}],WALK_EYE:1.62,
  mix:(x,y,t)=>x+(y-x)*t,stationThroatAxis:()=>2.10};
for(const name of ['min','max','abs','exp','hypot','sin','cos']) context[name]=Math[name];
const {move,dry}=vm.runInNewContext([
  slice('const STATION_LOCK=','function normalizeStationLock('),
  slice('function stationViewAt(', 'function stationLockDensity('),
  slice('function walkPlayerStation(', '// Unmarked locations.'),
  '({move:walkPlayerStation,dry:stationDryAt})'
].join('\n'),context);
function walk(yaw,dist){
  F[3]=F[5]=0;
  for(let i=0;i<Math.round(60*(dist/2.15+.075));i++){
    move(1/60,yaw,1,0,false);
    assert(dry(...F),'Every step stays on the dry deck');
  }
}
walk(0,17.1);
assert(F[2]<-15.6);
walk(-Math.PI/2,16.65);
assert(F[0]<-7.5);
walk(0,2);
assert(F[2]>-16.3,'Bunk blocks player');
walk(Math.PI,.5);
walk(Math.PI/2,16.65);
walk(Math.PI,17);
assert(F[2]>0 && F[0]>8);
assert(!dry(6,-31.515,-8),'Water remains outside the passage');
console.log('PASS: player crosses both modules, stops at a bunk and returns to lab.');
