const tideLab=(()=>{
 const C=tideCore(TIDE_BASE),{clamp,actions,phases,social,fact,outcome,consolidate}=C;
 const id=()=>Array.from(crypto.getRandomValues(new Uint32Array(3)),n=>n.toString(16).padStart(8,'0')).join('');
 const key='kelp-tide-1-'+(expandedWorld?'wide':'core');
 const defaults=()=>({version:1,actors:[C.actor(id(),'VIM')],events:[],clock:0,run:id(),seq:0,serial:0,
   enabled:false,notices:false,talk:false,science:false,trace:null});
 let state=defaults(),db,ready=false,queue=[],epoch=0,dirty=false,delay=0,selected='',status='',elapsed=0,refresh=0;
 const mother=()=>state.actors[0], children=()=>state.actors.slice(1);
 const models=()=>[...C.models].filter(([k])=>k!=='base');
 const crcTable=Uint32Array.from({length:256},(_,c)=>{
   for(let i=0;i<8;i++)c=(c>>>1)^((c&1)?0xedb88320:0);
   return c;
 });
 const checksum=text=>{
   let c=0xffffffff;
   for(const n of new TextEncoder().encode(text))c=(c>>>8)^crcTable[(c^n)&255];
   return (c^0xffffffff)>>>0;
 };
 function pack(data){const text=JSON.stringify(data);return {text,crc32:checksum(text)};}
 function unpack(p){
   if(typeof p?.text!=='string'||checksum(p.text)!==p.crc32)throw Error('CRC32');
   return JSON.parse(p.text,(k,v)=>{if(['__proto__','prototype','constructor'].includes(k)||typeof v==='number'&&!Number.isFinite(v))throw Error('Format');return v;});
 }
 const req=r=>new Promise((yes,no)=>{r.onsuccess=()=>yes(r.result);r.onerror=()=>no(r.error);});
 const done=t=>new Promise((yes,no)=>{t.oncomplete=yes;t.onabort=()=>no(t.error||Error('Abbruch'));});
 const read=(name,k)=>req(db.transaction(name).objectStore(name).get(k));
 const all=name=>req(db.transaction(name).objectStore(name).getAll());
 const error=e=>{status='Fehler: '+(e.message||e);$('tl-state').textContent=status;$('tl-feedback').textContent=status;console.warn('TideLab',e);};
 const bundle=()=>({state,models:models(),base:checksumBase});
 const checksumBase=checksum(JSON.stringify(TIDE_BASE));
 const fits=(p,n)=>Array.isArray(p)&&p.length===n&&p.every(x=>Number.isFinite(x)&&Math.abs(x)<10000000);
 function validate(a,net){
   const record=x=>x&&typeof x==='object'&&!Array.isArray(x);
   if(!record(a)||!net||typeof a.id!=='string'||!/^[a-f0-9]{24}$/.test(a.id)||typeof a.name!=='string'||a.name.length>42||
     !fits(a.lex,net.vocab.length)||!fits(a.head,net.width)||!fits(a.skill,4)||!Number.isInteger(a.phase)||!phases[a.phase]||typeof a.model!=='string'||
     !['facts','memo','notes','recent','anchors'].every(k=>Array.isArray(a[k]))||
     !['social','stats','interest'].every(k=>record(a[k]))||
     !['turn','age','tension','confidence','energy','lastContact','blocked'].every(k=>Number.isFinite(a[k]))||
     a.pos&&!fits(a.pos,3)||a.home&&!fits(a.home,3)||a.facts.some(x=>typeof x!=='string')||a.notes.length>10||a.memo.length>12||
     a.pending&&(!record(a.pending)||!Number.isInteger(a.pending.k)||!actions[a.pending.k]||
       (a.pending.dest&&!fits(a.pending.dest,3))||![a.pending.energy,a.pending.stress,a.pending.distance].every(Number.isFinite))||
     !Object.values(a.interest).every(Number.isFinite)||
     !a.notes.every(x=>fits(x,5))||a.notes.some(x=>x.some(y=>y<30||y>90))||
     Object.values(a.stats).some(s=>!record(s)||!['q','n','bad','good','last','err'].every(k=>Number.isFinite(s[k])))||
     Object.values(a.social).some(s=>!record(s)||!['trust','help','contacts','requests','shared','estimate','effect'].every(k=>Number.isFinite(s[k])))||
     a.pigment!=null&&(!Number.isInteger(a.pigment)||a.pigment<6||a.pigment>15)||typeof a.art!=='string'||a.art&&readSheet({sheet:a.art})!==a.art)throw Error('Ungültige Identität');
 }
 function check(b){
   if(b.base!==checksumBase||b.state?.version!==1||!Array.isArray(b.models)||b.models.length>6)throw Error('Checkpoint-Version');
   const c=tideCore(TIDE_BASE),s=b.state;
   for(const [k,m] of b.models){if(!/^[a-f0-9]{24}$/.test(k))throw Error('Modell-ID');c.register(k,m);}
   if(s.trace&&(typeof s.trace.key!=='string'||![s.trace.when,s.trace.energy,s.trace.warmth,s.trace.hygiene,s.trace.seen].every(Number.isFinite)))throw Error('Zeitfenster');
   if(!['enabled','talk','notices','science'].every(k=>typeof s[k]==='boolean'))throw Error('Optionen');
   if(!Array.isArray(s.actors)||!s.actors.length||s.actors.length>7||!Array.isArray(s.events)||s.events.some(e=>!e||typeof e.id!=='string')||!Number.isFinite(s.clock)||
      new Set(s.actors.map(x=>x.id)).size!==s.actors.length||!Number.isSafeInteger(s.serial)||!Number.isSafeInteger(s.seq))throw Error('Format');
   for(const a of s.actors)validate(a,c.models.get(a.model));
   return c.models;
 }
 function install(b){
   const weights=check(b);C.models.clear();for(const [k,m] of weights)C.models.set(k,m);
   state=b.state;
   if(!state.enabled)state.talk=state.science=false;
   for(const a of state.actors){
     if(a.pending&&(!Number.isInteger(a.pending.k)||!actions[a.pending.k]||a.pending.dest&&!fits(a.pending.dest,3)))a.pending=null;
   }
   radioHold=0;selected=mother().id;epoch++;delay=0;elapsed=0;
 }
 function emit(a,kind,text,extra={}){
   const e={id:state.run+':'+(++state.seq),at:Math.round(state.clock*10)/10,utc:new Date().toISOString(),actor:a.id,name:a.name,kind,text,
     phase:a.phase,energy:a.energy,tension:a.tension,...extra};
   queue.push(e);dirty=true;
   state.events.push(e);if(state.events.length>80)state.events.shift();
   if(kind!=='Wahl'){a.memo=[...a.memo.slice(-11),e.id];if(['Geburt','Phase','Erstfund','Erbe'].includes(kind))a.anchors=[...a.anchors.slice(-79),e.id];}
   if(vim&&state.enabled&&state.notices&&['Geburt','Phase','Erstfund'].includes(kind))vimNotice(vim,a.name+' · '+kind,text,1,'compass');
   if(state.enabled&&state.talk&&kind==='Funk'&&(state.clock>=radioHold||extra.via==='Namenswahl')){
     if(extra.via==='Namenswahl')radioHold=state.clock+5;
     $('tl-radio').textContent=a.name+' › '+text;$('tl-radio').hidden=false;clearTimeout(talkTimer);
     talkTimer=setTimeout(()=>$('tl-radio').hidden=true,5400);
   }
 }
 let talkTimer=0,radioHold=0,busy=null;
 async function save(force=false){
   if(!db||!ready)return;
   if(busy){await busy;if(force)return save(true);return;}
   if(!dirty&&!force)return;
   const count=queue.length;
   state.serial++;dirty=false;
   const snap=pack(bundle()),t=db.transaction(['slots','journal'],'readwrite');
   const pending=done(t);
   t.objectStore('slots').put(snap,state.serial%2);
   for(const e of queue)t.objectStore('journal').put(e,e.id);
   busy=pending.then(()=>{queue.splice(0,count);status='Lokal · #'+state.serial;})
     .catch(e=>{dirty=true;error(e);throw e;}).finally(()=>busy=null);
   await busy;
 }
 const safeSave=()=>save().catch(error);
 async function checkpoint(label){
   await save(true);
   const t=db.transaction('copies','readwrite'),p=done(t);
   t.objectStore('copies').put(pack({bundle:bundle(),game:saveGameSnapshot()}),new Date().toISOString()+' · '+label);
   await p;
 }
 async function start(){
   try{
     if(navigator.locks){
       const held=await new Promise((ok,no)=>navigator.locks.request(key,{ifAvailable:true},lock=>{
         ok(!!lock);return lock?new Promise(()=>{}):undefined;
       }).catch(no));
       if(!held)throw Error('TideLab ist in einem anderen Tab geöffnet.');
     }
     const r=indexedDB.open(key,1);
     r.onupgradeneeded=()=>{for(const n of ['slots','journal','copies'])r.result.createObjectStore(n);};
     db=await req(r);
     const slots=await all('slots'),candidates=[];
     for(const slot of slots)try{const b=unpack(slot);check(b);candidates.push(b);}catch{}
     if(slots.length&&!candidates.length)throw Error('Kein lesbarer Speicherplatz – Original bleibt erhalten');
     if(candidates.length)install(candidates.sort((a,b)=>b.state.serial-a.state.serial)[0]);
     state.run=id();state.seq=0;ready=true;
     status=candidates.length<slots.length?'Reservestand geladen':'Lokal · #'+state.serial;
     if(!slots.length){dirty=true;await save();}
   }catch(e){error(e);}
 }
 function birth(name,model='base'){
   if(children().length>=6)throw Error('Maximal sechs Begleiter');
   const a=C.actor(id(),name,model,mother().id);
   if(state.actors.length===1&&model==='base'&&name==='Tochter')a.autoName=true;
   state.actors.push(a);selected=a.id;
   emit(a,'Geburt',name,{source:C.models.get(model).source,model,parent:mother().id,via:'Initialisierung'});
 }
 const alive=()=>ready&&expandedWorld;
 const family=()=>alive()&&state.enabled;
 const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);
 const pos=()=>[F[CX],F[CY],F[CZ]];
 const clear=p=>densityDistance(...p,true)<-.19&&vimRockClearance(...p)>(p[1]>=-9?.19:.18);
 const path=(p,q)=>{
   const n=Math.ceil(dist(p,q)/.48);
   for(let i=1;i<=n;i++)if(!clear(p.map((x,j)=>mix(x,q[j],i/n))))return false;return true;
 };
 function nearby(a,v){
   const p=a.pos,all=[],add=(label,t,kind)=>{
     const d=dist(p,t);
     if(typeof label==='string'&&d<15&&!a.facts.includes(label)&&path(p,t))all.push({label,t,d,kind});
   };
   for(const r of relics)add(r.name,[r.x,r.y,r.z],'Relikt');
   for(const m of vimIslandObjects.gear)if(!m.contained&&vimKitRemaining(v.life,m))add(m.label,[m.x,m.y+.42,m.z],'Probe');
   for(const g of v.life.garden)add(VIM_SEED_TYPES[g.kind].plant,[g.x,landFooting(g.x,g.z)+.68,g.z],'Pflanze');
   for(const i of visibleLife){
     const {index,data}=lakeLife[i],label=vimFauna.get(index);if(!label)continue;
     for(let j=0;j<Math.min(5,lifeCounts[i]);j++)add(label,Array.from(data.subarray(j*8,j*8+3)),'Fauna');
   }
   return all.sort((l,r)=>l.d-r.d);
 }
 // A single, explainable naming decision after shared experience; no timer or random name picker.
 function nameDaughter(a){
   if(a===state.actors[1]&&a.model==="base"&&a.name==="Luma"&&a.namedByVim===undefined)a.autoName=true;
   const b=mother(),bond=social(b,a);
   if(a!==state.actors[1]||a.autoName!==true||a.namedByVim||bond.contacts<8||a.phase<2||a.tension>.5)return;
   const themes=[
     ['Mira',['fauna','garden'],/fisch|korall|blüte|pflanz|wal\b|kelp/i],
     ['Lyra',['creative','guitar','paint'],/lied|musik|klang|gitarre|atelier/i],
     ['Neri',['site','dive','cave'],/riff|meer|wasser|küste|atoll|tief/i],
     ['Nova',['gear','kit'],/relikt|fund|kiste|schatz|archiv/i]
   ];
   const scores=themes.map(([name,keys,re])=>{
     const affinity=Math.max(0,...keys.map(k=>b.interest[k]||0));
     const common=b.facts.filter(f=>re.test(f)&&(a.facts.includes(f)||a.facts.includes('VIM: '+f))).length;
     const own=keys.includes('creative')?a.notes.length:0;
     return {name,value:affinity+.16*Math.min(4,common)+.05*Math.min(3,own),common,affinity};
   }).sort((x,y)=>y.value-x.value);
   const best=scores[0],keep=.44+.12*b.tension+.04*Math.min(bond.help,3);
   const old=a.name;
   a.name=best.value>keep&&best.value-scores[1].value>.08?best.name:'Tochter';
   a.namedByVim=true;a.autoName=false;
   const sentence=a.name==='Tochter'?'Ich nenne dich Tochter.':'Ich nenne dich '+a.name+'.';
   emit(b,'Namenswahl',sentence,{to:a.id,old,scores,keep,via:'Interessen, gemeinsame Erinnerungen und Fürsorge'});
   emit(a,'Name',a.name,{from:b.id});
   if(state.talk)emit(b,'Funk',sentence,{via:'Namenswahl'});
 }
 function exchange(a,kind,content,intent,topic,other){
   const b=mother(),s=social(a,b),t=social(b,a);
   a.lastContact=a.age;s.contacts++;t.contacts++;
   const packet={kind,content,from:a.id,to:b.id,topic:TIDE_BASE.topics[topic]};
   emit(a,'Funk',C.speak(a,intent,topic),{packet,via:'Neuronale Wortfolge · strukturierte Nachricht'});
   const info=other||b.facts.at(-1);
   const request=kind==='Hilfe';
   if(request){s.requests++;t.help++;a.tension*=.47;a.energy=clamp(a.energy+.19);a.blocked=0;}
   if(kind==='Fund'&&fact(b,content)){
     a.skill[3]++;t.shared++;emit(b,'Erbe',content,{from:a.id,via:'Bericht, nicht selbst gesehen'});
   }
   if(info&&fact(a,'VIM: '+info)){s.shared++;a.skill[0]++;}
   const advice=request?'Rückkehr':info||'Nähe';
   emit(b,'Kontakt',advice,{packet:{kind:request?'Schutz':'Hinweis',to:a.id,from:b.id,content:advice},via:'Fürsorgeregel'});
   s.trust=clamp(s.trust+.03);t.estimate=a.tension;
 }
 function compose(a){
   const b=mother(),notes=(b.notes.at(-1)??[50,57,60,65,62]).slice(),j=Math.floor(5*Math.random());
   notes[j]=clamp(notes[j]+C.pick([-5,-2,2,5]),43,81);
   a.notes=[...a.notes.slice(-9),notes];b.notes=[...b.notes.slice(-9),notes.slice()];
   const verse=C.speak(a,'vers',4);
   const phrase=C.pick(['Hinter dem Blau wartet Ruhe .','Zwischen zwei Wellen wohnt Nähe .','Aus einem Ton wächst Hilfe .',
     'Wenn alles schweigt bleibt Wärme .','Das Meer behält keine Spur für immer .']);
   const steps=C.teach(a,phrase);
   emit(b,'Unterricht',phrase,{to:a.id,steps,via:'Lehrtext · SGD Sprachbias'});
   emit(a,'Funk',verse,{packet:{to:b.id,kind:'Motiv',notes},via:'Neuronaler Vers + stochastische Variation'});
   emit(b,'Erbe',verse,{from:a.id,notes,via:'Gemeinsames Motiv'});a.skill[3]++;
 }
 // Transient dynamics: don't serialize old velocity across reloads or rescues.
 const swimmers=new WeakMap();
 const wrapAngle=x=>Math.atan2(Math.sin(x),Math.cos(x));
 function move(a,dt,index){
   const p=pos(),q=a.pos;
   const f=F[YAW]+(index%2?-1:1)*(.78+index*.17);
   let m=swimmers.get(a);
   if(!q||!m){
     m={bearing:f,yaw:-F[YAW],pitch:0,bank:0,v:[0,0,0],beat:index,until:0};
     swimmers.set(a,m);
   }
   m.bearing+=wrapAngle(f-m.bearing)*(1-Math.exp(-3.2*dt));
   const bearing=m.bearing,c=Math.cos(bearing),s=Math.sin(bearing);
   const dock=[p[0]+1.34*s,p[1]+.18+.075*Math.sin(state.clock*1.6+index),p[2]-1.34*c];
   // Recheck the whole corridor on travel or at 8 Hz; individual steps always collide.
   if(a.age>=m.until||!m.center||dist(p,m.center)>.32||dist(dock,m.dock)>.36){
     m.open=clear(dock)&&path(p,dock);m.until=a.age+.125;m.center=p;m.dock=dock;
   }
   const safe=m.open?dock:p, gap=q?dist(q,p):Infinity;
   if(!q||gap>32||!clear(q)||a.blocked>2){
     if(q&&a.age>=(a.nextRescue||0)){a.nextRescue=a.age+6;emit(a,'Bergung','Rückholanker',{via:'Sicherheitsversatz',from:q,to:safe});a.tension=clamp(a.tension+.25);}
     a.pos=clear(safe)?safe:p;a.blocked=0;m.v.fill(0);m.until=0;
     if(a.pending)a.pending.failed=true;
     return;
   }
   const leash=6+3*a.phase;
   if(gap>leash&&a.pending?.dest)a.pending.failed=true;
   const dest=a.pending?.failed||a.energy<.15?safe:(a.pending?.dest??safe);
   const n=dist(q,dest),speed=Math.min(5*n,2.7+6.3*clamp((gap-2.6)/4.3));
   const blend=1-Math.exp(-12*dt);
   for(let j=0;j<3;j++)m.v[j]+=((dest[j]-q[j])*speed/Math.max(.001,n)-m.v[j])*blend;
   const next=q.map((x,j)=>x+m.v[j]*dt);
   if(path(q,next)){a.pos=next;a.blocked=Math.max(0,a.blocked-dt*2);}
   else{
     a.blocked+=dt;m.until=0;
     const side=[q[0]+dt*c,q[1]+dt,q[2]+dt*s];
     if(clear(side)){a.pos=side;m.v=[c,1,s];}else m.v.fill(0);
   }
   const [dx,dy,dz]=m.v,h=Math.hypot(dx,dz);
   const turn=h>.17?wrapAngle(Math.atan2(-dx,-dz)-m.yaw):0;
   m.yaw=wrapAngle(m.yaw+clamp(turn*(1-Math.exp(-6*dt)),-3.6*dt,3.6*dt));
   m.bank+=(clamp(-turn*.32,-.38,.38)-m.bank)*(1-Math.exp(-5*dt));
   m.pitch+=(clamp(Math.atan2(dy,h+.3),-.55,.55)-m.pitch)*(1-Math.exp(-5*dt));
   m.beat+=dt*(2.45+Math.min(3.2,h*.85));
 }
 function decide(a,v){
   const b=mother(),parent=social(b,a),p=pos(),d=dist(a.pos,p),wet=!walking;
   const targets=nearby(a,v);
   // Near-field sample, without consulting the world map.
   const ground=itemGroundAt(a.pos[0],a.pos[2]);
   const sample=[a.pos[0],Math.max(a.pos[1]-2.5,ground+.55),a.pos[2]];
   const sampleName=(sample[1]>-1?'Küste ':sample[1]-ground<1?'Grund ':'Wasser ')+sample.map(n=>Math.floor(n/10)).join('/');
   if(Number.isFinite(ground)&&!a.facts.includes(sampleName)&&path(a.pos,sample))targets.push({label:sampleName,t:sample,d:dist(a.pos,sample),kind:'Messung'});
   const sight=d<8&&path(a.pos,p);
   const demo=sight?(v.stationTrip?.terminal?.app||v.landAction?.kind||v.focus?.label||(walking?'Gehen':'Tauchen')):null;
   const old=a.pending;
   if(old){
     let reward=0;
     const reached=old.dest&&dist(a.pos,old.dest)<1.45;
     if(old.failed)reward=-.8;
     else switch(old.k){
       case 0:reward=clamp(old.stress-a.tension+(old.distance-d)*.09,-1,.8);break;
       case 1:
         if(sight){a.skill[0]++;reward=fact(a,'Beobachtet: '+demo)?.68:.08;
           emit(a,'Beobachtung',demo,{via:'Sichtlinie',from:b.id});
           if(demo==='paint'||demo==='guitar')a.interest.Atelier=clamp((a.interest.Atelier||0)+.16);}
         else reward=-.27;break;
       case 2:
         if(reached){
           const cell='Ort '+a.pos.map(n=>Math.round(n/3)).join('/');
           reward=fact(a,cell)?.66:.04;
           if(reward>.5){a.skill[2]++;if(!a.home||reward>a.confidence)a.home=a.pos.slice();}
         }else reward=-.42;break;
       case 3:{
         const found=targets.find(t=>t.label===old.label&&t.d<3.6)??(old.sample&&reached?{label:old.label,t:a.pos.slice(),kind:"Messung"}:null);
         if(found&&fact(a,found.label)){
           if(found.kind==='Pflanze'||found.kind==='Fauna'||found.kind==='Relikt'){
             a.pigment=[...found.label].reduce((n,c)=>(n+c.codePointAt(0))%10,0)+6;
             a.specimen=found.label;
           }
           a.skill[1]++;if(a.phase>=2)a.skill[2]++;
           reward=.92;emit(a,'Erstfund',found.label,{via:'Nahmessung',kindOf:found.kind,point:found.t});
           exchange(a,'Fund',found.label,'teilen',10);
         }else reward=-.25;
         break;
       }
       case 4:reward=clamp((a.energy-old.energy)*2);break;
       case 5:compose(a);reward=.36+.19*(1-a.tension)-.28*a.recent.filter(x=>x==='Atelier').length;break;
       case 6:
         if(reached&&v.stationTrip){
           const art=makeStationTerminal('paint',{},Math.floor(a.age*31)+a.turn);
           for(let j=0;j<48;j++){art.tick=j;studioScene(art,v);}
           a.art=a.pigment?art.sheet.replaceAll('m',String.fromCharCode(97+a.pigment)):art.sheet;reward=.83;emit(a,'Atelier','Stationsbild',{via:'Prozedurales Paint',desk:old.desk,sample:a.specimen??null});
         }else reward=-.24;break;
     }
     const prediction=C.train(a,old.k,old.wet,reward);
     outcome(a,actions[old.k],reward,emit,{prediction,wet:old.wet});
     if(a.turn%8===0)consolidate(a,emit);
   }
   const phase=C.stage(a);
   if(phase!==a.phase){a.phase=phase;emit(a,'Phase',phases[phase],{via:'Kompetenzschwellen',skill:[...a.skill]});}
   nameDaughter(a);
   const risk=d>6+2*a.phase||a.blocked>.65||a.tension>.72||a.energy<.13?2:clamp(d/10+a.tension*.5);
   parent.estimate=clamp(risk*.5+(1-a.energy)*.4);
   if(a.support){
     const effect=clamp(a.support-beforeRisk(a,d),-1,1);
     parent.effect+=.2*(effect-parent.effect);parent.trust=clamp(parent.trust+effect*.1);
     outcome(b,'Fürsorge',effect,emit,{recipient:a.id});a.support=0;
   }
   if(risk>1||a.age-a.lastContact>13+a.phase*6+5*parent.effect){
     a.support=beforeRisk(a,d);
     exchange(a,risk>1?'Hilfe':'Frage',demo||'Weg',risk>1?'bitte':'frage',risk>1?9:0,v.entries[0]?.label);
   }
   const desk=v.stationTrip?.terminal?.desk??null;
   const request=demo==='paint'||demo==='guitar'?5:targets.length?3:1;
   if(sight&&a.turn%5===0)emit(b,'Vorschlag',actions[request],{to:a.id,via:'Beobachtetes Vorbild oder lokaler Reiz'});
   const k=C.choose(a,{wet,risk,targets,desk:Number.isInteger(desk),near:d<3,request},emit);
   if(k!==request&&a.phase>1&&a.turn%6===0&&risk<1)exchange(a,'Alternative',actions[k],'anders',6);
   let dest=null,label=null;
   if(k===2){
     const ang=Math.random()*TAU,r=2+a.phase*1.35;
     dest=[p[0]+r*Math.sin(ang),p[1]+(wet?Math.sin(ang):.4),p[2]+r*Math.cos(ang)];
   }
   if(k===3){dest=targets[0].t.slice();label=targets[0].label;}
   if(k===4&&a.home&&dist(p,a.home)<6)dest=a.home.slice();
   if(k===6){const t=STATION_TERMINALS[desk];dest=[t.x+.44,t.y,t.z+.52];}
   a.pending={k,dest,label,sample:k===3&&targets[0].kind==='Messung',energy:a.energy,stress:a.tension,distance:d,wet,desk};
   a.next=a.age+(risk>1?2:4+Math.min(4,children().length)+Math.random()*1.7);
 }
 function beforeRisk(a,d){return clamp(a.tension*.5+d*.05+(1-a.energy)*.4);}
 function step(v,dt){
   if(!alive()||v!==vim)return;
   try{
     state.clock+=dt;dirty=true;elapsed+=dt;
     const b=mother();b.age+=dt;
     if(!b.journalSeeded&&Array.isArray(v.entries)){
       let added=0;
       for(const entry of [...v.entries].reverse())if(entry.label&&fact(b,entry.label))added++;
       b.journalSeeded=true;
       if(added)emit(b,'Bestand','VIM-Journal',{added,via:'Journalimport · keine simulierten Erfolge'});
     }
     const needs=v.life.homeNeeds;
     b.energy=needs.energy;b.tension=clamp((1-needs.warmth)*.45+(v.waterStall||0)*.25+b.tension*.96);
     let inferred=false;
     if(state.enabled)for(let i=0;i<state.actors.length-1;i++){
       const a=state.actors[i+1];
       a.age+=dt;move(a,Math.min(dt,.1),i);
       a.energy=clamp(a.energy+dt*(a.pending?.k===4?.059:-.006));
       if(!inferred&&a.age>=(a.next||0)){decide(a,v);inferred=true;}
     }
     if(state.trace&&state.clock>=state.trace.when){
       const t=state.trace;state.trace=null;
       const net=clamp((needs.energy-t.energy)+(needs.warmth-t.warmth)*.5+(needs.hygiene-t.hygiene)*.3+
          .14*(v.seen.size-t.seen)-.12*(v.waterStall||0),-.9,.9);
       outcome(b,t.key,net,emit,{delay:24,via:'Zeitfenster, keine Kausalitätsgarantie'});
     }
     if(state.clock>=delay){consolidate(b,emit);delay=state.clock+75;}
     if(elapsed>12){safeSave();elapsed=0;}
   }catch(e){if(state.enabled){state.enabled=false;updateOptions();}else ready=false;error(e);}
 }
 function result(v,task,ok){
   if(!alive()||vim!==v||typeof task.kind!=='string')return;
   const b=mother(),k=vimLandTaskFamily(task)||task.kind;
   const r=ok?.54:['roam','sleep','rest','sun','dive','weatherWait'].includes(task.kind)?0:-.34;
   outcome(b,k,r,emit,{kind:task.kind,label:task.label,signal:'vorhandener Fortschrittsindikator'});
   if(!state.trace){const n=v.life.homeNeeds;state.trace={when:state.clock+24,key:k,energy:n.energy,hygiene:n.hygiene,warmth:n.warmth,seen:v.seen.size};}
 }
 function seen(s){
   if(!alive()||typeof s.label!=='string'||!s.label)return;
   const b=mother();if(fact(b,s.label))emit(b,'Erstfund',s.label,{via:'VIM-Journal'});
   if(s.type)outcome(b,s.type,.65,emit,{label:s.label});
 }
 function bias(k){
   if(!alive())return 0;
   const b=mother(),kids=state.enabled?children():[];
   const tension=Math.max(0,...kids.map(a=>social(b,a).estimate));
   const demo=kids.some(a=>a.phase<2)&&['creative','garden','leisure','fauna'].includes(k)?2:0;
   const shared=kids.some(a=>a.phase>=2&&(a.plan==='Atelier'&&k==='creative'||a.plan==='Archiv'&&k==='gear'))?3:0;
   const transferred=k==='gear'||k==='kit'||k==='site'?Math.min(3,kids.reduce((n,a)=>n+social(b,a).shared*social(b,a).trust,0)):0;
   return clamp(transferred+8*C.utility(b,k)+demo+shared-(['dive','roam','cave'].includes(k)?(8*tension+3*b.tension+4*(1-b.energy)):0),-12,10);
 }
 function drawing(){return family()?children().find(a=>a.art)?.art:null;}
 const bodies=[];
 function youngRay(i){
   const mesh=new LakeMesh(),tint=(i%3)*.5;
   // Dorsal and ventral surfaces meet at the rim. UVs occupy the colour channels.
   for(const side of [1,-1]){
     mesh.patch(32,18,(u,v)=>{
       const x=2*u-1,r=Math.abs(x),core=Math.exp(-x*x*15);
       const chord=Math.sqrt(Math.max(0,1-x*x))*(.067+.115*core+.049*(1-r));
       const y=(.016+.056*core)*(1-r*r)*Math.sin(Math.PI*v)*side-.024*r*r;
       return [.415*x,y,.105*r*r+chord*(v*2-1)+.022*core];
     },(u,v)=>[u,v,tint,side>0?1:0],76);
   }
   for(const side of [-1,1]){
     const x=side*.09;
     mesh.ball(x,.026,-.108,.033,.026,.041,[.042,.19,.21],58,0,0,6,9);
     mesh.ball(x+side*.013,.034,-.129,.018,.016,.02,[.005,.014,.028],58,0,0,6,9);
     mesh.ball(x+side*.017,.043,-.144,.005,.005,.005,[.82,.95,1],15,0,0,4,6);
     mesh.patch(9,8,(u,v)=>{
       const r=.024*(1-.83*u);
       return [side*(.058+.021*Math.sin(u*3.14))+r*Math.cos(v*TAU),-.009-.035*u*u+r*Math.sin(v*TAU),-.115-.132*u];
     },u=>[.07+.21*u,.29+.35*u,.32+.33*u],58);
   }
   mesh.patch(18,7,(u,v)=>{
     const r=.021*(1-.91*u);
     return [r*Math.cos(v*TAU),r*Math.sin(v*TAU),.165+.37*u];
   },u=>[.04+.04*u,.21+.17*u,.28+.15*u],58);
   const m=mesh.upload();m.rest=new Float32Array(mesh.data);m.bind=m.rest.slice();m.posed=m.rest.slice();return m;
 }
 function draw(r){
   if(!family()||!vim)return;
   children().forEach((a,i)=>{
     const swim=swimmers.get(a);
     if(!a.pos||!swim||dist(pos(),a.pos)>36)return;
     const m=bodies[i]??=youngRay(i);
     if(m.last!==state.clock||m.actor!==a){
       const {beat,yaw,bank,pitch}=swim;
       for(let j=0;j<m.rest.length;j+=12){
         const x=m.rest[j],z=m.rest[j+2],wing=Math.max(0,Math.abs(x)-.094),tail=Math.max(0,z-.21);
         if(wing>0||tail>0){
           const angle=wing*1.63*Math.sin(beat-3*wing-2*z);
           const sn=Math.sin(angle)*Math.sign(x),cs=Math.cos(angle);
           m.bind[j]=x+Math.sign(x)*wing*(cs-1)+.12*tail*Math.sin(beat-8*tail);
           m.bind[j+1]=m.rest[j+1]+sn*Math.sign(x)*wing+.17*tail*Math.sin(beat-7*tail);
           m.bind[j+3]=cs*m.rest[j+3]-sn*m.rest[j+4];
           m.bind[j+4]=sn*m.rest[j+3]+cs*m.rest[j+4];
         }
       }
       const y=Math.sin(yaw/2),Y=Math.cos(yaw/2),x=Math.sin(pitch/2),X=Math.cos(pitch/2),z=Math.sin(bank/2),Z=Math.cos(bank/2);
       moveBlenderModel(m,a.pos,[Y*x*Z+y*X*z,y*X*Z-Y*x*z,Y*X*z-y*x*Z,Y*X*Z+y*x*z]);
       m.last=state.clock;m.actor=a;
     }
     drawLakeMesh(r,m);
   });
 }
 function download(value,name){
   const url=URL.createObjectURL(new Blob([JSON.stringify(value)],{type:'application/json'})),link=document.createElement('a');
   link.href=url;link.download=name+'-'+Date.now()+'.json';link.click();setTimeout(()=>URL.revokeObjectURL(url),5000);
 }
 const current=()=>state.actors.find(a=>a.id===selected)||mother();
 const dialog=$('tide-lab');
 function paint(){
   const a=current(),b=mother(),en=language==='en';
   const metrics=state.enabled&&state.science;
   $('tl-data').hidden=$('tl-metrics').hidden=!metrics;
   for(const option of $('tl-entity').options){
     const who=state.actors.find(x=>x.id===option.value);
     if(who&&who.name!==option.text)option.text=who.name;
   }
   const pct=n=>Math.round(n*100)+'%';
   $('tl-name').textContent=a.name+'  /  '+(a===b?(en?'Mentor':'Begleitung'):phases[a.phase]);
   $('tl-info').textContent=[a.id,(a.age/60).toFixed(1)+' min',a===b?'VIM · Heuristik + Erfahrung':C.models.get(a.model).source,
     a===b?'':actions[a.pending?.k]??'–'].filter(Boolean).join('  ·  ');
   $('tl-data').textContent=(en?'Energy · tension · confidence':'Energie · Anspannung · Zuversicht')+'   '+[a.energy,a.tension,a.confidence].map(pct).join('  /  ')+
     '\n'+(en?'Project':'Vorhaben')+': '+(a.plan??'–')+'    '+(en?'Knowledge':'Merkpunkte')+': '+a.facts.length+(a.specimen?'\n'+(en?'Colour sample: ':'Farbprobe: ')+a.specimen:'')+
     (a===b?'':'\nVorbilder · Nahfunde · eigene Erkundungen · Weitergaben: '+a.skill.join(' / '))+
     '\n'+Object.entries(a.stats).map(([k,s])=>k+'   '+s.n+'×    '+s.q.toFixed(2)+'   ±'+s.err.toFixed(2)+'    '+(a.interest[k]||0).toFixed(2)).join('\n')+
     '\n'+Object.entries(a.social).map(([k,s])=>(state.actors.find(p=>p.id===k)?.name||k)+': '+s.contacts+' Kontakte · '+s.help+' Hilfen · '+s.shared+' Hinweise · Vertrauen '+pct(s.trust)).join('\n');
   $('tl-state').textContent=status;
   $('tl-motif').disabled=!a.notes.length;
   $('tl-art').disabled=!a.art;
   const items=state.events.filter(e=>($('tl-scope').value==='all'||e.actor===a.id)&&
       (state.science||!['Wahl','Ergebnis'].includes(e.kind))&&(state.talk||e.kind!=='Funk'));
   $('tl-list').textContent=items.slice(-35).reverse().map(e=>
     Math.floor(e.at/60)+':'+String(Math.floor(e.at%60)).padStart(2,'0')+'  '+e.name+' · '+e.kind+'   '+e.text+
     (state.science?'\n'+JSON.stringify(e,(k,v)=>typeof v==='number'?Math.round(v*1000)/1000:v):'')).join('\n\n');
 }
 function updateOptions(){
   $('tl-settings').hidden=!expandedWorld;
   $('tl-enabled').disabled=!ready;
   $('tl-extra').hidden=!family();
   $('tl-watch').hidden=!family();
   for(const k of ['enabled','science','talk','notices'])$('tl-'+k).checked=k==='enabled'?family():family()&&state[k];
   if(!family()||!state.talk)$('tl-radio').hidden=true;
   $('tl-feedback').textContent=ready?'':status;
 }
 function sync(){
   const sel=$('tl-entity');sel.replaceChildren(...state.actors.map(a=>new Option(a.name,a.id)));
   selected=current().id;sel.value=selected;
   updateOptions();
   paint();
 }
 async function copies(){
   const keys=await req(db.transaction('copies').objectStore('copies').getAllKeys());
   $('tl-copies').replaceChildren(...keys.reverse().map(k=>new Option(k,k)));
 }
 function listen(){
   if(!current().notes.length||!settings.effects)return;
   sound();if(!AC||!EFFECTS)return;
   current().notes.at(-1).forEach((n,j)=>{
     const o=AC.createOscillator(),v=AC.createGain(),t=AC.currentTime+j*.31;
     o.frequency.value=440*2**((n-69)/12);v.gain.setValueAtTime(.055,t);v.gain.exponentialRampToValueAtTime(.0001,t+1.3);
     o.connect(v);v.connect(EFFECTS);o.start(t);o.stop(t+1.32);o.onended=()=>{o.disconnect();v.disconnect();};
   });
 }
 async function restore(data){
   if(vim||!menu)throw Error('Bitte zuerst VIM beenden und ins Hauptmenü wechseln.');
   check(data.bundle);
   const world=data.game?parseSaveGame(JSON.stringify(data.game)):null;
   if(!confirm('Entwicklung und enthaltene Spielwelt wiederherstellen? Der bisherige Stand wird zuvor gesichert.'))return;
   await checkpoint('Vor Wiederherstellung');
   const serial=state.serial;
   if(data.journal){
     if(!Array.isArray(data.journal)||data.journal.some(e=>typeof e.id!=='string'))throw Error('Journal');
     const t=db.transaction('journal','readwrite'),finished=done(t);
     for(const e of data.journal){
       const store=t.objectStore('journal'),q=store.getKey(e.id);
       q.onsuccess=()=>{if(q.result===undefined)store.put(e,e.id);};
     }
     await finished;
   }
   install(data.bundle);state.serial=serial;state.run=id();state.seq=0;
   if(world)applySaveGame(world);
   emit(mother(),'Zweig','Wiederherstellung',{via:'Import'});await save(true);
 }
 async function readFile(file){
   if(!file||file.size>128*1024*1024)throw Error('Max. 128 MiB');
   return JSON.parse(await file.text());
 }
 async function importOne(p){
   if(children().length>=6)throw Error('Maximal sechs Begleiter');
   const x=unpack(p);
   if(!Array.isArray(x.history)||x.history.some(e=>!e||typeof e.id!=='string'))throw Error('Chronik');
   if(x.version!==1||x.a.parent===null)throw Error('VIM nur als Gesamtsicherung wiederherstellen');
   if(x.base!==checksumBase)throw Error('Modellversion');
   const model=x.a.model;
   if(model!=='base'&&!C.models.has(model)){
     if(!/^[a-f0-9]{24}$/.test(model))throw Error('Modell-ID');
     const test=tideCore(TIDE_BASE);test.register(model,x.weights);validate(x.a,x.weights);
   }else if(model!=='base'&&JSON.stringify(x.weights)!==JSON.stringify(C.models.get(model)))throw Error('Gewichtskonflikt');
   validate(x.a,C.models.get(model)||x.weights);
   await checkpoint('Vor Einzelimport');
   if(!C.models.has(model))C.register(model,x.weights);
   const a=x.a,original=a.id;
   if(children().length>=6)throw Error('Kein freier Platz');
   if(state.actors.some(t=>t.id===a.id)){a.id=id();a.name=a.name.slice(0,31)+' · Kopie';}
   a.parent=mother().id;a.pos=a.pending=null;
   const ids=new Map();
   for(const e of x.history||[]){const uid=id();ids.set(e.id,uid);queue.push({...e,id:uid,actor:a.id,original:e.id});}
   a.memo=a.memo.map(k=>ids.get(k)||k);a.anchors=a.anchors.map(k=>ids.get(k)||k);
   state.actors.push(a);selected=a.id;emit(a,'Zweig','Einzelimport',{original});
 }
 async function protect(){
   if(!alive())return true;
   try{await checkpoint('Vor VIM-Reset');return true;}catch(e){error(e);return confirm('Sicherung fehlgeschlagen. Trotzdem zurücksetzen?');}
 }
 function bind(){
   const open=async()=>{
     if(!ready){alert(status||'Lokaler Speicher noch nicht bereit.');return;}
     dialog.showModal();sync();await copies();
   };
   for(const b of ['tl-open','tl-watch']){$(b).onclick=()=>open().catch(error);}
   dialog.onkeydown=dialog.onkeyup=e=>e.stopPropagation();
   $('tl-close').onclick=()=>dialog.close();
   $('tl-entity').onchange=e=>{selected=e.target.value;paint();};
   $('tl-scope').onchange=paint;
   function run(f){
     return async e=>{
       const el=e.currentTarget;el.disabled=true;
       try{await f(e);await save(true);await copies();sync();}catch(err){sync();error(err);}
       finally{el.disabled=false;}
     };
   }
   for(const k of ['enabled','science','talk','notices'])$('tl-'+k).onchange=run(async e=>{
     if(!ready||!expandedWorld)throw Error(status||'Speicher nicht bereit');
     const on=e.target.checked;
     if(k==='enabled'){
       if(on&&!children().length){
         await checkpoint('Vor Aktivierung');birth('Tochter');
       }
       state.enabled=on;state.talk=on;state.science=false;
       if(!on)selected=mother().id;
       else for(const a of children()){a.pos=null;a.pending=null;a.next=a.age;}
     }else if(state.enabled)state[k]=on;
     updateOptions();
   });
   $('tl-copy').onclick=run(()=>checkpoint('Manuell'));
   $('tl-revert').onclick=run(async()=>restore(unpack(await read('copies',$('tl-copies').value))));
   $('tl-reset').onclick=run(async()=>{
     if(vim||!menu||!confirm('Neuen Lernzweig anlegen? Alle bisherigen Identitäten bleiben im Checkpoint. Die Spielwelt wird nicht zurückgesetzt.'))return;
     await checkpoint('Vor neuem Zweig');
     const serial=state.serial;state=defaults();state.serial=serial;selected='';delay=0;C.models.clear();C.models.set('base',TIDE_BASE);
   });
   $('tl-full').onclick=run(async()=>{
     await save(true);const b=structuredClone(bundle()),game=saveGameSnapshot();
     download(pack({bundle:b,game,journal:await all('journal')}),'TideLab');
   });
   $('tl-one').onclick=run(async()=>{
     await save(true);const a=structuredClone(current());
     download(pack({version:1,a,base:checksumBase,weights:a.model==='base'?null:C.models.get(a.model),
       history:(await all('journal')).filter(e=>e.actor===a.id)}),'Tide-Identitaet');
   });
   $('tl-log').onclick=run(async()=>{await save(true);download((await all('journal')).sort((a,b)=>a.utc.localeCompare(b.utc)),'Tide-Chronik');});
   $('tl-motif').onclick=listen;
   $('tl-art').onclick=()=>{
     const c=document.createElement('canvas');c.width=1024;c.height=768;const ctx=c.getContext('2d');
     for(const [x,y,k,w] of sheetRuns(current().art)){ctx.fillStyle=STATION_COLORS[k];ctx.fillRect(4*x,4*y,4*w,4);}
     const a=document.createElement('a');a.href=c.toDataURL();a.download='Tide-Atelier.png';a.click();
   };
   $('tl-file').onchange=run(async e=>{
     const file=e.target.files[0];e.target.value='';if(!file)return;
     const data=await readFile(file);
     if(data.format==='Tidenwort/1'){
       const mid=id(),test=tideCore(TIDE_BASE);test.register(mid,data);
       if(children().length>=6||!children().length||!state.enabled)throw Error('Zuerst Tochter-Modus aktivieren. Maximal sechs Begleiter.');
       if(!confirm('Als zusätzliche Identität laden? Nur eigene oder autorisierte Gewichte verwenden.'))return;
       await checkpoint('Vor Modellimport');C.register(mid,data);birth('Echo '+(children().length+1),mid);
     }else if(unpack(data).bundle)await restore(unpack(data));else await importOne(data);
   });
   setInterval(()=>{if(dialog.open)paint();},1400);
   addEventListener('pagehide',safeSave);
   document.addEventListener('visibilitychange',()=>{if(document.hidden)safeSave();});
   start().then(updateOptions).catch(error);
 }
 return {protect,step,result,bias,drawing,seen,draw,bind,safeSave};
})();

