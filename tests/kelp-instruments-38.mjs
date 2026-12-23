import vm from 'node:vm';
import assert from 'node:assert/strict';
import {readFileSync,mkdirSync,writeFileSync} from 'node:fs';

const html=readFileSync(process.argv[2],'utf8');
function section(a,b){
  const first=html.indexOf(a),last=html.indexOf(b,first);
  assert(first>=0&&last>first,a);
  return html.slice(first,last);
}
const math=['sin','cos','exp','min','max','abs','round','floor','hypot','atan2'].map(k=>[k,Math[k]]);
const env={...Object.fromEntries(math),PI:Math.PI,TAU:Math.PI*2,ceilLife:Math.ceil,Blob,TextEncoder,language:'en',tr:v=>v,ATOLL_SAND:{x:0,z:0},
  clamp:(v,a,b)=>Math.max(a,Math.min(v,b)),mix:(a,b,x)=>a+(b-a)*x,
  sstep:(a,b,x)=>{const u=Math.max(0,Math.min(1,(x-a)/(b-a)));return u*u*(3-2*u);},
  wildlifeAudioRandom:seed=>()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296),
  WALK_EYE:1.62,landFooting:(x,z)=>3+.2*x,terrainFooting:(x,z)=>env.landFooting(x,z),rockFooting:()=>-Infinity,
  densityDistance:(_x,y,_z)=>-.50,blocksIslandWalk:()=>false,uprightRockClearance:()=>1,
  walkStep:(x,z,nx,nz)=>env.landFooting(nx,nz),
};
const game=vm.runInNewContext([
  section('const VIM_SCRAMBLE_GRADE=', 'function vimScrambleContact('),
  section('function plantRootSupport(', 'function buildIsland()'),
  section("const VIM_GUITAR='acoustic-guitar'", 'const VIM_SEATED_ACTIVITIES='),
  section('function vimInstrumentMix(', 'function applyListeningMix('),
  '({plantRootSupport,vimLandRockGrade,vimTraverseLine,arrangeVimGuitar,arrangeVimMelodic,vimMusicGalleryRows,vimModBlob,vimMidiBlob,GUITAR_SONGS,PAN_NOTES,readVimGuitar,vimInstrumentMix})'
].join('\n'),env);
assert.equal(Object.keys(game.GUITAR_SONGS).length,21);
assert.deepEqual(JSON.parse(JSON.stringify(game.vimInstrumentMix(true))),{ambient:0,nature:.60,birds:.52});
assert.deepEqual(JSON.parse(JSON.stringify(game.vimInstrumentMix(false))),{ambient:1,nature:1,birds:1});
assert.equal(game.vimTraverseLine(0,0,.7,0).climb,0);
env.landFooting=(x,z)=>5-1.42*x+.32*z;
assert(game.vimLandRockGrade(0,0).grade>1.4);
assert(game.vimTraverseLine(0,0,-.7,.3).climb>.95);
assert.equal(game.vimTraverseLine(0,0,-.7,.3,true),null);
env.landFooting=(x,z)=>5-3.1*x;
assert.equal(game.vimTraverseLine(0,0,-.7,0),null);
assert.equal(game.plantRootSupport(env.landFooting,0,0,.3),null);
assert(game.plantRootSupport((x,z)=>.4+x*.15,0,0,.24)<.40);
for(const [id,song] of Object.entries(game.GUITAR_SONGS)){
  const a=game.arrangeVimGuitar(song,0),b=game.arrangeVimGuitar(song,1);
  assert(a.events.some(n=>n.strum && n.type==='accomp'),id);
  assert(a.events.filter(n=>n.type==='accomp').length>song.bars.length*2,id);
  assert.notDeepEqual(a.events,b.events,id);
  const flute=game.arrangeVimMelodic('flute',song);
  assert(flute.events.every(n=>n.type==='melody' && n.duration>0));
  const pan=game.arrangeVimMelodic('handpan',song);
  assert(pan.events.every(n=>game.PAN_NOTES.includes(n.midi)));
}
const life={guitar:game.readVimGuitar({songs:[512016],panTunes:[3848511],fluteTunes:[1423321],harpTunes:[25132391]})};
const pieces=game.vimMusicGalleryRows(life);
assert.equal(pieces.length,4);
for(const piece of pieces){
  const mod=await game.vimModBlob(piece).arrayBuffer(), midi=await game.vimMidiBlob(piece).arrayBuffer();
  assert.equal(new TextDecoder().decode(mod.slice(1080,1084)),'M.K.');
  assert.equal(new TextDecoder().decode(midi.slice(0,4)),'MThd');
  if(process.argv[3]){
    mkdirSync(process.argv[3],{recursive:true});
    writeFileSync(process.argv[3]+'/'+piece.kind+'.mod',new Uint8Array(mod));
  }
}
console.log('PASS: 21 scores, harmonic brush strokes and variants, native and cross-instrument parts, personalized mixes, slope boundaries, root checks, and four export families.');
