import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const html = readFileSync(process.argv[2], 'utf8');
const start = html.indexOf('function createVimSession()');
const end = html.indexOf('function startVim()', start);
assert.ok(start >= 0 && end > start);
const session = html.slice(start, end);
const anchor = [101, -161.225, 235.5, 0.9, -0.15];

function resume({valid, clearance}) {
  const values = Array(9).fill(0);
  let queries = 0;
  const context = {
    readVimSurvey: () => ({pose: anchor.slice(), seen: new Set(), life: {landed:true}}),
    POSES: [[0, -22.5, 0, 0, -20, 1]],
    min:Math.min, atan2:Math.atan2, hypot:Math.hypot, floor:Math.floor,
    clamp:(n, low, high)=>Math.max(low, Math.min(high, n)),
    TAU:Math.PI*2, crypto:null, vimRandom:()=>.5,
    expandedWorld:true, VIM_COAST_LABEL:'Küste',
    F:values, CX:0, CY:1, CZ:2, YAW:3, PIT:4, VX:5, VY:6, VZ:7, TIME:8,
    vimCanResume:()=>valid, escapeVimWardrobe:pose=>pose,
    caveWalkableBank:()=>false, SURFACE_EYE:.34, WALK_EYE:1.55,
    vimEscapeRoom:()=>clearance,
    vimEnvironment:(_x,y,_z)=>{queries++;return (y>=anchor[1]+1 && y< -100) || y>=-19 ? .8 : .6;},
    caveModeAt:()=>1, beginVimScan(){},
    vimPose:()=>values.slice(0,5), vim:null, walking:false, diveLight:false,
  };
  vm.runInNewContext(session+'\ncreateVimSession();', context);
  return {pose:context.vimPose(), position:Array.from(context.vim.lastPosition), queries};
}

const valid = resume({valid:true, clearance:.1});
assert.deepEqual(valid.pose, anchor, 'A saved pose with enough body clearance keeps its depth and angle.');
assert.deepEqual(valid.position, anchor.slice(0,3));
assert.equal(valid.queries, 0);
const tight = resume({valid:true, clearance:.01});
assert.ok(tight.pose[1]>anchor[1] && tight.queries>0, 'An obstructed pose still gets the clearance check.');
const invalid = resume({valid:false, clearance:.1});
assert.ok(invalid.pose[0]===0 && invalid.pose[1]>=-19 && invalid.queries>0,
  'An invalid saved position still falls back to the checked starting point.');
console.log('PASS: VIM retains a clear saved position and still checks obstructed or invalid poses.');
