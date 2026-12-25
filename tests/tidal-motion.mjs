import fs from 'node:fs';
import assert from 'node:assert/strict';
const html=fs.readFileSync(process.argv[2],'utf8');
function part(a,b){
  const i=html.indexOf(a),j=html.indexOf(b,i);assert(i>0&&j>i,a);return html.slice(i,j)
}
const lib=part('const TIDE_BASE=','tideLab.bind();').replace('return {protect,step,result,bias','return {move,swimmers,bodies,state,init:()=>{ready=true;state.enabled=true;birth("Tochter")},protect,step,result,bias');
const sim=new Function('assert',`
const {atan2,abs,min,max,sin,cos,hypot,sqrt,PI,round,floor,exp,pow}=Math,TAU=2*PI;
const expandedWorld=true, $=()=>({}),vim={},F=[0,-14,0,0],CX=0,CY=1,CZ=2,YAW=3,walking=false;
const densityDistance=()=>-2, vimRockClearance=()=>1, mix=(x,y,k)=>x+(y-x)*k;
let uploads=0;
const BU={VERTEX:1,INDEX:2},captureItemGrounding=false,buf=data=>data,Q={writeBuffer:(b,o,v)=>{uploads++;b.set(v)}},drawLakeMesh=()=>{};
${part('class LakeMesh {','function shelfTerrain(')}
${part('function rotateVimJoint(','// Use sparse extrema')}
${part('function moveBlenderModel(','function makeCoastalSites(')}
${lib}
const L=tideLab;L.init();
const a=L.state.actors[1];
function step(dt){a.age+=dt;L.state.clock+=dt;L.move(a,dt,0)}
let prior,maximum=0,turnMax=0;
for(let n=0;n<1800;n++){
 F[0]+=n<360?.045:0;
 F[YAW]=n<360?0:n<540?3.13:-3.13;
 step(1/60);
 const m=L.swimmers.get(a);
 if(prior){
  const delta=m.yaw-prior.yaw;
  const rate=60*abs(atan2(sin(delta),cos(delta)));
  turnMax=max(turnMax,rate);assert(rate<=3.60001);
  const speed=60*hypot(...a.pos.map((v,i)=>v-prior.p[i]));maximum=max(maximum,speed);
  assert(speed<=9.001);
 }
 prior={p:a.pos,yaw:m.yaw};
}
assert(hypot(a.pos[0]-F[0],a.pos[2]-F[2])<1.4);
L.draw({});L.draw({});assert.equal(uploads,1);
const body=L.bodies[0];assert(body.posed.every(Number.isFinite));
const rest=body.rest.slice();
for(let i=0;i<80;i++){step(.016);L.draw({});}
assert.deepEqual(rest,body.rest);assert(body.posed.every(Number.isFinite));
assert(body.count>6000);
console.log('PASS 30s following, angle wrap & reversal; max yaw rad/s',turnMax,'max m/s',maximum,'triangles',body.count/3);
`);sim(assert);
const grid=new Function('assert',`
const {floor,hypot,min}=Math,LV=0,SHELF_JOIN=170,TIME=0,F=[0],benthicCells=new Map();
let lastBenthicTick=-1,created=0,destroyed=0;
function populateShelfCell(){created++;const b={destroy(){destroyed++}};return {mesh:{vertices:b,indices:b},lo:-50,hi:0}}
const drawReefGrowth=()=>{},sstep=()=>1;
${part('let shelfList=[]','function drawReefGrowth(')}
for(let i=0;i<36000;i++){F[0]=i/60;drawShelfCells(null,210+i*.045,-30,42,1);assert(benthicCells.size<=42)}
assert.equal(created-destroyed/2,benthicCells.size);
console.log('PASS 10 min shelf run, built',created,'disposed',destroyed/2,'retained',benthicCells.size)
`);grid(assert);
