import vm from 'node:vm';
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';

const html=readFileSync(process.argv[2],'utf8');
const section=(a,b)=>{
  const start=html.indexOf(a),end=html.indexOf(b,start);
  assert(start>=0&&end>start,a);
  return html.slice(start,end);
};
const env={...Object.fromEntries(['sin','cos','exp','min','max','abs','round','floor'].map(k=>[k,Math[k]])),
  PI:Math.PI,TAU:Math.PI*2,Float32Array,TextEncoder,Blob,language:'en',tr:v=>v,clamp:(v,a,b)=>Math.max(a,Math.min(v,b)),
  sstep:(a,b,x)=>{const u=Math.max(0,Math.min(1,(x-a)/(b-a)));return u*u*(3-2*u);},
  mix:(a,b,x)=>a+(b-a)*x,
  wildlifeAudioRandom:seed=>()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296),
};
const game=vm.runInNewContext([
  section('const ATOLL_SAND=', 'function outerGround('),
  section("const VIM_GUITAR='acoustic-guitar'", 'const VIM_SEATED_ACTIVITIES='),
  '({ATOLL_SAND,atollSandGround,GUITAR_SONGS,GUITAR_START,GUITAR_SHEETS,readVimGuitar,arrangeVimGuitar,composeVimGuitar,GUITAR_TUNING,arrangeVimHandpan,PAN_NOTES,guitarStringSample,handpanSoundSample,vimMusicGalleryRows,vimMidiBlob,arrangeVimProTracker})',
].join('\n'),env);
const life={guitar:game.readVimGuitar({songs:[533],panTunes:[15678997]})};
const pieces=game.vimMusicGalleryRows(life);
const folder=process.argv[3];
if(folder) mkdirSync(folder,{recursive:true});
for(const piece of pieces){
  const bytes=game.arrangeVimProTracker(piece), view=new DataView(bytes.buffer);
  const channelCount=4, rows=64, patternSize=1024, header=1084;
  assert.equal(String.fromCharCode(...bytes.slice(1080,1084)),'M.K.');
  assert(bytes.length>5*1024 && bytes.length<350*1024);
  const count=bytes[950], maxPattern=Math.max(...bytes.slice(952,1080));
  assert.equal(count,maxPattern+1);
  let sampleOffset=header+count*patternSize;
  const samples=new Set();
  for(let i=0;i<31;i++){
    const length=view.getUint16(20+i*30+22)*2;
    assert.equal(view.getUint16(20+i*30+28),1);
    if(!length) continue;
    samples.add(i+1);
    assert.equal(bytes[sampleOffset],0);
    assert.equal(bytes[sampleOffset+1],0);
    assert.equal(bytes[sampleOffset+length-1],0);
    assert(bytes.slice(sampleOffset,sampleOffset+length).some(v=>v>15&&v<128));
    sampleOffset+=length;
  }
  assert.equal(sampleOffset,bytes.length);
  if(piece.kind==='handpan') assert(samples.size>=8 && samples.size<=9);
  let notes=0, speed=0, stop=0, maxPeriod=0;
  for(let i=0;i<count*rows*channelCount;i++){
    const [a,b,c,fx]=bytes.slice(header+4*i,header+4*i+4);
    const period=((a&15)<<8)|b, sample=(a&240)|(c>>4);
    const command=c&15;
    if(command===15 && fx===2) speed++;
    if(command===13 && fx===0) stop++;
    if(period){
      assert([453,428,404].includes(period));
      assert(samples.has(sample));
      maxPeriod=Math.max(maxPeriod,period);
      notes++;
    }
  }
  assert.equal(speed,1);
  assert.equal(stop,1);
  assert(notes>50);
  if(piece.kind==='guitar') assert.equal(maxPeriod,453);
  if(folder) writeFileSync(folder+'/'+piece.kind+'.mod',bytes);
  console.log(`PASS: ${piece.kind}: ${bytes.length} bytes, ${samples.size} instruments, ${notes} notes, ${count} M.K. patterns`);
}
