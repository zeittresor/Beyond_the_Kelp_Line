// TideLab 1 · model, policy and memory (no browser dependencies)
function tideCore(base,random=Math.random){
 const clamp=(n,lo=0,hi=1)=>Math.min(hi,Math.max(lo,n)), pick=a=>a[Math.floor(random()*a.length)];
 const actions=['Kontakt','Beobachten','Erkunden','Archiv','Ruhe','Atelier','Station'];
 const phases=['Orientierung','Nachahmung','Begleitete Erkundung','Eigenständigkeit','Gegenseitiges Lernen'];
 const models=new Map(),features=new WeakMap();
 function register(id,m){
   const {format,source,intents,topics,vocab:v,width:h,W,U}=m;
   if(models.has(id)||format!=='Tidenwort/1'||typeof source!=='string'||source.length>256||!source||
    !Number.isInteger(h)||h<4||h>96||![intents,topics,v,W,U].every(Array.isArray)||
    intents.join('|')!==base.intents.join('|')||topics.join('|')!==base.topics.join('|')||
    v.length>512||v[0]!=='^'||v[1]!=='$'||v.some(x=>typeof x!=='string'||!x||x.length>32)||new Set(v).size!==v.length||
    W.length!==(intents.length+topics.length+4*v.length)*h||U.length!==v.length*h||
    ![W,U].every(arr=>arr.every(n=>Number.isFinite(n)&&Math.abs(n)<20)))throw Error('Modellformat oder Gewichte ungültig');
   models.set(id,m);
 }
 register('base',base);
 function hidden(m,intent,topic,prefix){
   const idx=[m.intents.indexOf(intent),m.intents.length+topic,...prefix.map((p,j)=>m.intents.length+m.topics.length+j*m.vocab.length+p)];
   return Array.from({length:m.width},(_,j)=>Math.tanh(idx.reduce((s,i)=>s+m.W[i*m.width+j],0)));
 }
 function speak(a,intent,topic){
   const m=models.get(a.model),p=[0,0,0,0],out=[];
   for(let t=0;t<16;t++){
     const h=hidden(m,intent,topic,p);
     let best=-Infinity,k=1;
     for(let i=1;i<m.vocab.length;i++){
       let s=a.lex[i];for(let j=0;j<h.length;j++)s+=m.U[j*m.vocab.length+i]*h[j];
       s-=.84*Math.log(-Math.log(clamp(random(),1e-8,.99999999)));
       if(s>best){best=s;k=i;}
     }
     if(k===1)break;
     out.push(m.vocab[k]);p.shift();p.push(k);
   }
   return out.join(' ').replace(/ ([.?!,])/g,'$1');
 }
 // Cross-entropy gradient on the personal output biases only; never edits a checkpoint.
 function teach(a,text){
   const m=models.get(a.model),p=[0,0,0,0];let changes=0;
   for(const w of text.split(' ').slice(0,14)){
     const k=m.vocab.indexOf(w);if(k<2)continue;
     const h=hidden(m,'vers',4,p);
     const z=m.vocab.map((_,i)=>h.reduce((s,v,j)=>s+v*m.U[j*m.vocab.length+i],a.lex[i]));
     const peak=Math.max(...z),probs=z.map(v=>Math.exp(v-peak)),sum=probs.reduce((x,y)=>x+y);
     a.lex=a.lex.map((b,i)=>clamp(.999*b+.045*(Number(i===k)-probs[i]/sum),-.85,.85));
     p.shift();p.push(k);changes++;
   }
   return changes;
 }
 function actor(id,name,model='base',parent=null){
   return {id,name,model,parent,age:0,turn:0,phase:0,energy:1,tension:0,confidence:0,
     stats:{},facts:[],interest:{},social:{},recent:[],anchors:[],lex:Array(models.get(model).vocab.length).fill(0),head:Array(models.get(model).width).fill(0),
     memo:[],notes:[],art:'',skill:[0,0,0,0],pending:null,plan:null,home:null,pos:null,lastContact:0,blocked:0};
 }
 function social(a,b){
   return a.social[b.id]??={trust:.5,help:0,requests:0,contacts:0,shared:0,estimate:0,effect:0};
 }
 function fact(a,x){
   if(!x||a.facts.includes(x))return false;
   a.facts.push(x);if(a.facts.length>320)a.facts.shift();return true;
 }
 function stat(a,k){return a.stats[k]??{n:0,q:0,err:0,bad:0,good:0,last:0};}
 function outcome(a,k,r,emit,context){
   const s=a.stats[k]??={...stat(a,k)},prior=s.q;
   r=clamp(r,-1,1);s.n++;s.last=a.age;s.err+=.22*(Math.abs(r-prior)-s.err);
   s.q+=Math.max(.14,1/s.n)*(r-s.q);if(r<-.1)s.bad++;if(r>.1)s.good++;
   a.interest[k]=clamp((a.interest[k]??0)*.94+.14*r,-1,1);
   a.tension=clamp(.89*a.tension-.14*r);a.confidence=clamp(.91*a.confidence+.09*(r+1)/2);
   a.recent=[...a.recent.slice(-6),k];
   emit(a,'Ergebnis',k,{r,prior,q:s.q,uncertainty:s.err+1/(s.n+1),context,via:'Erfahrung'});
   if(s.n>1&&Math.abs(r-prior)>1)emit(a,'Korrektur',k,{prior,r,now:s.q,via:'Erfahrung'});
 }
 function consolidate(a,emit){
   const order=Object.entries(a.stats).sort((x,y)=>y[1].q-x[1].q);
   if(!order.length)return;
   const best=order.find(([,s])=>s.n>1&&s.q>.12);
   const worst=order.findLast(([,s])=>s.bad>1&&s.q<0);
   const project=best?.[0]??null;
   a.plan=project;
   emit(a,'Bilanz',project??'offen',{avoid:worst?.[0]??null,revision:!!best&&best[1].err>.45,via:'Konsolidierung'});
 }
 function stage(a){
   const [seen,examined,solo,taught]=a.skill;
   return seen<2?0:examined<2?1:solo<3||a.confidence<.34?2:taught<2||a.tension>.62?3:4;
 }
 // Frozen language features; independent online delta-rule head per identity.
 function feature(a,k,wet){
   const model=models.get(a.model);
   if(!features.has(model))features.set(model,{});
   const key=k+wet;
   return features.get(model)[key]??=hidden(model,['bitte','frage','anders','teilen','antwort','vers','frage'][k],
     [3,10,6,7,8,4,0][k],[0,0,0,model.vocab.indexOf(wet?'Wasser':'Licht')<0?0:model.vocab.indexOf(wet?'Wasser':'Licht')]);
 }
 function predict(a,k,wet){
   const x=feature(a,k,wet);return Math.tanh(x.reduce((s,v,i)=>s+v*a.head[i],0));
 }
 function train(a,k,wet,reward){
   const x=feature(a,k,wet),v=predict(a,k,wet);
   const d=.32*(reward-v)*(1-v*v)/(1+x.reduce((s,y)=>s+y*y,0));
   a.head=a.head.map((w,i)=>clamp(w+x[i]*d,-2,2));
   return v;
 }
 function utility(a,key){
   const s=stat(a,key),n=a.recent.filter(x=>x===key).length;
   return s.q*.7+(a.interest[key]??0)*.35+.24/Math.sqrt(1+s.n)-n*.115+(key===a.plan?.14:0)+
     (s.bad&&a.age-s.last>120?.16:0);
 }
 function choose(a,ctx,emit){
   const {wet,risk,targets,desk,near,request}=ctx;
   const urgent=a.energy<.2||a.tension>.83;
   const choices=[0,1,4];
   if(a.phase>=1&&targets.length)choices.push(3);
   if(a.phase>=2)choices.push(2,5);
   if(a.phase>=2&&desk)choices.push(6);
   const values=choices.map(k=>{
     const prior=[near?-.24:.65,.44-.09*a.phase,.19+.08*a.phase,.55,-.75+1.6*(1-a.energy),.24,1][k];
     const cost=[0,.03,.19,.12,-.1,.07,.07][k];
     const learned=utility(a,actions[k]),head=predict(a,k,wet);
     const value=prior+.56*learned+.51*head-cost*(risk+1-a.energy+a.tension)+
        (request===k?.22:0)+random()*.34;
     return {k,prior,learned,head,value};
   }).sort((u,v)=>v.value-u.value);
   const k=risk>1?0:urgent?4:values[0].value<-.2?4:values[0].k;
   a.turn++;
   emit(a,'Wahl',actions[k],{via:risk>1||urgent?'Schutzregel':'Regel + Erfahrung + Netz + Zufall',risk,values});
   return k;
 }
 return {actor,teach,register,models,speak,stat,stage,utility,outcome,consolidate,social,fact,choose,predict,train,actions,phases,clamp,pick};
}
