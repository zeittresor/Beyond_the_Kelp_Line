import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const html = readFileSync(process.argv[2], 'utf8');
function section(first,last) {
  const start = html.indexOf(first);
  const end = html.indexOf(last,start);
  assert.ok(start >= 0 && end > start,first);
  return html.slice(start,end);
}

const {abs,hypot,max,min}=Math;
const clamp=(v,lo,hi)=>max(lo,min(hi,v));
const world=vm.createContext({
  abs,hypot,max,min,clamp,
  sstep(a,b,x) { const t=clamp((x-a)/(b-a),0,1); return t*t*(3-2*t); },
  REGIONS:[{x:0,z:0}], STATION_Y:-49, WALK_EYE:1.55,
  F:[-12,-49.585,0], CX:0, CY:1, CZ:2
});
const evaluate=expression=>vm.runInContext(expression,world);
evaluate(section('const STATION_LOCK=','function drawStationHatches('));
evaluate(section('function stepPlayerAirlock(','function paintPlayerAirlock('));

evaluate(`
Object.assign(playerAirlock,{doors:[1,0],fill:0,phase:'open-lab',t:0});
stepPlayerAirlock(.1);
stepPlayerAirlock(2);
`);
assert.equal(evaluate('playerAirlock.phase'),'idle');
assert.equal(evaluate('playerAirlock.fill'),0);
assert.equal(evaluate('normalizeStationLock(normalizeStationLock(playerAirlock)).fill'),0,
  'A drained chamber behind closed doors remains drained across export and import.');

assert.equal(evaluate("normalizeStationLock({phase:'idle',doors:[0,0]}).fill"),1,
  'A legacy idle record without fill retains the flooded default.');
assert.equal(evaluate("normalizeStationLock({phase:'idle',doors:[0,0],fill:.6}).fill"),1,
  'An idle chamber can be drained or flooded, with no intermediate pump state.');
assert.equal(evaluate("normalizeStationLock({phase:'open-sea',doors:[0,1],fill:0}).fill"),1);
for(const phase of ['drain','flood']){
  world.phase=phase;
  assert.equal(evaluate(`
    stationPump(playerAirlock,phase==='flood',2.1);
    Object.assign(playerAirlock,{phase,t:2.1});
    normalizeStationLock(normalizeStationLock(playerAirlock)).fill===playerAirlock.fill;
  `),true,'Pump progress must still be reconstructed from elapsed time.');
}
console.log('PASS: drained and flooded idle states, legacy saves and active pump progress.');
