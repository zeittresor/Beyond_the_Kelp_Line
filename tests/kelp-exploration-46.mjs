import fs from 'node:fs';
import assert from 'node:assert/strict';
const html=fs.readFileSync(process.argv[2],'utf8');
function part(a,b){
  const i=html.indexOf(a),j=html.indexOf(b,i);assert(i>0&&j>i,a);return html.slice(i,j)
}
const lib=new Function(`
const {atan2,abs,min,max,sin,cos,hypot,sqrt,PI,round,floor,exp,pow}=Math,TAU=2*PI;
const seaSideRadius=()=>1200,radiusLimit=1200,F=[0,0],TIME=0,YAW=1,LV=0,LAKE_RADIUS=1200,SHELF_JOIN=176,INNER_EXPEDITION_RADIUS=600,DIVE_LIMIT=-730;
const BU={VERTEX:1,INDEX:2},buf=data=>data,findSites=[],REGIONS=[{x:213,z:-55,name:'Station'}],
  OUTER_EXPEDITION_FIELDS=[],VOLCANIC_VENTS=[],CAVE_ENTRANCE=[55,-162,241],FIND_SITES=[{x:-320,z:-320,name:'Temple',feature:'temple'}],
  VIM_SEED_TYPES={lagoon:{name:'lagoon'},berry:{name:'berry'},fruit:{name:'fruit'},flower:{name:'flower'}},
  vimIslandObjects={gear:[]},dressingSurface=(x,z)=>-39+2*sin(x/19),
  itemGroundAt=(x,z)=>z>380?-245:dressingSurface(x,z),vimRockClearance=()=>2,densityDistance=(x,y,z)=>itemGroundAt(x,z)-y,
  walking=false,vimRandom=()=>.1,localSeaElevation=()=>0,vimStormWeather=()=>false,
  caveModeAt=()=>false,stationViewAt=()=>false,weather={},vimBodyClearance=()=>1,vimRestSites=()=>[],
  paintVimStatus=()=>{},turnDelta=(a,b)=>a-b,vimCell=()=>1,guideVimWater=(x,y,z,target)=>actor.course=target,
  vimPackAdd=(life,id,n)=>{life.seeds[id.slice(5)]+=n;return n};
let actor;
`+[
part('let _seed =','const ihash ='),part('let captureItemGrounding=false;','function shelfTerrain('),
part('function coastlineRadius(','function rockRimHeight('),part('const RAY_MODEL=', 'function surveyFauna('),
part('const ORCA_MODEL=', 'function lifeMesh('),part('function reedTuft(','function umbrellaAlgae('),
part('function dressingNormal(','function makeIslandReefs('),part('function branchReefCoral(','function makeDeepWallReefs('),
part('function vimPropShaft(','function makeVimVolleyball('),
part('const benthicCells=', 'function drawShelfCells('),part('function vimPoiTins(', 'const VIM_KIT='),
part('function vimKitRemaining(','function vimReadInventory('),part('function vimCollectKit(', 'function vimTravelChest('),
part('const shoreMix=', 'function applyListeningMix('),part('function vimDeepVisit(', 'function followVimHorizon(')
].join('\n')+`
return {updateShoreMix,shoreMix,updateSurveyPause,beginVimSurfaceSurvey,chooseVimHorizon,vimDeepVisit,
 deep(a){actor=a;return exploreVimDepth(a,380,-215,410)},outerCommunities,populateShelfCell,oceanVisitorMesh,
 vimPoiTins,placeVimTin,vimCollectKit,seed:()=>_seed};`)();
const a={time:1,life:{homeNeeds:{energy:.7},gear:new Set(),seeds:{lagoon:0},claimed:new Set()},view:{yaw:0},cells:new Map()};
for(const y of [-540,-215,-38,-10,-5.01])assert.equal(lib.beginVimSurfaceSurvey({...a,nextSurfaceSurvey:0},380,y,410),false);
lib.updateSurveyPause(a,true,1,()=>.5);
lib.updateSurveyPause(a,false,-1,()=>.5);
assert.equal(a.nextSurfaceSurvey,106);
assert(!lib.beginVimSurfaceSurvey(a,380,-2,410));
a.time=120;
assert(lib.beginVimSurfaceSurvey(a,380,-2,410));a.surfaceSurvey=null;
lib.updateSurveyPause(a,false,-215,()=>0);assert(a.nextSurfaceSurvey>=165);
assert(lib.vimDeepVisit(a,380,-215,410));assert(lib.deep(a));assert(a.course.y<=-210);
a.time=238;assert(lib.vimDeepVisit(a,380,-215,410));
a.time=241;assert(!lib.vimDeepVisit(a,380,-215,410));
const survey={visibleCoasts:new Map([['a',{x:10,z:200,id:'a',name:'A'}]])};
assert.equal(lib.chooseVimHorizon(a,survey,()=>.5),null);
assert.equal(lib.chooseVimHorizon(a,survey,()=>.49).label,'A');
const coast=x=>x;
lib.updateShoreMix(a,5,0,true,false,coast);assert(lib.shoreMix.wet>0&&lib.shoreMix.wet<1);
lib.updateShoreMix(a,13,0,true,true,coast);assert.equal(lib.shoreMix.wet,0);assert(Math.abs(lib.shoreMix.wash-.2)<1e-6);
lib.updateShoreMix(a,2,0,true,false,coast);assert.equal(lib.shoreMix.wet,0);assert(lib.shoreMix.wash>.8);
lib.updateShoreMix(a,0,0,false,false,coast);assert.equal(lib.shoreMix.wet,1);
const saved=lib.seed(),groups=lib.outerCommunities();
assert(groups.filter(g=>g.model===38).length===3&&groups.some(g=>g.model===39)&&groups.some(g=>g.model===5));
assert(groups.every(g=>Number.isFinite(g.depth)&&g.depth<0));
const tin=lib.placeVimTin(lib.vimPoiTins()[0],[]);
assert(lib.vimCollectKit(a,tin));assert(!lib.vimCollectKit(a,tin));assert.equal(a.life.seeds.lagoon,1);
for(const mesh of [tin.mesh,lib.oceanVisitorMesh(false),lib.oceanVisitorMesh(true),lib.populateShelfCell(-17,5).mesh]){
 assert(mesh.count>0 && mesh.vertices.every(Number.isFinite));
 assert(mesh.indices.every(n=>n<mesh.vertices.length/12));
}
assert.equal(saved,lib.seed());
console.log('PASS: deep exploration, pauses, horizons, audio latch, collection, procedural assets and finite depth layers.');
