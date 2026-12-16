import * as T from "three";
import { landscape } from "./landscape";
import { trails } from "./trails";
import { createPanels } from "./panels";

export function mount(
  host: HTMLElement,
  invalidate: () => void,
  show: (id: number | null, x?: number, y?: number) => void,
) {
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("webgl2", {
    alpha: false,
    antialias: true,
  });
  if (!context) return;
  const renderer = new T.WebGLRenderer({ canvas, context });
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(46, 1, 0.1, 50);
  camera.position.z = 8;
  let disposed = false;
  const panels = createPanels(() => {
    if (!disposed) invalidate();
  });
  scene.add(panels.group);
  host.append(canvas);
  const resolution = new T.Vector2();
  const uniforms = {
    time: { value: 0 },
    progress: { value: 0 },
    resolution: { value: resolution },
  };
  const material = new T.ShaderMaterial({
    uniforms,
    depthWrite: false,
    depthTest: false,
    vertexShader: `varying vec2 screen;void main(){screen=uv;gl_Position=vec4(position.xy,0.,1.);}`,
    fragmentShader: landscape + trails,
  });
  const screen = new T.Mesh(new T.PlaneGeometry(2, 2), material);
  screen.frustumCulled = false;
  screen.renderOrder = -1;
  scene.add(screen);
  const ray = new T.Raycaster(),
    pointer = new T.Vector2();
  let focus = -1;
  function clear() {
    show(null);
    if (focus < 0) return;
    focus = -1;
    canvas.style.cursor = "";
    invalidate();
  }
  function point(event: PointerEvent) {
    if (!panels.group.visible || uniforms.progress.value > 0.7) return clear();
    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left,
      y = event.clientY - rect.top;
    pointer.set((x / rect.width) * 2 - 1, 1 - (y / rect.height) * 2);
    ray.setFromCamera(pointer, camera);
    const hit = ray.intersectObject(panels.tiles, false)[0];
    if (hit?.instanceId === undefined) return clear();
    const changed = focus !== hit.instanceId;
    focus = hit.instanceId;
    canvas.style.cursor = "pointer";
    show(
      focus,
      x,
      y + rect.top - host.parentElement!.getBoundingClientRect().top,
    );
    if (changed) invalidate();
  }
  function leave(e: PointerEvent) {
    if (e.pointerType !== "touch") clear();
  }
  function outside(e: PointerEvent) {
    if (e.target !== canvas) clear();
  }
  function escape(e: KeyboardEvent) {
    if (e.key === "Escape") clear();
  }
  canvas.addEventListener("pointermove", point);
  canvas.addEventListener("pointerdown", point);
  canvas.addEventListener("pointerleave", leave);
  window.addEventListener("pointerdown", outside);
  window.addEventListener("keydown", escape);
  window.addEventListener("scroll", clear, { passive: true });
  const resize = new ResizeObserver(() => {
    const w = host.clientWidth,
      h = host.clientHeight;
    if (!w || !h) return;
    const density = Math.min(devicePixelRatio, 2, Math.sqrt(1900000 / (w * h)));
    renderer.setSize(Math.round(w * density), Math.round(h * density), false);
    resolution.set(canvas.width, canvas.height);
    camera.setViewOffset(w, h, 0, h * 0.16, w, h);
    invalidate();
  });
  resize.observe(host);
  return {
    draw(progress: number, time: number) {
      const turn = T.MathUtils.smoothstep(progress, 0.05, 0.92);
      const group = panels.group;
      group.rotation.set(
        -0.24 + 0.085 * Math.sin(time * 0.47) + turn * 0.83,
        -0.54 + 0.135 * Math.sin(time * 0.35) + turn * 1.96,
        -0.055 + turn * 0.45,
      );
      group.position.y = 0.045 * Math.sin(time * 0.9);
      group.scale.setScalar(
        Math.min(1, camera.aspect * 1.68) * (1 - 0.38 * turn),
      );
      panels.update(time, progress, focus);
      uniforms.progress.value = progress;
      uniforms.time.value = time;
      renderer.render(scene, camera);
    },
    dispose() {
      disposed = true;
      window.removeEventListener("pointerdown", outside);
      window.removeEventListener("keydown", escape);
      window.removeEventListener("scroll", clear);
      resize.disconnect();
      canvas.remove();
      panels.dispose();
      material.dispose();
      screen.geometry.dispose();
      renderer.dispose();
    },
  };
}
