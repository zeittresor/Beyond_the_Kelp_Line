import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const html = readFileSync(process.argv[2], 'utf8');
function section(first, last, from = 0) {
  const start = html.indexOf(first, from);
  const end = html.indexOf(last, start);
  assert.ok(start >= 0 && end > start, first);
  return html.slice(start, end);
}
const code = [
  section('const STATION_LOCK=', 'function normalizeStationLock('),
  section('function stationViewAt(', 'function stationDryAt('),
  section('  resetPlayerAirlock(x,y,z,diver.walking);','  F[YAW]=',html.indexOf('function applySaveGame('))
].join('\n');
const saved = {doors:[1,0], fill:0, phase:'open-lab', t:0};

function loadAt(x, z, airlock = saved, expandedWorld = true) {
  const context = {x, y:-49.585, z, expandedWorld, REGIONS:[{x:0,z:0}], STATION_Y:-49,
    WALK_EYE:1.55, hypot:Math.hypot, abs:Math.abs, max:Math.max, diver:{walking:true, airlock},
    stationWaterline:()=>-50};
  return JSON.parse(vm.runInNewContext(code+'\nJSON.stringify(playerAirlock);',context));
}
assert.deepEqual(loadAt(-12,0),saved,'The far end of the lab preserves its airlock state.');
const pumping = {doors:[0,0], fill:.4, phase:'drain', t:2};
assert.deepEqual(loadAt(20,2.1,pumping),pumping,'The chamber still preserves an in-progress pump.');
assert.deepEqual(loadAt(26,2.1),saved,'The nearby approach still preserves its airlock state.');
assert.deepEqual(loadAt(-80,0),{doors:[0,0],fill:1,phase:'idle',t:0});
assert.deepEqual(loadAt(-12,0,null),{doors:[0,0],fill:1,phase:'idle',t:0},'Earlier saves remain supported.');
assert.deepEqual(loadAt(-12,0,saved,false),{doors:[0,0],fill:1,phase:'idle',t:0});
console.log('PASS: station interiors preserve the saved airlock, including the end farthest from the entrance.');
