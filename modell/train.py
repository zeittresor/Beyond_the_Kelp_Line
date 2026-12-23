# Tidenwort 1, MIT. All source phrases written for this game.
import numpy as np,json
rng=np.random.default_rng(4708)
topics=['Licht','Wasser','Stille','Nähe','Klang','Wärme','Ferne','Wandel','Ruhe','Hilfe','Leben','Farbe']
forms={
'frage':['Was verrät mir @ ?','Siehst du auch @ ?','Wo finde ich @ ?','Kann ich @ selbst erkunden ?','Was weißt du über @ ?','Was bedeutet @ für dich ?','Erinnerst du dich an @ ?'],
'bitte':['Bitte bleib bei mir .','Hilf mir bitte beim Suchen .','Zeig mir den Weg .','Ich brauche etwas @ .','Können wir gemeinsam suchen ?','Ich möchte kurz bei dir bleiben .'],
'teilen':['Ich habe @ entdeckt .','Ich merke mir @ .','Heute beobachte ich @ .','Ich möchte dir @ zeigen .','Ich erkenne @ wieder .','Lass uns @ gemeinsam erkunden .','Mein Bild erzählt von @ .'],
'anders':['Ich möchte lieber @ suchen .','Ich versuche es anders .','Ich bin noch nicht sicher .','Mich interessiert heute @ .','Ich brauche Zeit für mich .','Ich möchte es selbst versuchen .'],
'antwort':['Danke für deine Hilfe .','Ich werde darauf achten .','Das probiere ich aus .','Ich denke noch über @ nach .','Vielleicht hilft uns @ .','Ich folge dir ein Stück .'],
'vers':['Im Wasser tanzt ein heller Punkt .','Ein Atemzug trägt @ in die Ferne .','Zwischen zwei Wellen wohnt @ .','Hinter dem Blau wartet @ .','Eine leise Spur wird zum Lied .','Aus einem Ton wächst @ .','Wenn alles schweigt bleibt @ .','Wer sieht die Stille im Licht ?','Das Meer behält keine Spur für immer .','Eine kleine Welle suchte @ und fand sich selbst .']}
data=[(i,t,f.replace('@',t).split()) for i,ls in forms.items() for t in topics for f in ls]
v=['^','$']+sorted(set(w for i,t,ws in data for w in ws))
xs=[];ys=[]
for i,t,ws in data:
 p=[0]*4
 for w in ws+['$']:
  xs.append([list(forms).index(i),len(forms)+topics.index(t)]+[len(forms)+len(topics)+j*len(v)+x for j,x in enumerate(p)])
  y=v.index(w);ys.append(y);p=p[1:]+[y]
x=np.array(xs);y=np.array(ys);width=48
W=rng.normal(0,.1,(len(forms)+len(topics)+4*len(v),width));U=rng.normal(0,.1,(width,len(v)))
params=[W,U];m=[np.zeros_like(p) for p in params];q=[a.copy() for a in m]
for n in range(1600):
 idx=rng.integers(len(y),size=128);a=x[idx];b=y[idx]
 h=np.tanh(W[a].sum(1));z=h@U; d=np.exp(z-z.max(1,keepdims=True));d/=d.sum(1,keepdims=True)
 if n in [0,1599]:print(n,-np.log(d[range(128),b]).mean())
 d[range(128),b]-=1;d/=128
 G=np.zeros_like(W);np.add.at(G,a,((d@U.T)*(1-h*h))[:,None,:])
 for j,g in enumerate([G,h.T@d]):
  m[j]=.9*m[j]+.1*g;q[j]=.999*q[j]+.001*g*g;params[j]-=(.004 if n>1100 else .009)*m[j]/(np.sqrt(q[j])+1e-8)
model=dict(format='Tidenwort/1',source='BKL · eigener synthetischer Korpus · MIT',intents=list(forms),topics=topics,vocab=v,width=width,W=W.round(5).ravel().tolist(),U=U.round(5).ravel().tolist())
print(len(v),W.size+U.size,len(data),len(y))
open('Tidenwort.json','w').write(json.dumps(model,ensure_ascii=False,separators=(',',':')))
