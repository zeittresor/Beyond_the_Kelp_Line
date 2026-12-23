import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const html=readFileSync(process.argv[2],'utf8');
function section(start,end){
  const first=html.indexOf(start),last=html.indexOf(end,first);
  assert(first>=0 && last>first,start);
  return html.slice(first,last);
}

const {start,pending,route}=vm.runInNewContext([
  section('function vimLandTransition(', 'function planVimLand('),
  section('function planVimGroundRoute(', 'function observeVimCoast('),
  '({start:vimLandTransition,pending:vimLandTransitionPending,route:planVimGroundRoute})'
].join('\n'),{
  hypot:Math.hypot,min:Math.min,round:Math.round,
  vimTraverseLine(x,z,tx,tz){
    // The true start can walk to (0,2). Only an imaginary snapped
    // start at (0,0) would have a straight line to the destination.
    const clear=(x===0 && z===0 && tx===2 && tz===0) ||
      (x===.8 && z===.3 && tx===0 && tz===2) ||
      (x===0 && z===2 && tx===2 && tz===0);
    return clear?{climb:0}:null;
  },
});
const actor={time:30,landRoamCache:{}};
start(actor,10,20);
assert.equal(actor.landRoamCache,null);
assert(pending(actor,11,21));
assert(!pending(actor,14.7,20));
assert.equal(actor.landTransition,null);
start(actor,10,20);
actor.time+=71;
assert(!pending(actor,10,20));
assert.equal(JSON.stringify(route(.8,.3,2,0)),'[[0,2],[2,0]]');
console.log('PASS: new activity requires progress or a bounded wait, and routing checks the actual start.');
