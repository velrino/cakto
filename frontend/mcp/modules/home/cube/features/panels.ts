import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { basePath } from "@/lib/basePath";

const vertexShader = /*glsl*/ `
varying vec3 local, normalView, eye;
varying float seed, selected, badge;
uniform float focus;
void main(){
  local=position;
  float id=float(gl_InstanceID);
  seed=fract(id*.61803399);
  badge=1.-step(.5,id);
  selected=1.-step(.5,abs(id-focus));
  vec4 p=modelViewMatrix*instanceMatrix*vec4(position,1.);
  eye=-p.xyz;
  normalView=normalMatrix*mat3(instanceMatrix)*normal;
  gl_Position=projectionMatrix*p;
}`;

const fragmentShader = /*glsl*/ `
varying vec3 local, normalView, eye;
varying float seed, selected, badge;
uniform float clock;
uniform sampler2D logo;
float hash(vec2 p) {
 vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));
 q+=dot(q,q.yzx+33.33);
 return fract((q.x+q.y)*q.z);
}
void main(){
 vec3 n=normalize(normalView), v=normalize(eye);
 vec3 r=reflect(-v,n);
 vec2 p=local.xy;
 float border=.5-max(abs(p.x),abs(p.y));
 float grain=hash(floor((p+seed)*vec2(96.,9.)));
 float brushed=hash(floor((p+seed)*vec2(184.,2.)));
 float pulse=.5+.5*sin(clock*1.7+seed*39.);
 float strip=exp(-abs(r.x-r.y*.23+.97)*5.5);
 float value=.045+.095*seed+.14*max(n.y,0.)+.51*strip*clamp(.54+eye.x*.42+eye.y*.11,.08,1.);
 value*=.76+.25*grain+.21*brushed;
 vec3 metal=mix(vec3(.59,.78,.93),vec3(.96,.99,1.),strip);
 vec3 c=metal*value;
 vec3 mint=vec3(.17,1.,.54);
 float side=1.-smoothstep(.41,.48,local.z);
 c*=1.-.74*side;
 c+=vec3(.09,.31,.25)*pow(1.-max(0.,dot(v,n)),3.);
 // Recessed conductors, narrow bevels and etched tracks.
 float energy=.13+.83*smoothstep(.36,.88,seed)+selected;
 c+=mint*side*exp(-abs(local.z-.17)*16.)*energy*(.52+pulse*.58);
 c+=mint*side*.13*energy;
 c+=vec3(.17,.19,.22)*(1.-smoothstep(.003,.024,border))*(1.-side);
 vec2 uv=p*sign(seed-.5);
 float trace=abs(uv.x+.31+clamp(uv.y+.14,0.,.14));
 float etched=1.-smoothstep(.003,.018,trace);
 c*=1.-.45*etched*step(.13,seed);
 float led=step(.68,seed)*step(abs(uv.y-.28),.047)*step(abs(uv.x-.27),.11);
 c+=mint*(.52+.48*pulse)*led;
 c+=mint*exp(-abs(border-.055)*55.)*(step(.81,seed)*.48+selected);
 c+=mint*selected*.21;
 if(badge>.5){
   float edge=exp(-abs(border-.045)*190.);
   float symbol=texture2D(logo,p*1.26+.5,-.85).a;
   c=vec3(.024,.064,.069)+value*.09+mint*(edge*.48+.12*exp(-length(p)*3.));
   c+=mint*.48*step(.39,min(abs(p.x),abs(p.y)))*step(.45,max(abs(p.x),abs(p.y)));
   c=mix(c,vec3(.67,1.,.78),symbol*step(.46,local.z));
   c+=mint*.25*selected;
 }
 gl_FragColor=vec4(c,1.);
}`;

export function createPanels(invalidate: () => void) {
  const logo = new T.TextureLoader().load(basePath + "/symbol.svg", invalidate);
  logo.anisotropy = 4;
  const material = new T.ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms: {
      clock: { value: 0 },
      focus: { value: -1 },
      logo: { value: logo },
    },
  });
  const geometry = new RoundedBoxGeometry(1, 1, 1, 1, 0.026);
  const step = 2 / 11;
  const panels: {
    position: T.Vector3;
    normal: T.Vector3;
    rotation: T.Quaternion;
    scale: T.Vector3;
    seed: number;
  }[] = [];
  const axis = new T.Vector3(0, 0, 1);
  const faces = [
    axis,
    new T.Vector3(1, 0, 0),
    new T.Vector3(-1, 0, 0),
    new T.Vector3(0, 1, 0),
    new T.Vector3(0, -1, 0),
    new T.Vector3(0, 0, -1),
  ];
  for (const [face, normal] of faces.entries()) {
    const rotation = new T.Quaternion().setFromUnitVectors(axis, normal);
    const taken = new Set<number>();
    function add(x: number, y: number, w: number, h: number) {
      const position = new T.Vector3(
        (x + (w - 1) / 2 - 5) * step,
        (y + (h - 1) / 2 - 5) * step,
        0.94,
      ).applyQuaternion(rotation);
      const scale = new T.Vector3(w * step - 0.014, h * step - 0.014, 0.165);
      const seed = (panels.length * 0.61803399) % 1;
      panels.push({ position, rotation, normal, scale, seed });
      for (let i = 0; i < w; i++)
        for (let j = 0; j < h; j++) taken.add(x + i + 11 * (y + j));
    }
    if (face === 0) add(3, 3, 5, 5);
    for (let y = 0; y < 11; y++)
      for (let x = 0; x < 11; x++) {
        const index = y * 11 + x;
        if (taken.has(index)) continue;
        const pattern = (x * 17 + y * 31 + face * 13 + index * index) % 23;
        const w = pattern < 6 && x < 10 && !taken.has(index + 1) ? 2 : 1;
        const h = pattern > 17 && y < 10 && !taken.has(index + 11) ? 2 : 1;
        add(x, y, w, h);
      }
  }
  const tiles = new T.InstancedMesh(geometry, material, panels.length);
  tiles.instanceMatrix.setUsage(T.DynamicDrawUsage);
  tiles.frustumCulled = false;
  tiles.boundingSphere = new T.Sphere(new T.Vector3(), 4);
  const core = new T.Mesh(
    new T.BoxGeometry(1.88, 1.88, 1.88),
    new T.MeshBasicMaterial({ color: 0x021c13 }),
  );
  const group = new T.Group();
  group.add(core, tiles);
  const matrix = new T.Matrix4(),
    pos = new T.Vector3(),
    size = new T.Vector3();
  const lift = new Float32Array(panels.length);
  function update(time: number, progress: number, focus: number) {
    material.uniforms.clock.value = time;
    material.uniforms.focus.value = focus;
    const burst = T.MathUtils.smoothstep(progress, 0.19, 0.82);
    const exit = T.MathUtils.smoothstep(progress, 0.64, 0.98);
    group.visible = exit < 1;
    if (!group.visible) return;
    core.scale.setScalar(1 - exit);
    panels.forEach(({ position, normal, rotation, scale, seed }, i) => {
      const wave = Math.pow(
        Math.max(
          0,
          Math.sin(time * 1.22 + position.x * 3 + position.y * 2 + seed * 2),
        ),
        6,
      );
      const travel =
        i === 0 ? 0.063 : 0.009 + seed * 0.045 + wave * (0.025 + seed * 0.092);
      lift[i] = T.MathUtils.lerp(
        lift[i],
        i === focus ? 0.115 : 0,
        time === 0 ? 1 : 0.22,
      );
      const spread = burst * (0.25 + seed * 0.78);
      pos
        .copy(position)
        .multiplyScalar(1 + burst * 0.36)
        .addScaledVector(normal, travel + lift[i] + spread);
      size
        .copy(scale)
        .multiplyScalar(Math.max(0.001, 1 - exit * (1 + seed * 0.4)));
      tiles.setMatrixAt(i, matrix.compose(pos, rotation, size));
    });
    tiles.instanceMatrix.needsUpdate = true;
  }
  return {
    group,
    tiles,
    update,
    dispose() {
      tiles.dispose();
      geometry.dispose();
      material.dispose();
      logo.dispose();
      core.geometry.dispose();
      core.material.dispose();
    },
  };
}
