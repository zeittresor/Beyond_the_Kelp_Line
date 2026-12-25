  if(i.kind==76.) {
    // Surface coordinates follow the flexible wings, not world-space motion.
    let st=i.color.xy;
    let rWing=abs(st.x*2.-1.);
    let tint=mix(vec3f(.055,.38,.42),vec3f(.32,.23,.49),i.color.b);
    let wave=st.y+.19*sin(4.5*rWing)+.035*(baseGrain.g-.5);
    let rim=ss(.82,.99,rWing)+ss(.41,.5,abs(st.y-.5));
    let band=1.-ss(.025,.092,abs(wave-.55));
    let detailFade=1.-ss(.009,.065,max(length(artDx),length(artDy)));
    let dots=fract(vec2f(rWing*8.,wave*6.)+baseGrain.rg*.26)-.5;
    let pearl=(1.-ss(.07,.18,length(dots)))*ss(.13,.41,rWing)*detailFade;
    let dorsal=mix(vec3f(.019,.084,.144),tint,.21+.52*baseGrain.a+.21*band);
    let shell=mix(vec3f(.51,.68,.64),dorsal,i.color.a)*(.95+.13*fine.b);
    let face=select(n0,-n0,dot(n0,g.cam.xyz-i.p)<0.);
    let sheen=pow(1.-clamp(dot(face,normalize(g.cam.xyz-i.p)),0.,1.),3.);
    let glimmer=vec3f(.29,.83,.77)*(.20*rim+.68*pearl+.08*band)*i.color.a;
    c=(shell+glimmer)*(vec3f(.12)+amb(i.p,face,.83,z)*1.5+sunE(i.p.y,z)*(.32+.68*max(0.,dot(face,g.sun.xyz)))+
       diverLight(i.p,face,g)+flareLight(i.p,face,g)+vec3f(.24*exteriorAmbient()))+glimmer*.34+sheen*vec3f(.025,.067,.085);
  }
