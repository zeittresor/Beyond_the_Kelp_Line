import fs from 'node:fs';
import assert from 'node:assert/strict';
import vm from 'node:vm';
const html=fs.readFileSync(process.argv[2],'utf8');
new vm.Script(html.split('<script>')[1].split('</script>')[0]);
const part=(a,b)=>{const i=html.indexOf(a),j=html.indexOf(b,i);assert(i>0&&j>i);return html.slice(i,j)};
const api=new Function(`
const {atan2,abs,min,max,sin,cos,hypot,sqrt,PI,round}=Math,TAU=2*PI;
const mix=(a,b,t)=>a+(b-a)*t,clamp=(x,a,b)=>max(a,min(x,b)),sstep=(a,b,t)=>{const u=clamp((t-a)/(b-a),0,1);return u*u*(3-2*u)};
const F=[0],TIME=0,localSeaElevation=()=>0,vimBodyClearance=()=>1,climbPathClear=()=>true,
landFooting=(x,z)=>atollSandGround(x,z,-34),walkStep=(x,z,u,v)=>landFooting(u,v),
vimRockClearance=()=>1,vimFirmShore=(x,z)=>landFooting(x,z)>.25,WALK_EYE=1.6,VIM_ATOLL={x:-128,z:-299};
function vimTraverseLine(x,z,u,v){
 for(let i=0;i<=100;i++)if(hypot(mix(x,u,i/100)+142,mix(z,v,i/100)+255)<2)return null;
 return {climb:0};
}
const LAKE_RADIUS=1200,INNER_EXPEDITION_RADIUS=600,FIND_SITES=[],REEF_ANEMONES=[],REGIONS=[{x:0,z:0}],
 CAVE_ENTRANCE=[0,0,0],COAST={volcano:{x:0,z:0}},outerSurfaceAt=()=>-36,outerGround=outerSurfaceAt,
 reedTuft=()=>{},umbrellaAlgae=reedTuft,featherAlgae=reedTuft, LakeMesh=class{indices=[];upload(){}},
 ANCHOVY_MODEL=8,ANTHIAS_MODEL=17,URCHIN_MODEL=18,NUDIBRANCH_MODEL=19,FAN_WORM_MODEL=20;
let _seed=5,LV=0,quietReefs=[];
function rseed(n){_seed=n}function rr(a,b){return mix(a,b,(_seed=(Math.imul(_seed,1664525)+1013904223)>>>0)/4294967296)}
`+[
 part('const ATOLL_SAND=', 'function outerGround('),part('function atollSandLandings(', 'function atollSandDeparture('),
 part('function planVimGroundRoute(', 'function observeVimCoast('),part('function coastlineRadius(', 'function rockRimHeight('),
 part('const QUIET_REEF_SEEDS=', 'function reefStem('),part('function makeQuietReefs(', 'function quietReefAnimal(')
].join('\n')+`
return {landFooting,atollSandLandings,planVimGroundRoute,vimTraverseLine,reefTest(lv){LV=lv;quietReefs=makeQuietReefs();return {seed:_seed,n:quietReefs.length,groups:quietReefFauna()}}}`)();
const lanes=api.atollSandLandings(-142,-235);
assert.equal(lanes.length,8);
for(const lane of lanes){
 let prev=api.landFooting(lane.x,-255.4);
 assert(prev>1.45);
 for(let i=1;i<=180;i++){
 const y=api.landFooting(lane.x,-255.4+i*.1);assert(Math.abs(prev-y)<.025);prev=y;
 }
}
let pos=[-149,-255];
const path=api.planVimGroundRoute(...pos,-136,-255);assert(path.length>=2);
for(const p of path){assert(api.vimTraverseLine(...pos,...p));pos=p;}
const normal=api.reefTest(0),low=api.reefTest(2);
assert.equal(normal.n-low.n,16);assert.equal(normal.seed,5);
for(const habitat of [normal,low]){
 assert(habitat.groups.filter(g=>g.school).length>=habitat.n);
 assert(habitat.groups.some(g=>g.depth>-19));
}
console.log('PASS: syntax, eight synthetic sand approaches, route around test obstacle, reef budgets and water layers.');
