// Camera space is in viewport heights. The same ray/box intersection renders
// the solid and the reflection, with a ripple offset applied to the latter.
export const landscape = /* glsl */ `
uniform vec2 resolution;
uniform float time,progress;
uniform sampler2D mark;
uniform mat3 inverseRotation;
varying vec2 screen;
const vec3 mint=vec3(.41,1.,.68);
const vec3 green=vec3(.03,.89,.43);
const vec3 night=vec3(.004,.026,.035);
float hash(vec2 p){
 vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));
 q+=dot(q,q.yzx+33.33);
 return fract((q.x+q.y)*q.z);
}
float noise(vec2 p){
 vec2 i=floor(p),f=fract(p);
 f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
}
float fbm(vec2 p){
 float s=0.;
 for(int i=0;i<5;i++){
 s+=exp2(-float(i)-1.)*noise(p);
 p=mat2(1.68,1.21,-1.21,1.68)*p+32.;
 }
 return s;
}
float dots(vec2 p,float density,float chance){
 vec2 tile=p*density;
 vec2 cell=floor(tile);
 float seed=hash(cell);
 vec2 center=vec2(.15+.7*seed,.15+.7*hash(cell+4.));
 float d=length(fract(tile)-center);
 return step(1.-chance,hash(cell+31.))*exp(-d*d*100.)*(.55+.45*sin(seed*100.+time*1.8));
}
vec3 terrain(vec2 p,float zoom){
 float ground=abs(p.x);
 float y=p.y;
 float radius=length((p-vec2(0.,.08))*vec2(1.,1.35));
 vec3 sky=night;
 sky+=vec3(.005,.14,.115)*exp(-radius*3.);
 sky+=green*.44*exp(-radius*4.5);
 sky+=mint*.45*exp(-radius*9.);
 sky+=mint*(dots(p+time*.0007,95.,.034)*.42+dots(p,190.,.02)*.37);
 for(int i=0;i<4;i++){
 float n=float(i);
 vec2 uv=vec2(p.x*(4.-n*.24),n*49.8+1.);
 float slope=ground*(.52+.04*n)-.06*n-.03;
 float ridge=slope+(fbm(uv*2.)-.5)*(.14+n*.018)+.044*sin(p.x*12.+n*2.);
 float dist=ridge-y;
 float rim=exp(-max(0.,dist)*24.);
 float textureRock=fbm(vec2(p.x+y*sign(p.x)*.65,y)*vec2(52.,12.)+n*61.);
 float glow=exp(-abs(ground-.38)*5.-y*4.);
 vec3 rock=vec3(.002,.014,.024);
 rock+=vec3(.012,.23,.155)*glow*(1.-n*.23)*(.2+textureRock);
 rock+=green*glow*(rim*.24+pow(textureRock,4.)*.76)*(.93-.24*n);
 rock+=mint*exp(-abs(dist)*230.)*.115*glow;
 sky=mix(sky,rock,smoothstep(-.002,.0004,dist));
 }
 return sky;
}
vec4 cube(vec2 p,float zoom){
 float distanceToCube=mix(8.5,2.06,zoom);
 vec3 ro=inverseRotation*vec3(0.,0.,distanceToCube);
 vec3 rd=inverseRotation*normalize(vec3(p,-1.14));
 vec3 inv=1./rd;
 vec3 a=(-1.-ro)*inv,b=(1.-ro)*inv;
 vec3 lo=min(a,b),hi=max(a,b);
 float t=max(max(lo.x,lo.y),lo.z);
 if(min(min(hi.x,hi.y),hi.z)<t)return vec4(0.);
 vec3 hit=ro+t*rd;
 vec3 normal=step(vec3(t-.0001),lo);
 vec2 uv=normal.x>.5?vec2(-hit.z*sign(hit.x),hit.y):normal.y>.5?hit.xz:vec2(hit.x*sign(hit.z),hit.y);
 vec2 st=(uv+1.)*.5;
 float edge=1.-max(abs(uv.x),abs(uv.y));
 float block=hash(floor(st*8.));
 float panel=hash(floor(st*4.));
 vec2 seam=abs(fract(st*8.)-.5);
 float border=smoothstep(.49,.5,max(seam.x,seam.y));
 float wave=.5+.5*sin(uv.x*3.+uv.y*1.7+time*.92);
 float shine=exp(-abs(uv.x+uv.y*.41+1.3*sin(time*.75)) *3.);
 float energy=.09+.11*block+.09*panel+.19*wave+.23*shine+.08*uv.y;
 vec3 c=mix(vec3(.0,.18,.115),vec3(.025,.98,.52),energy);
 c*=.93-.17*normal.x+.32*normal.y;
 c+=mint*(.038*border+.24*exp(-edge*7.)+.48*exp(-edge*140.));
 float inset=1.-smoothstep(.67,.69,max(abs(uv.x),abs(uv.y)));
 float logo=texture2D(mark,uv*.73+.5).a*inset;
 c=mix(c,vec3(.95,1.,.975),logo*.98);
 return vec4(c,1.);
}
vec3 lake(vec2 p,float start){
 float z=smoothstep(.06,.94,start);
 float horizon=-.063-z*.085;
 float depth=max(0.,horizon-p.y);
 bool water=p.y<horizon;
 vec2 q=p;
 float ripple=0.;
 float spark=0.;
 if(water){
 vec2 w=vec2(p.x*19.,12./(.25+depth)) + vec2(0.,time*1.25);
 ripple=fbm(w+vec2(time*.21,0.))-.5;
 spark=noise(w*vec2(3.,4.));
 q.x+=(ripple*.48+(spark-.5)*.065)*(.12+depth*2.);
 q.y=horizon+depth*.89+ripple*(.06+.37*depth);
 }
 vec2 v=(q-vec2(0.,horizon))/(1.+z*.64);
 vec3 c=terrain(v,z);
 vec2 point=q-vec2(0.,.121+.012*sin(time*1.1)-.048*z);
 vec4 object=cube(point,z);
 float halo=exp(-length(point)*6./(1.+z*3.));
 c+=green*halo*.49;
 c=mix(c,object.rgb,object.a);
 if(water){
 float fresnel=exp(-depth*6.);
 c*=vec3(.25,.64,.61)*(.25+.75*fresnel)*(.82+ripple*.9);
 c+=vec3(.003,.027,.036);
 c+=mint*pow(spark,9.)*fresnel*(.08+.36*halo);
 c+=green*exp(-abs(p.y-horizon)*230.)*.16;
 }
 c+=mint*dots(p+vec2(time*.002,time*.003),146.,.105)*.78*exp(-abs(p.y-horizon)*10.);
 return c;
}
`;
