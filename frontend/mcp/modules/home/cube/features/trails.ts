// The data stream splits into three moving bundles as the camera flies overhead.
export const trails = /* glsl */ `
float meander(float y){
 return .1*sin(y*9.)+.039*sin(y*17.+.5)+.34*y;
}
vec3 river(vec2 p,float phase){
 float split=smoothstep(1.2,1.9,phase);
 float fly=smoothstep(.72,1.72,phase);
 vec2 q=p;
 q.y+=fly*.92;
 float center=meander(q.y)-meander(fly*.92);
 float stone=fbm(vec2((p.x-center)*6.,q.y*2.));
 float offset=abs(p.x-center);
 float valley=exp(-offset*5.)*(1.-split);
 vec3 c=night;
 float walls=fbm(vec2(offset*10.-stone*1.8,q.y*3.4));
 float ledges=smoothstep(.33,.7,fract(12.*walls+stone*3.));
 c+=vec3(.008,.26,.18)*valley*pow(stone,1.7)*(.23+ledges*1.3);
 c+=mint*.05*exp(-abs(offset-.11-stone*.09)*23.)*valley;
 for(int k=-1;k<=1;k++){
 float lane=float(k);
 float mainTrack=1.-abs(lane);
 float visibility=mix(mainTrack,1.,split);
 float x=mix(center,p.y*.09+.092*sin(5.*p.y+lane*1.6+fly*3.5)+lane*.37,split);
 float dist=p.x-x;
 c+=green*.33*visibility*exp(-abs(dist)*19.);
 c+=mint*.14*visibility*exp(-abs(dist)*48.);
 for(int j=0;j<10;j++){
 float f=float(j)/9.;
 float drift=.005*sin(8.*q.y+f*6.28+time*.25);
 float dx=dist-(f-.5)*(.022+.062*split)-drift;
 float pulse=pow(.5+.5*cos(q.y*14.-time*(1.4+f)+32.*f+lane),32.);
 float wire=exp(-abs(dx)*1050.);
 c+=mix(green,mint,f)*wire*(.36+pulse*1.3)*visibility;
 }
 c+=mint*visibility*dots(vec2(dist,q.y-time*.045),130.,.53)*exp(-abs(dist)*17.)*.96;
 }
 return c;
}
void main(){
 vec2 p=(screen-.5)*vec2(resolution.x/resolution.y,1.);
 float f=progress;
 vec3 c=vec3(0.);
 float threshold=smoothstep(.73,.97,f);
 float blocks=hash(floor(p*12.));
 float gate=smoothstep(.0,.24,threshold-length(p)*.62-blocks*.19);
 if(gate<1.)c=backdrop(p);
 if(gate>0.)c=mix(c,river(p,f),gate);
 c*=1.-smoothstep(.27,1.1,length(p))*.51;
 c+=(hash(gl_FragCoord.xy)-.5)*.018;
 gl_FragColor=vec4(c,1.);
}
`;
