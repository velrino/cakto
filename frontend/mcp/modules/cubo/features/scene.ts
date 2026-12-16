import { basePath } from "@/lib/basePath";
import * as T from "three";
import { landscape } from "./landscape";
import { trails } from "./trails";

export function mount(host: HTMLElement, invalidate: () => void) {
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("webgl2", {
    alpha: false,
    antialias: false,
  });
  if (!context) return;
  const renderer = new T.WebGLRenderer({
    canvas,
    context,
    alpha: false,
    antialias: false,
  });
  const scene = new T.Scene();
  const camera = new T.OrthographicCamera(-1, 1, 1, -1, 0, 2);
  camera.position.z = 1;
  let disposed = false,
    ready = false;
  const mark = new T.TextureLoader().load(basePath + "/symbol.svg", () => {
    if (disposed) return;
    ready = true;
    host.append(canvas);
    invalidate();
  });
  const rotation = new T.Matrix3();
  const orientation = new T.Matrix4();
  const angles = new T.Euler();
  const resolution = new T.Vector2();
  const uniforms = {
    mark: { value: mark },
    time: { value: 0 },
    progress: { value: 0 },
    resolution: { value: resolution },
    inverseRotation: { value: rotation },
  };
  const material = new T.ShaderMaterial({
    uniforms,
    vertexShader: `varying vec2 screen;void main(){screen=uv;gl_Position=vec4(position.xy,0.,1.);}`,
    fragmentShader: landscape + trails,
  });
  const screen = new T.Mesh(new T.PlaneGeometry(2, 2), material);
  scene.add(screen);
  const resize = new ResizeObserver(() => {
    const w = host.clientWidth,
      h = host.clientHeight;
    const density = Math.min(
      devicePixelRatio,
      1.6,
      Math.sqrt(1650000 / (w * h)),
    );
    renderer.setSize(Math.round(w * density), Math.round(h * density), false);
    resolution.set(canvas.width, canvas.height);
    invalidate();
  });
  resize.observe(host);
  return {
    draw(progress: number, time: number) {
      if (!ready) return;
      const tilt = T.MathUtils.smoothstep(progress, 0.13, 0.83);
      angles.set(
        0.072 + 0.041 * Math.sin(time * 0.56) + tilt * 0.48,
        -0.55 + 0.19 * Math.sin(time * 0.44) + tilt * 1.33,
        tilt * 0.36,
        "XYZ",
      );
      rotation
        .setFromMatrix4(orientation.makeRotationFromEuler(angles))
        .transpose();
      uniforms.progress.value = progress;
      uniforms.time.value = time;
      renderer.render(scene, camera);
    },
    dispose() {
      disposed = true;
      resize.disconnect();
      canvas.remove();
      mark.dispose();
      material.dispose();
      screen.geometry.dispose();
      renderer.dispose();
    },
  };
}
