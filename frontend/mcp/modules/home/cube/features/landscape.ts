export const landscape = /* glsl */ `
uniform vec2 resolution;
uniform float time,progress;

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
vec3 backdrop(vec2 p){
 vec2 q=p-vec2(0.,.16);
 float radius=length(q*vec2(1.,1.12));
 vec3 c=vec3(.002,.012,.018)+vec3(.005,.24,.15)*exp(-radius*6.);
 c+=mint*dots(p+vec2(.0,time*.004),85.,.045)*.44;
 c+=green*exp(-abs(q.y+.237)*60.-abs(q.x)*8.)*.16;
 return c;
}
`;
