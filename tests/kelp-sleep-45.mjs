import fs from 'node:fs';
import {gunzipSync} from 'node:zlib';
import assert from 'node:assert/strict';
const html=fs.readFileSync(process.argv[2],'utf8');
const source=JSON.parse(html.split('const VIM_CHARACTER_DATA=')[1].split(';')[0]);
const raw=gunzipSync(Buffer.from(source.shore.data,'base64'));
const samples=[];
for(let i=0;i<source.shore.vertices;i++){
 const j=38*i;
 if(raw[j+9]!==0)continue;
 samples.push({p:[0,2,4].map(k=>raw.readInt16LE(j+k)*.0001),index:0,joints:raw.slice(j+14,j+18),weights:raw.slice(j+18,j+22)});
}
const section=(a,b)=>{let i=html.indexOf(a),j=html.indexOf(b,i);assert(i>=0&&j>i,a);return html.slice(i,j)};
const solve=new Function('vimRigJoints','samples',`
const {atan2,abs,min,max,sin,cos,hypot,sqrt,PI}=Math,TAU=2*PI;
const mix=(a,b,t)=>a+(b-a)*t,clamp=(x,a,b)=>max(a,min(x,b)),sstep=(a,b,t)=>{const u=clamp((t-a)/(b-a),0,1);return u*u*(3-2*u)};
const vimRestSurface=()=>0, mesh={morph:new Float32Array(6)};
`+[
 section('const qAxis =','const qRand ='),section('function normal3(','const RGB ='),
 section('function vimJointAlignment(','function vimGaitMotion('),
 section('function rotateVimJoint(','// Use sparse extrema'),section('function vimContactVertex(','function vimFitGroundSeat('),
 section('function vimLimbPivot(','function vimFitBedLimbs('),
 section('function vimSwimJointFrame(','function vimSwimArm('),
 section('function poseVimSleepArms(','function collectVimWadeContacts('),
 section('function vimSleepMotion(','function vimStandingIdle(')
].join('\n')+`
return (t,full)=>{
 const rotations=vimRigJoints.map(()=>[0,0,0,1]),shifts=vimRigJoints.map(()=>[0,0,0]);
 const side=vimSleepMotion({start:0},t).turn;
 const basis=qMul(qAxis(1,0,0,side*1.24),qAxis(0,0,1,PI/2));
 let height=-Infinity;
 for(const p of samples)if(p.joints[0]<3)height=max(height,-rotateVimJoint(basis,p.p)[1]);
 height=max(height,.021-rotateVimJoint(basis,vimRigJoints[side>0?3:6])[1]);
 poseVimSleepArms({},0,0,height,basis,rotations,shifts,side,1,1,t);
 const world=p=>rotateVimJoint(basis,p).map((v,i)=>i===1?v+height:v);
 const pivots=rotations.map((q,i)=>world(vimLimbPivot(i,rotations,shifts)));
 const lowest=rotations.map(()=>Infinity);
 if(full)for(const p of samples){
 const j=p.joints[0],v=world(vimContactVertex(mesh,p,rotations,shifts));
 lowest[j]=min(lowest[j],v[1]);
 }
 return {height,pivots,lowest,rotations};
}`)(source.joints,samples);
let last,peak=0,turn=0;
for(let frame=0;frame<=205*20;frame++){
 const pose=solve(frame/20,false);
 if(last)for(let i=3;i<15;i++){
 peak=Math.max(peak,Math.hypot(...pose.pivots[i].map((v,k)=>v-last.pivots[i][k])));
 turn=Math.max(turn,2*Math.acos(Math.min(1,Math.abs(pose.rotations[i].reduce((s,v,k)=>s+v*last.rotations[i][k],0)))));
 }
 last=pose;
}
assert(peak<.04 && turn<.19);
for(const t of [0,22,23,24,25,26,40,107,130]){
 const pose=solve(t,true);
 for(const i of [11,14]) assert(Math.abs(pose.lowest[i])<.014,'foot '+i+' at '+t+': '+pose.lowest[i]);
 if(t===0||t===40||t===130){
   for(const i of (t===0?[3,6]:t===40?[3]:[6])){
     assert(Math.abs(pose.lowest[i+1])<.012 && Math.abs(pose.lowest[i+2])<.012);
     if(t)assert(pose.pivots[i+2][0]<.20 && Math.abs(pose.pivots[i+2][2])<.175);
   }
 }
}
console.log('PASS: 4101 sleep frames, bilateral turns, shoulder, hand and foot checks on flat surface.');
