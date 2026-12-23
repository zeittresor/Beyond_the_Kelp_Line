import {readFileSync} from 'node:fs';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
const html=readFileSync(process.argv[2]??'Beyond_the_Kelp_Line_2.1.44.html','utf8');
test('cheat field is the last settings group and is gated by debug mode',()=>{
  const markup=html.slice(html.indexOf('<p id=vim-restart-status'),html.indexOf('<output id=vim-drone-toast'));
  assert.match(markup,/<form id=debug-cheats hidden>/);
  assert.match(markup,/<\/form>\s*<\/div><\/section><\/div><\/div><\/div>$/);
  assert.match(html,/\$\('debug-cheats'\)\.hidden=!settings\.debugMode/);
  assert.match(html,/\$\('debug-cheats'\)\.onsubmit[\s\S]{0,130}if\(!settings\.debugMode\) return/);
});
test('daydream changes world state immediately and only runs in debug',()=>{
  const start=html.indexOf('function debugDaydream(){'), end=html.indexOf('function bindSettings()',start);
  const c=vm.createContext({
    weather:{time:9,current:'storm',nextTsunami:11,tsunami:{}}, WEATHER_VALUES:{clear:[.05,0,.03,.1]}, max:Math.max,
    skyEvents:{bolt:{},meteor:{}}, settings:{debugMode:false}, vim:null,suspendedVim:null,diveMeeting:null,
    now:0, setWorldMinutes(n){c.now=n;},keep(){},weatherSnapshot(){return {};}
  });
  vm.runInContext(html.slice(start,end),c);
  assert.match(c.applyDebugCheat('daydream'),/ausgeschaltet/);
  assert.equal(c.weather.current,'storm');
  c.settings.debugMode=true;
  assert.match(c.applyDebugCheat('daydream'),/Nachmittag/);
  assert.equal(c.now,860);
  assert.equal(c.weather.current,'clear');
  assert.equal(c.weather.values[1],0);
  assert.equal(c.weather.tsunami,null);
  assert.equal(c.weather.next,349);
});
test('archive keeps validated normal and unique derived performances; the rendered score changes',()=>{
  const code=html.slice(html.indexOf('const VIM_PERFORMANCE_STYLES'),html.indexOf('const VIM_MUSIC_GALLERY_LIMIT'));
  const mock={GUITAR_SONGS:{sakura:{}},round:Math.round,min:Math.min,max:Math.max,abs:Math.abs,floor:Math.floor,sin:Math.sin,
    clamp:(v,a,b)=>Math.max(a,Math.min(v,b)),vimMusicalScore:()=>({bpm:100,seconds:10,events:[{t:.3,midi:60,level:.6,duration:.4}]}),
    vim:null,$:()=>({open:false})};
  const c=vm.createContext(mock);
  vm.runInContext(code,c);
  const p={kind:'guitar',song:'sakura',variant:2,cross:false,style:0};
  const evening={...p,style:1}, coast={...p,style:2};
  const saved=c.readVimPerformances([p,p,evening,coast,{...p,song:'not-a-song'},{...p,style:99},null]);
  assert.equal(saved.length,3);
  assert.equal(new Set(saved.map(c.vimPerformanceKey)).size,3);
  assert.equal(c.vimPerformanceScore(p).bpm,100);
  assert.equal(c.vimPerformanceScore(evening).bpm,92);
  assert.equal(c.vimPerformanceScore(coast).bpm,104);
  assert.notEqual(c.vimPerformanceScore(p).events[0].duration,c.vimPerformanceScore(evening).events[0].duration);
  const actor={life:{guitar:{performances:[]}}};
  assert.equal(c.registerVimPerformance(actor,{entry:{performance:p}}),true);
  assert.equal(c.registerVimPerformance(actor,{entry:{performance:p}}),false);
  assert.equal(c.registerVimPerformance(actor,{entry:{performance:coast}}),true);
  assert.equal(actor.life.guitar.performances.length,2);
});
test('both vehicles have independent render buffers and can persist',()=>{
  assert.match(html,/diverLife\.quad=quadPosition\(pads\[0\]\);survey\.life\.quad=quadPosition\(pads\[1\]\)/);
  assert.match(html,/drawQuadActor\(pass,secondary,vim[^\n]*secondQuadVisual\?\?=makeQuadVisual\(true\)/);
  assert.match(html,/stepDebugMeetingBuggy\(a,dt,speaking\)/);
  assert.match(html,/if\(companion\) survey\.life=companion/);
});
