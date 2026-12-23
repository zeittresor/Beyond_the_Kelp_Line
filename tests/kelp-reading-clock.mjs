import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const html=readFileSync(process.argv[2],'utf8');
const start=html.indexOf('const VIM_READING_LIMIT=');
const end=html.indexOf('function beginVimPastime(',start);
assert(start>0 && end>start);
let minute=1395;
let sleepy=false;
let light=.5;
const {step,settings}=vm.runInNewContext(html.slice(start,end)+'\n({step:stepVimReadingClock,settings})',{
  settings:{dayCycle:true}, worldMinutes:()=>minute, worldDaylight:()=>light,
  vimWantsNightSleep:()=>sleepy, min:Math.min,
});
function action(){
  return {kind:'reading',readingMinute:minute,readingMinutes:0,requiresRoof:true,until:182};
}
const a={time:100};
const acrossMidnight=action();
minute=45;
a.time+=.05;
step(a,acrossMidnight);
assert.equal(acrossMidnight.readingMinutes,90);
assert.equal(acrossMidnight.until,182);
minute=95;
step(a,acrossMidnight);
assert.equal(acrossMidnight.readingMinutes,140);
assert.equal(acrossMidnight.until,a.time+1.5);
assert.equal(a.nextReading,a.time+215);
a.time+=.25;
step(a,acrossMidnight);
assert.equal(acrossMidnight.until,101.55);
const night=action();
sleepy=true;
step(a,night);
assert(night.readingClosing);
sleepy=false;
settings.dayCycle=false;
light=0;
const staticTime=action();
staticTime.requiresRoof=false;
step(a,staticTime);
assert.equal(staticTime.until,182);
console.log('PASS: reading cap across midnight, stable closing animation, fatigue and fixed time.');
