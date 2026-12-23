import vm from 'node:vm';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const html=readFileSync(process.argv[2],'utf8');
function section(a,b){
  const start=html.indexOf(a),end=html.indexOf(b,start);
  assert(start>=0&&end>start,a);
  return html.slice(start,end);
}
const boxIds=['home','atoll','volcano','cliff-camp','basalt','tern','berry','tropical-rim',
  'cenote-atoll','copper-cay','wind-cay','mist-outer','fern-outer','amber-outer','pumice-outer','gull-outer'];
const env={
  VIM_TROPIC_ANGLE:.685,VIM_ISLETS:boxIds.map(id=>({id})),VIM_TROPIC_COAST:{id:'tropical-rim',name:'Bay'},
  CENOTE_ATOLL:{id:'cenote-atoll',name:'Cenote',x:0,z:0},QUAD_ISLANDS:[{id:'copper-cay',x:0,z:0},{id:'wind-cay',x:0,z:0}],
  VIM_COAST_CAMP:{x:0,z:0},COAST:{atoll:{x:0,z:0},volcano:{x:0,z:0}},vimBeachPoint:()=>[0,0],
  PI:Math.PI,min:Math.min,abs:Math.abs,sin:Math.sin,cos:Math.cos
};
const {clothes,added,chests,containers,normalize,choice,visual}=vm.runInNewContext([
  section('const VIM_OUTFIT_DEFAULT=', 'function vimAirTemperature('),
  section('function vimClothesScore(', 'function vimOutfitDiff('),
  section('function normalizeVimOutfit(', 'function normalizeVimLife('),
  '({clothes:VIM_OUTFIT_GARMENTS,added:VIM_WARDROBE_EXPANSION,chests:VIM_CLOTHES_IN_CHESTS,containers:VIM_OTHER_CHESTS,normalize:normalizeVimOutfit,choice:vimOutfitChoice,visual:vimVisualOutfit})'
].join('\n'),env);
for(const [slot,oldCount] of Object.entries({top:23,bottom:18,shoes:9,socks:2})){
  const items=clothes[slot];
  assert.equal(items.length-oldCount,added[slot].length);
  for(let i=oldCount;i<items.length;i++){
    const id='garment:'+slot+':'+i;
    const site=Object.entries(chests).find(([,ids])=>ids.includes(id))?.[0];
    assert(site && (site==='home' || containers.some(p=>p.chest===site && !p.water)),id+' is in a dry chest');
  }
}
assert.equal(normalize({socks:true}).socks,1);
assert.equal(normalize({socks:false}).socks,0);
assert.equal(normalize({socks:6}).socks,6);
assert.equal(clothes.top[15][0],'Schwarzes Triangeloberteil','old top index stable');
assert.equal(clothes.bottom[10][0],'Schwarzer Slip','old bottom index stable');
const body=clothes.top.findIndex(g=>g[6]==='onehibiscus');
const mate=clothes.bottom.findIndex(g=>g[6]==='onehibiscus');
const lingerie=clothes.top.findIndex(g=>g[6]==='satin');
const lingerieBottom=clothes.bottom.findIndex(g=>g[6]==='satin');
const socks=clothes.socks.findIndex(g=>g[0]==='Moosgrüne Strickstrümpfe');
const actor={seed:18333,life:{outfit:normalize({}),lastRainOutfit:{},clothes:new Set(
  ['garment:top:0','garment:bottom:0','garment:shoes:0','garment:socks:1',
    'garment:top:'+body,'garment:bottom:'+mate,'garment:top:'+lingerie,'garment:bottom:'+lingerieBottom,'garment:socks:'+socks]
)}};
const climate={occasion:'bath',temperature:28,hot:true,rain:false};
const swim=choice(actor,'bath',null,true,climate);
assert.equal(swim.top,body);assert.equal(swim.bottom,mate);assert.equal(swim.shoes,2);
assert.equal(swim.socks,0);
const data=new Float32Array(176);
visual(data,swim);
assert(data[173]>100,'paired body gets a continuous material');
visual(data,{...swim,bottom:0});
assert(data[173]<100,'unpaired apparel is not rendered as a bodysuit');
const sleep=choice(actor,'sleep',null,true,{...climate,occasion:'sleep',temperature:26,hot:false});
assert.equal(sleep.top,lingerie);
assert.equal(sleep.bottom,lingerieBottom);
const day=choice(actor,'day',null,false,{...climate,occasion:'day',temperature:22,hot:false});
assert.notEqual(day.top,lingerie);
console.log('PASS: all new items have dry chests, old outfit indices migrate, and matching garments follow the situation.');
