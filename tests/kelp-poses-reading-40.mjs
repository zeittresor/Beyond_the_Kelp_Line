import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const html=readFileSync(process.argv[2],'utf8');
function slice(start,end){
  const at=html.indexOf(start),stop=html.indexOf(end,at+start.length);
  assert(at>=0&&stop>at,start);
  return html.slice(at,stop);
}
const clamp=(v,l,h)=>Math.max(l,Math.min(v,h));
const sstep=(a,b,x)=>{const u=clamp((x-a)/(b-a),0,1);return u*u*(3-2*u);};
const env={...Object.fromEntries(['sin','cos','hypot','atan2','floor','min','max','abs'].map(k=>[k,Math[k]])),sstep,clamp};
const caseGap=vm.runInNewContext(slice('function vimGuitarCaseDistance(', 'function vimGuitarArmClearance(')+'vimGuitarCaseDistance',env);
assert(caseGap([0,0,.11])<0,'interior of the sound box');
assert(caseGap([.08,0,.10])>.03,'hands can approach the soundboard from the outside');
assert(caseGap([.025,.00,-.24])<0,'neck is an obstacle');
assert(caseGap([.025,.14,-.24])>.08,'headstock is not an invisible box around the whole scene');

const idle=vm.runInNewContext(slice('function vimStandingIdle(', 'function setVimAvatarPose(')+'vimStandingIdle',env);
assert.equal(idle({time:10,seed:147,idleSince:null}).shift,0);
const samples=Array.from({length:300},(_,i)=>idle({time:i*.1,seed:147,idleSince:0}));
assert(samples.some(p=>p.arm>.5)&&samples.some(p=>p.arm===0),'gestures alternate with relaxed breathing');
assert(Math.min(...samples.map(p=>p.shift))<-.4&&Math.max(...samples.map(p=>p.shift))>.4);
assert(Math.max(...samples.map(p=>p.yaw))>.16);
assert(idle({time:12,seed:147,idleSince:9,paintReview:{until:13}}).review);

const uploads=[];
class Mesh{
  vertices=[];quads=[];
  v(...args){this.vertices.push(args);return this.vertices.length-1;}
  quad(...ids){this.quads.push(ids);}
}
class FakeCanvas{
  getContext(){
    return {setTransform(){},fillRect(){},save(){},restore(){},translate(){},fillText(){},drawImage(){},measureText(){return {width:6};},
      getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})};
  }
}
const print=vm.runInNewContext(slice('const VIM_BOOK_PRINT_SCALE=', 'function makeVimBookLeaf()')+'inkVimBookSpread',{
  ...env,document:{createElement:()=>new FakeCanvas()},
  Q:{writeTexture:(dst,data,layout,size)=>{uploads.push({dst,data,layout,size});}},
  tBookPrint:{id:'book'},
});
const paper=new Mesh();
print(paper,[{paragraphs:['Start.'],number:1},{paragraphs:['End.'],number:2}],'Title');
assert.equal(paper.quads.length,2);
assert.equal(paper.vertices.length,8);
assert(paper.vertices.every(([, , uv, kind])=>kind===73&&uv[0]>=0&&uv[0]<=1));
assert.equal(uploads.length,5);
assert.deepEqual(uploads.map(call=>call.size[0]),[1408,704,352,176,88]);
const upload=uploads[0];
assert.equal(upload.layout.bytesPerRow,5632);
assert.equal(upload.data.length,1408*1008*4);
assert.equal(upload.dst.texture.id,'book');

const F=[1,2.4,3];
const calls=[];
const state={time:30,landRoute:{task:{kind:'gear',label:'seed',x:1,z:2}},landAvoid:new Map(),stalled:40};
const routes=vm.runInNewContext(slice('function beginVimPaintReview(', 'function considerVim(')+
  '({start:beginVimPaintReview,release:releaseVimStandingRoute})',
  {F,CX:0,CZ:2,vimLandTransition:(a,x,z)=>calls.push([x,z]),paintVimStatus:()=>{}});
routes.release(state,1,3);
assert.equal(state.landAvoid.get('seed'),48);
assert.equal(state.nextThink,30);
assert.equal(state.landRoute,null);
routes.start(state,{entry:{target:{x:1,y:1,z:2}}});
assert.equal(state.paintReview.until,32.35);
assert.equal(state.nextThink,32.35);
assert.equal(calls.length,2);
console.log('PASS: guitar clearance envelope, varied planted idle, high-resolution book quads, and bounded review/replanning.');
