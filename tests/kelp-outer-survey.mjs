import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const html=readFileSync(process.argv[2],'utf8');
function section(a,b){
  const i=html.indexOf(a), j=html.indexOf(b,i);
  assert(i>0 && j>i);return html.slice(i,j);
}
const stored=new Map(),seenSites=new Set();
const context={relics:[],abs:Math.abs,hypot:Math.hypot,seenSites,expandedWorld:true,REGIONS:[],loot:[],
  cliffLookout:null,ISLAND_LANDING:[1,0,1],diveLocations:[],OUTER_EXPEDITION_FIELDS:[],
  waypoints:[],vim:null,mapPlaces:null,densityDistance:()=>-1,updateAchievements(){},
  keep:(k,v)=>stored.set(k,v),$:()=>({querySelector:()=>({})}),setLocalized(){}};
const api=vm.runInNewContext(section('const ATLAS_SITES=', '// Segmented blades')+
  'const findSites=ATLAS_SITES.map((s,i)=>({...s,y:-20-i}));'+
  section('function updateFinds(', 'const LIFE =')+section('function builtInMapPoints()', 'function mapPixel(')+
  '({findSites,updateFinds,chartPoints,mapPoint})', context);
const points=()=>api.chartPoints().filter(p=>p.feature==='atlas');
assert.equal(points().length,6);
assert.equal(new Set(points().map(p=>p.id)).size,6);
for(const p of points()){
  assert(Math.hypot(p.x,p.z)>700 && !p.surveyed && p.clue);
  assert.equal(api.mapPoint(p.id).name,p.name);
  assert.equal(api.updateFinds(api.findSites,p.x,0,p.z,1),0);
  assert.equal(api.updateFinds(api.findSites,p.x+20,p.y,p.z,1),0);
  assert.equal(api.updateFinds(api.findSites,p.x,p.y,p.z,1),5.5);
  assert.equal(api.updateFinds(api.findSites,p.x,p.y,p.z,2),0);
  assert(api.mapPoint(p.id).surveyed);
}
assert.equal(JSON.parse(stored.get('costaDiscoveries')).length,6);
context.vim={seen:new Set([points()[1].name])};
assert.equal(points().filter(p=>p.surveyed).length,1);
console.log('PASS: six navigable sites, depth and distance, unique discovery records and independent VIM sightings.');
