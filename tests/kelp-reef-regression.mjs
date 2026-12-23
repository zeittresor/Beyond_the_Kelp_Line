import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const file = process.argv[2];
if (!file) throw new Error('Usage: node kelp-reef-regression.mjs <Beyond_the_Kelp_Line.html>');
const html = readFileSync(file, 'utf8');
const start = html.indexOf('const VIM_ESCAPE_GRID=');
const end = html.indexOf('function recoverVimWater(', start);
assert.ok(start >= 0 && end > start, 'The HTML must contain the VIM escape implementation.');
const routeCode = html.slice(start, end);
const {abs, atan2, cos, hypot, max, min, PI, sin} = Math;
const clamp = (x, a, b) => min(max(x, a), b);
const sstep = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
const origin = [0, -10, 0];
const position = [...origin, PI, 0, 0, 0, 0];
const actor = {time: 0, view: {}, waterTrail: []};
const room = (x, y, z, [x0, x1, z0, z1]) => min(x - x0, x1 - x, z - z0, z1 - z, y + 11.2, -8.8 - y);
const bend = [[-1.6, 5.4, -1.6, 1.65], [2.4, 5.4, -.5, 8.5]];
let geometry = [...bend, [-.5, 9.5, 6, 14]];
const clearance = (x, y, z) => max(...geometry.map(box => room(x, y, z, box)));
let blockedScans = 0;
const context = vm.createContext({
  abs, atan2, cos, hypot, max, min, PI, sin, clamp, sstep,
  mix: (a, b, t) => a + (b - a) * t,
  SHELF_JOIN: 100, DIVE_LIMIT: -80, COAST_MARGIN: 12, radiusLimit: 100,
  seaSideRadius: () => 100,
  densityDistance: (x, y, z) => -clearance(x, y, z),
  vimRockClearance: clearance,
  vimBodyClearance: (x, y, z) => clearance(x, y, z) - .42,
  lookVim(x, y, z, tx, ty, tz) {
    const dx = tx-x, dy = ty-y, dz = tz-z;
    return {yaw: atan2(dx, -dz), pitch: atan2(dy, hypot(dx, dz)), range: hypot(dx, dy, dz)};
  },
  turnDelta: (a, b) => atan2(sin(a-b), cos(a-b)),
  vimDirection: (yaw, pitch) => [sin(yaw)*cos(pitch), sin(pitch), -cos(yaw)*cos(pitch)],
  F: position, CX: 0, CY: 1, CZ: 2, YAW: 3, PIT: 4, VX: 5, VY: 6, VZ: 7,
  settings: {swimSpeed: 100}, actor, origin, torchBadge: {hidden: true}, diveLight: false,
  vimPose: () => [...position], easeVimView() {}, paintVimStatus(t) { actor.activity = t; },
  beginVimScan() { blockedScans++; }
});
const evalGame = code => vm.runInContext(code, context);
evalGame(routeCode);
evalGame('beginVimWaterEscape(actor,...origin)');
assert.equal(actor.waterEscape.path, undefined, 'The bent tunnel needs the grid search.');
for (let frame = 0; frame < 114 && !actor.waterEscape.path && !actor.waterEscape.failed; frame++) {
  evalGame('searchVimWaterEscape(actor.waterEscape)');
}
const path = actor.waterEscape.path;
assert.ok(path?.length > 1, 'The grid search finds a path around the bend.');
assert.equal(evalGame('vimEscapeOpen(actor.waterEscape.path.at(-1))'), true, 'The route ends in open water.');
assert.equal(evalGame('vimEscapeLeg(origin, actor.waterEscape.path.at(-1))'), false, 'The bedrock blocks a direct path.');
for (let frame = 0; frame < 1800 && actor.waterEscape; frame++) {
  const previous = position.slice(0, 3);
  actor.time += 1/30;
  evalGame('stepVimWaterEscape(actor, 1/30)');
  const current = position.slice(0, 3);
  assert.ok(clearance(...current) > .42, 'VIM stays clear of the tunnel walls.');
  assert.ok(hypot(...current.map((v, i) => v - previous[i])) < .053, 'Movement stays continuous.');
}
assert.ok(!actor.waterEscape && actor.recovery && !blockedScans, 'VIM completes recovery.');
assert.equal(evalGame('vimEscapeOpen(vimPose())'), true);
console.log('PASS: VIM follows a clear path around the turn without crossing a wall.');

geometry = [[-.6, .6, -.6, .6]];
position.splice(0, 3, ...origin);
actor.recovery = null;
evalGame('beginVimWaterEscape(actor,...origin); stepVimWaterEscape(actor,1/30)');
assert.equal(actor.waterEscape, null);
assert.equal(blockedScans, 1);
assert.deepEqual(position.slice(0, 3), origin);
console.log('PASS: a sealed pocket returns to scanning without changing position.');

geometry = [[-1.6, 6, -1.2, 1.2]];
position.splice(0, 3, ...origin);
actor.recovery = null;
actor.caveTrip = {progress: -1};
blockedScans = 0;
evalGame('beginVimWaterEscape(actor,...origin)');
for (let frame=0; frame<1800 && actor.waterEscape; frame++) {
  actor.time += 1/30;
  evalGame('stepVimWaterEscape(actor,1/30)');
  assert.ok(clearance(...position.slice(0,3)) > .42, 'The partial route keeps clear of the walls.');
}
assert.ok(!actor.waterEscape && position[0]>=2.7, 'VIM swims the available partial route.');
assert.equal(evalGame('vimEscapeOpen(vimPose())'), false, 'The reachable endpoint is still confined.');
assert.equal(blockedScans, 1, 'An unfinished escape resumes the scan.');
assert.equal(actor.recovery, null, 'A partial route does not set a swimming recovery target.');
assert.equal(actor.caveTrip.progress, -1, 'A partial route does not mark the cave trip as recovered.');
console.log('PASS: VIM follows safe partial routes without treating them as successful escapes.');

geometry = [[-3.4, 3.4, -3.4, 3.4]];
position.splice(0, 5, ...origin, PI/2, 0);
actor.recovery = null;
blockedScans = 0;
assert.equal(evalGame('vimEscapeOpen(vimPose())'), true, 'The chamber counts as open water.');
assert.equal(evalGame('vimEscapeLeg(origin,[5,-10,0])'), false, 'The legacy recovery destination is behind a wall.');
evalGame('finishVimWaterEscape(actor,true)');
assert.equal(actor.caveTrip.progress, actor.time, 'The escape still completes successfully.');
assert.equal(actor.recovery, null, 'The next swim must not point into solid rock.');
assert.equal(blockedScans, 1, 'Search for a new heading from the chamber.');

geometry = [[-3.4, 8, -3.4, 3.4]];
blockedScans = 0;
evalGame('finishVimWaterEscape(actor,true)');
assert.ok(Math.abs(actor.recovery.target.x - 5) < 1e-8, 'A clear forward route stays usable.');
assert.equal(blockedScans, 0);
console.log('PASS: VIM scans before swimming further if the next leg is blocked.');
