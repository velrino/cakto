import { basePath } from "@/lib/basePath";
import * as T from "three";

// Coordinates use latitude, longitude in degrees. The texture is equirectangular.
const cities = [
  [-23.55, -46.63],
  [40.71, -74],
  [51.51, -0.13],
  [-34.6, -58.38],
  [19.43, -99.13],
  [37.77, -122.42],
  [38.72, -9.14],
  [6.52, 3.38],
  [-33.92, 18.42],
  [25.2, 55.27],
  [1.35, 103.82],
  [35.68, 139.69],
  [-33.87, 151.21],
  [22.32, 114.17],
  [19.08, 72.88],
  [48.85, 2.35],
  [43.65, -79.38],
  [4.71, -74.07],
  [59.33, 18.07],
  [-12.05, -77.04],
];
const routes = [
  [0, 1],
  [0, 6],
  [0, 7],
  [0, 3],
  [0, 4],
  [1, 2],
  [5, 1],
  [4, 16],
  [5, 11],
  [1, 17],
  [2, 9],
  [8, 14],
  [7, 15],
  [2, 18],
  [9, 10],
  [11, 12],
  [13, 14],
  [10, 12],
  [14, 13],
  [10, 11],
  [11, 16],
  [6, 8],
  [15, 14],
  [17, 3],
  [19, 5],
  [3, 8],
  [5, 12],
];

function glowMap() {
  const c = document.createElement("canvas");
  c.width = c.height = 96;
  const ctx = c.getContext("2d")!;
  const g = ctx.createRadialGradient(48, 48, 0, 48, 48, 48);
  for (const [r, color] of [
    [0, "#fff"],
    [0.09, "#fff"],
    [0.18, "#86ffc4cc"],
    [0.42, "#41fda545"],
    [1, "#37ff9e00"],
  ] as const)
    g.addColorStop(r, color);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 96, 96);
  return new T.CanvasTexture(c);
}

export function mount(
  host: HTMLElement,
  onHover: (id: number | null, x: number, y: number) => void,
) {
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("webgl2", { alpha: true, antialias: true });
  if (!context) return;
  const renderer = new T.WebGLRenderer({
    canvas,
    context,
    alpha: true,
    antialias: true,
  });
  const scene = new T.Scene();
  const extent = 1.38;
  const camera = new T.OrthographicCamera(
    -extent,
    extent,
    extent,
    -extent,
    0.1,
    12,
  );
  camera.position.z = 4;
  camera.updateMatrixWorld();
  const earth = new T.Group();
  earth.rotation.order = "ZXY";
  scene.add(earth);
  let dead = false,
    angle = -0.49,
    frame = 0,
    last = 0,
    visible = true,
    hovered = -1;
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const land = new T.TextureLoader().load(basePath + "/land.png", () => {
    if (!dead) {
      host.append(canvas);
      draw();
      sync();
    }
  });
  land.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const globe = new T.Mesh(
    new T.SphereGeometry(1, 128, 96),
    new T.ShaderMaterial({
      uniforms: { land: { value: land } },
      vertexShader: `
 varying vec2 coord;
 varying vec3 n;
 void main(){
   coord=uv;
   n=normalMatrix*normal;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`,
      fragmentShader: `
 varying vec2 coord;
 varying vec3 n;
 uniform sampler2D land;
 void main(){
   vec3 normal=normalize(n);
   float edge=1.-max(0.,normal.z);
   float light=clamp(dot(normal,normalize(vec3(-.36,.6,.75))),0.,1.);
   float mask=texture2D(land,coord).r;
   vec3 ocean=mix(vec3(.0,.083,.077),vec3(.008,.46,.275),light);
   vec3 continent=mix(vec3(.025,.41,.25),vec3(.53,1.,.73),light);
   vec2 grid=abs(fract(coord*vec2(24.,12.)+.5)-.5)/max(fwidth(coord*vec2(24.,12.)),vec2(.0001));
   float lines=1.-smoothstep(.0,.78,min(grid.x,grid.y));
   vec3 color=mix(ocean,continent,mask)+lines*vec3(.085,.14,.1);
   color+=vec3(.07,.52,.34)*pow(edge,2.)+vec3(.74,1.,.86)*pow(edge,8.);
   gl_FragColor=vec4(color,1.);
 }`,
    }),
  );
  earth.add(globe);
  const glow = glowMap();
  function dot(size: number) {
    const sprite = new T.Sprite(
      new T.SpriteMaterial({
        map: glow,
        blending: T.AdditiveBlending,
        transparent: true,
        depthWrite: false,
      }),
    );
    sprite.scale.setScalar(size);
    earth.add(sprite);
    return sprite;
  }
  const nodes = cities.map(([lat, lon]) => {
    const p = new T.Vector3().setFromSphericalCoords(
      1.008,
      T.MathUtils.degToRad(90 - lat),
      T.MathUtils.degToRad(90 + lon),
    );
    dot(0.135).position.copy(p);
    return p;
  });
  const connections = routes.map(([from, to], i) => {
    const a = nodes[from],
      b = nodes[to];
    const normal = new T.Vector3().crossVectors(a, b).normalize();
    const distance = a.angleTo(b);
    const points = Array.from({ length: 101 }, (_, j) => {
      const t = j / 100;
      return a
        .clone()
        .applyAxisAngle(normal, t * distance)
        .multiplyScalar(1 + Math.sin(Math.PI * t) * (0.055 + 0.087 * distance));
    });
    const line = new T.Line(
      new T.BufferGeometry().setFromPoints(points),
      new T.LineBasicMaterial({
        transparent: true,
        color: 0xb0ffd8,
        opacity: 0.72,
        depthWrite: false,
      }),
    );
    earth.add(line);
    const spark = dot(0.09);
    return { line, spark, points, phase: (i * 0.618) % 1 };
  });
  const lines = connections.map((c) => c.line);
  const orbits = Array.from({ length: 6 }, (_, i) => {
    const radius = 1.11 + i * 0.023;
    const geometry = new T.BufferGeometry().setFromPoints(
      Array.from({ length: 192 }, (_, k) => {
        const t = (k * Math.PI) / 96;
        return new T.Vector3(radius * Math.cos(t), radius * Math.sin(t), 0);
      }),
    );
    const ring = new T.LineLoop(
      geometry,
      new T.LineBasicMaterial({
        color: 0x8affbf,
        opacity: 0.46,
        transparent: true,
        depthWrite: false,
      }),
    );
    ring.rotation.set(0.65 + i * 0.16, 0.35, i * 0.59, "ZXY");
    scene.add(ring);
    const beacon = dot(0.115);
    ring.add(beacon);
    return { ring, radius, beacon };
  });
  function draw() {
    if (dead || !canvas.isConnected) return;
    earth.rotation.set(0.22, angle, -0.17, "ZXY");
    for (const c of connections) {
      const progress = ((c.phase + (angle + 12) * 1.8) % 1) * 100;
      const j = Math.floor(progress);
      c.spark.position.lerpVectors(c.points[j], c.points[j + 1], progress - j);
    }
    orbits.forEach(({ radius, beacon }, i) => {
      const theta = angle * (i % 2 ? 2.3 : -2.6) + i * 2.38;
      beacon.position.set(
        radius * Math.cos(theta),
        radius * Math.sin(theta),
        0,
      );
    });
    renderer.render(scene, camera);
  }
  function tick(now: number) {
    if (dead) return;
    if (now - last > 31) {
      angle += Math.min(65, now - last) * 0.000085;
      last = now;
      draw();
    }
    frame = requestAnimationFrame(tick);
  }
  const hero = host.closest("section")!;
  function sync() {
    cancelAnimationFrame(frame);
    if (dead || !canvas.isConnected) return;
    if (
      visible &&
      !document.hidden &&
      scrollY < hero.offsetHeight &&
      !motion.matches
    )
      frame = requestAnimationFrame(tick);
    else if (visible && motion.matches) draw();
  }
  const ray = new T.Raycaster();
  const targets = [...lines, ...orbits.map((o) => o.ring)];
  function select(index: number) {
    if (index === hovered) return;
    if (hovered >= 0)
      targets[hovered].material.opacity = hovered < lines.length ? 0.72 : 0.46;
    hovered = index;
    if (index >= 0) targets[index].material.opacity = 1;
    canvas.style.cursor = hovered >= 0 ? "crosshair" : "";
    draw();
  }
  function clear() {
    select(-1);
    onHover(null, 0, 0);
  }
  function hit(e: PointerEvent) {
    const r = canvas.getBoundingClientRect();
    const point = new T.Vector2(
      ((e.clientX - r.left) / r.width) * 2 - 1,
      1 - ((e.clientY - r.top) / r.height) * 2,
    );
    ray.params.Line.threshold =
      ((e.pointerType === "touch" ? 19 : 9) * 2 * extent) / r.width;
    ray.setFromCamera(point, camera);
    const surface = ray.intersectObject(globe)[0]?.distance ?? Infinity;
    const nearest = ray
      .intersectObjects(targets, false)
      .find((h) => h.distance <= surface + 0.012);
    if (!nearest) {
      clear();
      return;
    }
    const index = targets.findIndex((line) => line === nearest.object);
    select(index);
    onHover(index, e.clientX, e.clientY);
  }
  function leave(e: PointerEvent) {
    if (e.pointerType !== "touch") clear();
  }
  const resize = new ResizeObserver(() => {
    renderer.setPixelRatio(Math.min(2, devicePixelRatio));
    renderer.setSize(host.clientWidth, host.clientWidth);
    draw();
  });
  const view = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  resize.observe(host);
  view.observe(host);
  canvas.addEventListener("pointermove", hit);
  canvas.addEventListener("pointerdown", hit);
  canvas.addEventListener("pointerleave", leave);
  motion.addEventListener("change", sync);
  document.addEventListener("visibilitychange", sync);
  function dismiss(e: KeyboardEvent | PointerEvent) {
    if (hovered < 0) return;
    if (e instanceof KeyboardEvent ? e.key === "Escape" : e.target !== canvas)
      clear();
  }
  window.addEventListener("keydown", dismiss);
  window.addEventListener("pointerdown", dismiss);
  function scroll() {
    if (hovered >= 0) clear();
    sync();
  }
  window.addEventListener("scroll", scroll, { passive: true });
  return () => {
    dead = true;
    cancelAnimationFrame(frame);

    resize.disconnect();
    view.disconnect();
    window.removeEventListener("scroll", scroll);
    window.removeEventListener("keydown", dismiss);
    window.removeEventListener("pointerdown", dismiss);
    motion.removeEventListener("change", sync);
    document.removeEventListener("visibilitychange", sync);
    scene.traverse((obj) => {
      if (
        obj instanceof T.Mesh ||
        obj instanceof T.Sprite ||
        obj instanceof T.Line
      ) {
        obj.geometry.dispose();
        obj.material.dispose();
      }
    });
    land.dispose();
    glow.dispose();
    renderer.dispose();
    canvas.remove();
  };
}
