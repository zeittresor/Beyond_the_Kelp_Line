import vm from 'node:vm';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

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
  '({ATOLL_SAND,atollSandGround,GUITAR_SONGS,GUITAR_START,GUITAR_SHEETS,readVimGuitar,arrangeVimGuitar,composeVimGuitar,GUITAR_TUNING,arrangeVimHandpan,PAN_NOTES,guitarStringSample,handpanSoundSample,vimMusicGalleryRows,vimMidiBlob})',
].join('\n'),env);
const {x,z}=game.ATOLL_SAND;
assert(game.atollSandGround(x,z,-8)>1.50,'dry sand ramp');
assert(game.atollSandGround(x,z+19,-30)<-2.5);
assert(game.atollSandGround(x+25,z,-9)===-9,'local height edit');
assert.equal(game.GUITAR_START.length,13);
assert.equal(game.GUITAR_SHEETS.length,8);
for(const [id,song] of Object.entries(game.GUITAR_SONGS)){
  for(const [chord,line] of song.bars){
    const sum=line.split(' ').reduce((n,note)=>n+Number(note.split(':')[1]??1),0);
    assert.equal(sum,song.meter,id+'/'+chord);
  }
  const score=game.arrangeVimGuitar(song);
  assert(score.events.every(p=>p.midi===game.GUITAR_TUNING[p.tab.string]+p.tab.fret),id);
  assert(score.events.some((event,i)=>i>0&&event.t-score.events[i-1].t>.01&&event.t-score.events[i-1].t<.08),'strummed open chord');
}
const song=game.composeVimGuitar(533);
assert.deepEqual(song,game.composeVimGuitar(533));
assert.notDeepEqual(song.bars,game.composeVimGuitar(15678997).bars);
const pan=game.arrangeVimHandpan(15678997);
assert.equal(game.PAN_NOTES.length,9);
assert(pan.events.every(n=>game.PAN_NOTES.includes(n.midi)));
assert(pan.events.length>52);
const sample=game.handpanSoundSample(22050,62);
assert(sample.slice(-14000).some(x=>Math.abs(x)>.002),'notes ring out several seconds');
assert(game.guitarStringSample(22050,64).slice(0,800).some(x=>Math.abs(x)>.16));
const life={guitar:game.readVimGuitar({songs:[533,533,-1,'bad'],panTunes:[15678997]})};
const pieces=game.vimMusicGalleryRows(life);
assert.equal(pieces.length,2);
for(const piece of pieces){
  const midi=new Uint8Array(await game.vimMidiBlob(piece).arrayBuffer());
  assert.equal(String.fromCharCode(...midi.slice(0,4)),'MThd');
  assert.equal(String.fromCharCode(...midi.slice(14,18)),'MTrk');
  assert(midi.length>250);
}
console.log('PASS: Atoll apron, 21 arrangements, seeded compositions, handpan sustain, save validation and MIDI.');
