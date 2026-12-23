import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const html=readFileSync(process.argv[2],'utf8');
function slice(start,end){
 const at=html.indexOf(start),stop=html.indexOf(end,at+start.length);
 assert(at>=0&&stop>at,start);
 return html.slice(at,stop);
}
const F=[0,0,0,0,0];
const mix=(a,b,t)=>a+(b-a)*t,clamp=(v,l,h)=>Math.max(l,Math.min(v,h));
const sstep=(a,b,x)=>{const u=clamp((x-a)/(b-a),0,1);return u*u*(3-2*u);};
const env={...Object.fromEntries(['sin','cos','exp','min','max','hypot','atan2','abs','floor'].map(k=>[k,Math[k]])),
 F,TIME:0,PI:Math.PI,TAU:Math.PI*2,mix,clamp,sstep,radiusLimit:1200,LAKE_RADIUS:1200,QUAD_HUT:{x:0,z:0},
 turnDelta:(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b)),
 landFooting:(x,z)=>Math.max(-7,1.3-.42*(x-3)),localSeaElevation:()=>0,
 quadHutWall:()=>false,blocksIslandWalk:(x,z)=>Math.abs(z)>4,
 vimRockClearance:()=>1,densityDistance:()=>-1,uprightRockClearance:()=>1,
 vimBodyClearance:()=>1,climbPathClear:()=>true, WALK_EYE:1.62
};
const quad=vm.runInNewContext(slice('function quadPosition(data){','let diverQuadding=false;')+
 '({position:quadPosition,footprint:quadFootprint,move:moveQuad,support:quadSupport,exit:quadExitPoint,passage:quadSafePassage})',env);
let vehicle=quad.position({x:1,z:0,yaw:Math.PI/2});
assert.equal(quad.footprint(vehicle.x,vehicle.z,vehicle.yaw).afloat,0);
for(let i=0;i<200;i++)quad.move(vehicle,.033,1,0);
assert(vehicle.x>10 && quad.support(vehicle).afloat>.95);
assert(Math.abs(quad.support(vehicle).ground+.48)<.001,'float depth');
assert.equal(quad.exit(vehicle).land,false,'dismount into clear water');
vehicle.yaw=-Math.PI/2;vehicle.speed=0;
for(let i=0;i<300;i++){quad.move(vehicle,.033,1,0);if(quad.support(vehicle).afloat===0)break;}
assert.equal(quad.support(vehicle).afloat,0,'lands on road again');
assert.equal(quad.exit(vehicle).land,true);
assert.equal(quad.passage(0,0,0,10),false,'cannot cross a wall');
assert.equal(quad.position({x:174,z:-300,yaw:0}).x,174);
const pace=vm.runInNewContext(slice('function meetingFollowPace(','function meetingFollowPath(')+'meetingFollowPace',env);
assert(pace(false,10,7,1)>=7);
assert(pace(true,9,4.8,1)>=4.8);
assert(pace(false,100,26,1)<=12.4);
assert.match(html,/\['QuadMount','Buggy · ein- oder aussteigen',\['KeyB'\]\]/);
assert.doesNotMatch(slice('function diveInteract(){','function nearbyDiveChest(){'),/useDiveQuad/);
assert.match(html,/id='kit-tabs'/);
console.log('PASS: amphibious land/water/land motion without crossing an obstacle, follow pacing, and dedicated buggy controls.');
