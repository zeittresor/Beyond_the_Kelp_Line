import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const html=readFileSync(process.argv[2],'utf8');
function part(a,b){
  const i=html.indexOf(a),j=html.indexOf(b,i);assert(i>0&&j>i,a);return html.slice(i,j)
}
assert.match(html,/id=setting-vimNotices>/);
assert.match(html,/vimNotices:true/);
assert.match(html,/if\(name==='vimNotices' && !settings.vimNotices\) clearVimNotices/);
new Function('assert',`
const box={hidden:true,replaceChildren(icon,copy){this.copy=copy}},$=()=>box,tr=x=>x;
const progressIcon=x=>x,progressCopy=(title,text)=>[title,text];
const settings={vimNotices:true},F=[1],TIME=0,menu=false,drift=false,dead=false;
let walking=false,vim={life:{}},progressNotice=null,progressUntil=0;
const progressQueue=[],{min,max}=Math,VIM_PACK_STACKS={wood:['wood',5]},vimPackStack=(l,id)=>l[id]??0,
  vimPackWrite=(l,id,n)=>l[id]=n,vimAcquisitionRoom=()=>4,diverItemName=id=>'Holz';
${part('function clearVimNotices','function progressIcon')}
${part('function drawProgressNotice','function refreshProgressUI')}
${part('function vimPackAdd','function vimPackHasSite')}
queueProgressNotice('Erfolg','fish','Test');
vimPackAdd(vim.life,'wood',3);vimPackAdd(vim.life,'wood',3);
assert.equal(vimPackAdd(vim.life,'wood',1),0);
paintProgressNotice();assert.deepEqual(box.copy,['VIM · Geborgen','5 × Holz']);
vimNotice(vim,'VIM · Gepflanzt','Lagunenbeere');
F[0]+=4;paintProgressNotice();assert.equal(box.copy[1],'Lagunenbeere');
vimNotice(vim,'VIM · Angelegt','Schuhe');
settings.vimNotices=false;clearVimNotices();assert(box.hidden);
vimNotice(vim,'VIM · Angelegt','Regenjacke');
settings.vimNotices=true;paintProgressNotice();assert(box.hidden);
walking=true;vimNotice(vim,'VIM · Mitgenommen','Seil');paintProgressNotice();assert.equal(box.copy[1],'Seil');
settings.vimNotices=false;clearVimNotices();vim=null;paintProgressNotice();
assert(!box.hidden);assert.deepEqual(box.copy,['Erfolg','Test']);
`)(assert);
console.log('PASS: notices, partial pickups, grouping, timeout, immediate opt-out, no replay, player achievements.');
