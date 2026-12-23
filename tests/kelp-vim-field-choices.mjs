import vm from 'node:vm';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const html=readFileSync(process.argv[2],'utf8');
const range=(start,end)=>{
  const a=html.indexOf(start), b=html.indexOf(end,a);
  assert(a>=0&&b>a,start);
  return html.slice(a,b);
};
const site={id:'home',x:0,z:0,rx:52,rz:47};
const sstep=(a,b,x)=>{
  const p=Math.max(0,Math.min(1,(x-a)/(b-a)));
  return p*p*(3-2*p);
};
const env={
  vimNotice:()=>{},
  vimRestSites:()=>[site],settings:{fish:100},VIM_DISCO_ID:'disco',VIM_FOG_ID:'fog',
  hypot:Math.hypot,max:Math.max,min:Math.min,sin:Math.sin,cos:Math.cos,atan2:Math.atan2,abs:Math.abs,PI:Math.PI,
  F:[0],TIME:0,sstep,mix:(a,b,t)=>a+(b-a)*t,
  landFooting:(x)=>x>3?-2:1,localSeaElevation:()=>0,blocksIslandWalk:()=>false,
  uprightRockClearance:()=>1,vimGroundEye:()=>2.5,vimIslandRoofAt:()=>false,
  vimLandingGround:x=>x>3?-2:1,seaSideRadius:()=>100,radiusLimit:100,
  vimRockClearance:()=>1,densityDistance:()=>-2,walking:true,
  vimKitRemaining:()=>true,vimIslandObjects:{gear:[]},vimSight:()=>true,vimAcquisitionRoom:()=>5,
};
const {remember,read,rank,cast,weight,observe}=vm.runInNewContext([
  range('function readVimShoreDepartures(', 'function vimLandExit('),
  range('function findVimFishingCast(', 'function vimFishingBanks('),
  range('function vimLandGearWeight(', 'function availableVimTasks('),
  '({remember:rememberVimShoreDeparture,read:readVimShoreDepartures,rank:vimExitRank,cast:findVimFishingCast,weight:vimLandGearWeight,observe:observeVimLandGear})',
].join('\n'),env);
const close={d:8,bearing:0,launch:{end:[45,0,9],kind:'shore-exit'}};
const other={d:25,bearing:0,launch:{end:[1,0,49],kind:'shore-exit'}};
const actor={time:0};
remember(actor,site,45,9);
assert(rank(close,{recent:actor.shoreDepartures.home,heading:0})>rank(other,{recent:actor.shoreDepartures.home,heading:0}));
assert(rank(close,{recent:actor.shoreDepartures.home,heading:0,cautious:true})<rank(other,{cautious:true}));
remember(actor,site,48,9);
assert.equal(actor.shoreDepartures.home.length,1,'near-identical exit points share history');
remember(actor,site,1,49);
assert.equal(read(actor.shoreDepartures).home.length,2);
assert.equal(read({home:[[Infinity,1],[522,21]]}).home,undefined);
assert(cast(0,0,[Math.PI/2]).target[0]>3,'cast reaches water');
assert.equal(cast(0,0,[-Math.PI/2]),null,'no landward casts');
env.vimRockClearance=x=>x>1&&x<3.6?.05:1;
assert.equal(cast(0,0,[Math.PI/2]),null,'cast cannot pass through a rock');
env.vimRockClearance=()=>1;
assert.equal(cast(9,0,[Math.PI/2]),null,'no cast from submerged terrain');
const rod={id:'rod',x:4,y:1,z:0};
const life={pages:[]};
assert(weight(rod,life,1,0)>weight(rod,life,-18,0),'nearby rod is more interesting');
const angling=weight(rod,life,1,0);
env.settings.fish=0;
assert(weight(rod,life,1,0)<angling,'when fish are disabled, the rod is not artificially prioritized');
env.settings.fish=100;
env.vimIslandObjects.gear=[rod];
const walking={life,seenGear:new Set(),time:1,landRoute:{task:{kind:'roam'}}};
observe(walking,0,2.4,0,site);
assert(walking.seenGear.has(rod.id),'gear noticed during a stroll');
assert.equal(walking.landRoute,null,'near find prompts normal replanning, not automatic collection');
const occupied={life,seenGear:new Set(),time:1,landRoute:{task:{kind:'build'}}};
observe(occupied,0,2.4,0,site);
assert.equal(occupied.landRoute.task.kind,'build','existing deliberate task stays selected');
console.log('PASS: exits favor variety unless caution dominates; pickups are noticed without forcing them; casts need clear water.');
