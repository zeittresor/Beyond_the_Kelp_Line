import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const html=readFileSync(process.argv[2],'utf8');
const i=html.indexOf('const nearbyLife='),j=html.indexOf('const torchBadge=',i);
assert(i>0 && j>i);
const lakeLife=Array.from({length:900},(_,n)=>({
  cx:(n%30-15)*44,cz:(Math.floor(n/30)-15)*40,
  species:{route:n%8===0?125:0,coastal:n%29===0}
}));
const candidates=vm.runInNewContext(html.slice(i,j)+'lifeCandidates',{lakeLife,floor:Math.floor,abs:Math.abs});
let tested=0;
for(let x=-624;x<=624;x+=48) for(let z=-624;z<=624;z+=48)
  for(const [a,b] of [[x,z],[x+47.999,z+47.999],[x+.01,z+47.99],[x+24,z+24]]){
    const visible=(g)=>g.species.coastal||Math.hypot(g.cx-a,g.cz-b)<=105+g.species.route;
    const all=lakeLife.map((g,id)=>id).filter(id=>visible(lakeLife[id]));
    const nearby=Array.from(candidates(a,b));
    assert.deepEqual(nearby.filter(id=>visible(lakeLife[id])),all);
    assert(nearby.length<lakeLife.length);
    tested++;
  }
console.log('PASS: identical eligible animal groups and draw order at '+tested+' positions.');
