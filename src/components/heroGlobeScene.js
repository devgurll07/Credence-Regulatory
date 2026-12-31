// The 3D globe of the home page hero and the footer. Loaded only in the browser, by HeroGlobe.js and FooterGlobe.js.
// Earth images: NASA Blue Marble / Black Marble (public domain), re-coloured for this site.
import {
  BufferAttribute, BufferGeometry, CustomBlending, BackSide, DoubleSide, Group, LinearFilter,
  LinearMipmapLinearFilter, Mesh, NoColorSpace, OneFactor, OneMinusSrcAlphaFactor, PerspectiveCamera, Points,
  QuadraticBezierCurve3, RepeatWrapping, Scene, ShaderMaterial, SphereGeometry, TextureLoader,
  TubeGeometry, Vector2, Vector3, WebGLRenderer,
} from "three";

const DEG = Math.PI / 180;
const FOV = 26;
const START_LON = 58; // the longitude that faces the visitor first: India, the Gulf and Europe
const SPIN = 0.045; // radians per second, about one turn in 140 seconds

// Business hubs used only as decoration (latitude, longitude). They are not office locations.
const HUBS = {
  delhi: [28.6, 77.2], mumbai: [19.1, 72.9], dubai: [25.2, 55.3], riyadh: [24.7, 46.7], london: [51.5, -0.1],
  frankfurt: [50.1, 8.7], newyork: [40.7, -74], toronto: [43.7, -79.4], sanfrancisco: [37.8, -122.4],
  saopaulo: [-23.5, -46.6], johannesburg: [-26.2, 28], nairobi: [-1.3, 36.8], singapore: [1.35, 103.8],
  hongkong: [22.3, 114.2], tokyo: [35.7, 139.7], sydney: [-33.9, 151.2],
};
const ROUTES = [
  ["delhi", "london"], ["delhi", "dubai"], ["delhi", "singapore"], ["delhi", "frankfurt"], ["delhi", "tokyo"],
  ["mumbai", "nairobi"], ["mumbai", "johannesburg"], ["mumbai", "riyadh"], ["dubai", "london"],
  ["dubai", "hongkong"], ["singapore", "sydney"], ["hongkong", "tokyo"], ["london", "newyork"],
  ["frankfurt", "saopaulo"], ["newyork", "sanfrancisco"], ["toronto", "london"], ["sanfrancisco", "tokyo"],
  ["newyork", "saopaulo"], ["johannesburg", "saopaulo"], ["sydney", "sanfrancisco"],
];

function onGlobe([lat, lon], radius = 1) {
  const phi = (90 - lat) * DEG;
  const theta = (lon + 180) * DEG;
  return new Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

// On a dark page (uInk 0) light is added to the background. On a light page (uInk 1) the same
// shapes are painted as solid colour, because light added to white cannot be seen.
const additive = {
  transparent: true, depthWrite: false, blending: CustomBlending, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor,
};

const earthVertex = /* glsl */ `
  varying vec3 vN; varying vec3 vP; varying vec2 vUv;
  void main() {
    vN = normal; vP = position; vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }`;

const earthFragment = /* glsl */ `
  uniform sampler2D uColor, uLights, uHeight;
  uniform vec3 uSun, uEye;
  uniform float uInk;
  varying vec3 vN; varying vec3 vP; varying vec2 vUv;
  const vec3 WARM = vec3(1.0, 0.72, 0.42); // city lights and dusk
  float noise(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
  void main() {
    vec3 n = normalize(vN);
    vec3 east = normalize(cross(vec3(0.0, 1.0, 0.0), n));
    vec3 north = cross(n, east);
    vec2 px = vec2(1.0 / 2048.0, 1.0 / 1024.0);
    float hx = texture2D(uHeight, vUv + vec2(px.x, 0.0)).r - texture2D(uHeight, vUv - vec2(px.x, 0.0)).r;
    float hy = texture2D(uHeight, vUv + vec2(0.0, px.y)).r - texture2D(uHeight, vUv - vec2(0.0, px.y)).r;
    vec3 bn = normalize(n - (east * hx + north * hy) * 3.2);

    vec3 base = texture2D(uColor, vUv).rgb;
    float sea = smoothstep(0.02, 0.07, base.b - base.r);
    base = pow(base, vec3(2.2));

    vec3 eye = normalize(uEye - vP);
    float day = dot(bn, uSun);
    float light = smoothstep(-0.12, 1.0, day);
    float facing = max(dot(n, eye), 0.0);

    // Land is softened and the sea leans to midnight blue, to match the navy page
    base = mix(mix(base, vec3(dot(base, vec3(0.3, 0.59, 0.11))) * vec3(1.06, 0.98, 0.88), 0.5), base * vec3(0.7, 0.72, 0.8), sea);
    vec3 col = base * (vec3(0.07, 0.085, 0.13) + 1.35 * light);
    // Warm band where day turns to night
    float dusk = smoothstep(-0.25, 0.05, day) * (1.0 - smoothstep(0.05, 0.42, day));
    col += base * WARM * dusk * 0.5 * (1.0 - sea);
    // Soft sun glint on the sea
    vec3 h = normalize(uSun + eye);
    col += vec3(0.75, 0.82, 1.0) * pow(max(dot(n, h), 0.0), 42.0) * sea * 0.03 * light;
    // City lights: strong at night, still faintly visible by day
    float city = smoothstep(0.03, 0.6, texture2D(uLights, vUv).r);
    col += WARM * city * mix(3.4, 0.25, smoothstep(-0.05, 0.4, day));
    // Air near the edge of the disc
    float rim = pow(1.0 - facing, 4.2);
    // Light page: brighter ocean and land, softer night side
    col += uInk * (base * 0.75 + vec3(0.012, 0.045, 0.17) * sea * (0.5 + light));
    col += vec3(0.09, 0.20, 0.52) * rim * (0.16 + 0.85 * smoothstep(-0.35, 0.7, dot(n, uSun)));

    col = 1.0 - exp(-col * 1.35);
    col = pow(col, vec3(1.0 / 2.2));
    col += (noise(gl_FragCoord.xy) - 0.5) / 255.0;
    gl_FragColor = vec4(col, 1.0);
  }`;

const airFragment = /* glsl */ `
  uniform vec3 uSun, uEye;
  uniform float uInk;
  varying vec3 vN; varying vec3 vP; varying vec2 vUv;
  float noise(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
  void main() {
    vec3 ray = normalize(vP - uEye);
    vec3 near = uEye - ray * dot(uEye, ray); // closest point of the view ray to the centre
    float d = length(near);
    float t = clamp((d - 1.0) / 0.17, 0.0, 1.0);
    float glow = pow(1.0 - t, 4.6);
    float sun = smoothstep(-0.55, 0.95, dot(near / d, uSun));
    vec3 col = mix(vec3(0.05, 0.12, 0.34), vec3(0.34, 0.50, 0.88), sun) * glow * (0.18 + 0.58 * sun);
    col += vec3(0.72, 0.58, 1.0) * pow(1.0 - t, 14.0) * pow(sun, 3.0) * 0.6;
    col += (noise(gl_FragCoord.xy) - 0.5) / 255.0 * step(0.002, glow);
    float haze = pow(1.0 - t, 2.6) * (0.35 + 0.35 * sun);
    vec4 ink = vec4(mix(vec3(0.42, 0.40, 0.98), vec3(0.30, 0.52, 1.0), sun) * haze, haze);
    gl_FragColor = mix(vec4(max(col, 0.0), 0.0), ink, uInk);
  }`;

const routeVertex = /* glsl */ `
  attribute float aSeed;
  varying vec2 vUv; varying float vSeed; varying float vFront;
  void main() {
    vUv = uv; vSeed = aSeed;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vec3 centre = (modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
    vFront = dot(normalize(mv.xyz - centre), normalize(-centre));
    gl_Position = projectionMatrix * mv;
  }`;

const routeFragment = /* glsl */ `
  uniform float uTime, uInk;
  varying vec2 vUv; varying float vSeed; varying float vFront;
  void main() {
    float x = vUv.x;
    float ends = smoothstep(0.0, 0.05, x) * smoothstep(1.0, 0.95, x);
    float head = fract(uTime * (0.085 + 0.05 * fract(vSeed * 7.3)) + vSeed) * 1.5 - 0.1;
    float behind = head - x;
    float trail = step(0.0, behind) * exp(-behind * 9.0);
    float spark = exp(-behind * behind * 5200.0);
    float a = (0.20 + trail * 0.72) * ends * smoothstep(-0.25, 0.3, vFront);
    // Each route takes one of the three logo colours
    vec3 tone = vSeed < 0.34 ? vec3(0.34, 0.56, 1.0) : vSeed < 0.72 ? vec3(0.66, 0.42, 1.0) : vec3(1.0, 0.50, 0.76);
    vec3 col = tone * a * 1.25 + mix(tone, vec3(1.0), 0.75) * spark * ends * 0.95;
    vec3 deep = vSeed < 0.34 ? vec3(0.16, 0.42, 1.0) : vSeed < 0.72 ? vec3(0.56, 0.24, 0.96) : vec3(0.98, 0.34, 0.62);
    float cover = clamp((0.62 + trail * 0.38 + spark) * ends * smoothstep(-0.25, 0.3, vFront), 0.0, 1.0);
    gl_FragColor = mix(vec4(col, 0.0), vec4(mix(deep, vec3(1.0), spark * 0.8) * cover, cover), uInk);
  }`;

const hubFragment = /* glsl */ `
  uniform float uTime, uInk;
  varying vec2 vUv; varying float vSeed; varying float vFront;
  void main() {
    float d = length(vUv - 0.5) * 2.0;
    float wave = fract(uTime * 0.28 + vSeed);
    float ring = smoothstep(0.07, 0.0, abs(d - wave * 0.95)) * (1.0 - wave) * 0.55;
    float dot_ = smoothstep(0.17, 0.11, d);
    float halo = exp(-d * d * 12.0) * 0.38;
    float a = smoothstep(0.0, 0.35, vFront);
    float cover = clamp(ring * 1.4 + halo * 0.9 + dot_, 0.0, 1.0) * a;
    vec4 glow = vec4((vec3(0.80, 0.55, 1.0) * (ring + halo) + vec3(1.0, 0.92, 1.0) * dot_) * a, 0.0);
    gl_FragColor = mix(glow, vec4(mix(vec3(0.98, 0.42, 0.72), vec3(1.0), dot_) * cover, cover), uInk);
  }`;

const dustVertex = /* glsl */ `
  attribute vec4 aLook; // size, brightness, seed, near
  uniform float uTime, uDpr, uInk;
  varying float vA; varying float vNear;
  void main() {
    vec3 p = position;
    p.y += sin(uTime * 0.12 + aLook.z * 40.0) * 0.05 * aLook.w;
    vA = aLook.y * (0.72 + 0.28 * sin(uTime * (0.3 + aLook.z) + aLook.z * 60.0));
    vA *= 1.0 - uInk; // the stars only show against the night
    vNear = aLook.w;
    gl_PointSize = aLook.x * uDpr;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }`;

const dustFragment = /* glsl */ `
  varying float vA; varying float vNear;
  void main() {
    float d = length(gl_PointCoord - 0.5) * 2.0;
    float s = exp(-d * d * 4.5) * smoothstep(1.0, 0.7, d) * vA;
    gl_FragColor = vec4(mix(vec3(0.72, 0.80, 1.0), vec3(0.86, 0.62, 1.0), vNear) * s, 0.0);
  }`;

// Joins several geometries into one, so all routes (or all markers) cost a single draw call.
function join(list) {
  const total = list.reduce((n, g) => n + g.attributes.position.count, 0);
  const pos = new Float32Array(total * 3);
  const uv = new Float32Array(total * 2);
  const seed = new Float32Array(total);
  const index = [];
  let at = 0;
  list.forEach((g, i) => {
    pos.set(g.attributes.position.array, at * 3);
    uv.set(g.attributes.uv.array, at * 2);
    seed.fill((i * 0.618034) % 1, at, at + g.attributes.position.count);
    for (const k of g.index.array) index.push(k + at);
    at += g.attributes.position.count;
    g.dispose();
  });
  const out = new BufferGeometry();
  out.setAttribute("position", new BufferAttribute(pos, 3));
  out.setAttribute("uv", new BufferAttribute(uv, 2));
  out.setAttribute("aSeed", new BufferAttribute(seed, 1));
  out.setIndex(index);
  return out;
}

function routeGeometry(small, width) {
  return join(
    ROUTES.map(([a, b]) => {
      const p = onGlobe(HUBS[a]);
      const q = onGlobe(HUBS[b]);
      const angle = p.angleTo(q);
      const lift = 1 + angle * 0.12;
      const mid = p.clone().add(q).normalize().multiplyScalar(lift / Math.max(Math.cos(angle / 2), 0.62));
      const curve = new QuadraticBezierCurve3(p.multiplyScalar(1.002), mid, q.multiplyScalar(1.002));
      return new TubeGeometry(curve, small ? 48 : 80, width * (small ? 0.0026 : 0.0019), 5, false);
    })
  );
}

function hubGeometry() {
  return join(
    Object.values(HUBS).map((place) => {
      const c = onGlobe(place, 1.004);
      const n = c.clone().normalize();
      const e = new Vector3(0, 1, 0).cross(n).normalize().multiplyScalar(0.042);
      const u = n.clone().cross(e);
      const corner = (x, y) => c.clone().addScaledVector(e, x).addScaledVector(u, y).toArray();
      const g = new BufferGeometry();
      g.setAttribute("position", new BufferAttribute(
        new Float32Array([...corner(-1, -1), ...corner(1, -1), ...corner(1, 1), ...corner(-1, 1)]), 3));
      g.setAttribute("uv", new BufferAttribute(new Float32Array([0, 0, 1, 0, 1, 1, 0, 1]), 2));
      g.setIndex([0, 1, 2, 0, 2, 3]);
      return g;
    })
  );
}

function dustGeometry(count) {
  // A small repeatable random generator, so the sky looks the same on every visit.
  let s = 7;
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const pos = new Float32Array(count * 3);
  const look = new Float32Array(count * 4);
  for (let i = 0; i < count; i++) {
    const near = i % 6 === 0;
    pos.set([(rnd() - 0.5) * (near ? 7 : 16), (rnd() - 0.5) * (near ? 4 : 9), near ? (rnd() - 0.5) * 3 : -3 - rnd() * 5], i * 3);
    look.set([near ? 2 + rnd() * 2.4 : 1.4 + rnd() * 1.8, near ? 0.2 + rnd() * 0.3 : 0.12 + rnd() ** 3 * 0.6, rnd(), near ? 1 : 0], i * 4);
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new BufferAttribute(pos, 3));
  g.setAttribute("aLook", new BufferAttribute(look, 4));
  return g;
}

const ease = (x) => x * x * (3 - 2 * x);
const mix = (a, b, t) => a + (b - a) * t;

/**
 * canvas: the canvas to draw on
 * getLayout: () => ({ w, h, x, y, r, pinned }) stage size and the resting centre and radius of the globe, in px
 * getProgress: () => 0..1, how far the visitor has scrolled through the hero
 * tilt: camera height in degrees of latitude; routeWidth: thickness of the route lines
 * sunDepth: below 0 the sun moves behind the globe, which shows the night side and its city lights
 * light: true on a light page background. In a pinned hero it then turns to night while scrolling
 * onReady: called once the first full frame is on screen
 */
export async function createGlobe({ canvas, small, getLayout, getProgress, onReady, onLost, tilt = 17, routeWidth = 1, sunDepth = 0.3, startLon = START_LON, light = false }) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
  const loader = new TextureLoader();
  const load = async (name, repeat = true) => {
    const t = await loader.loadAsync(`/images/hero-earth/${name}.webp`);
    t.colorSpace = NoColorSpace;
    if (repeat) t.wrapS = RepeatWrapping;
    t.minFilter = LinearMipmapLinearFilter;
    t.magFilter = LinearFilter;
    t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    return t;
  };
  const size = small || renderer.capabilities.maxTextureSize < 4096 ? "2k" : "4k";
  let textures;
  try {
    textures = await Promise.all([load(`color-${size}`), load(`lights-${size}`), load("height-2k")]);
  } catch (e) {
    renderer.dispose();
    throw e;
  }

  const scene = new Scene();
  const camera = new PerspectiveCamera(FOV, 1, 0.1, 40);
  const globe = new Group();
  scene.add(globe);

  const uTime = { value: 0 };
  const uDpr = { value: 1 };
  const uInk = { value: light ? 1 : 0 };
  const uSun = { value: new Vector3() };
  const uEye = { value: new Vector3() };
  const uSunWorld = { value: new Vector3() };
  const uEyeWorld = { value: new Vector3() };

  const add = (parent, geometry, options, order, Kind = Mesh) => {
    const m = new Kind(geometry, new ShaderMaterial(options));
    m.renderOrder = order;
    m.frustumCulled = false;
    parent.add(m);
    return m;
  };
  const sky = add(scene, dustGeometry(small ? 200 : 420),
    { ...additive, vertexShader: dustVertex, fragmentShader: dustFragment, uniforms: { uTime, uDpr, uInk } }, 0, Points);
  add(globe, new SphereGeometry(1, small ? 72 : 128, small ? 48 : 96), {
    vertexShader: earthVertex, fragmentShader: earthFragment,
    uniforms: { uColor: { value: textures[0] }, uLights: { value: textures[1] }, uHeight: { value: textures[2] }, uSun, uEye, uInk },
  }, 1);
  add(scene, new SphereGeometry(1.2, 64, 48), {
    ...additive, side: BackSide, vertexShader: earthVertex, fragmentShader: airFragment,
    uniforms: { uSun: uSunWorld, uEye: uEyeWorld, uInk },
  }, 2);
  add(globe, hubGeometry(), {
    ...additive, side: DoubleSide, vertexShader: routeVertex, fragmentShader: hubFragment, uniforms: { uTime, uInk },
  }, 3);
  add(globe, routeGeometry(small, routeWidth), {
    ...additive, vertexShader: routeVertex, fragmentShader: routeFragment, uniforms: { uTime, uInk },
  }, 4);

  let box = getLayout();
  let scroll = getProgress(); // smoothed copy of the scroll position
  const look = new Vector2(); // smoothed pointer
  const aim = new Vector2();
  let frame = 0;
  let last = 0;
  let running = false;
  let ready = false;
  let disposed = false;

  function resize() {
    box = getLayout();
    uDpr.value = Math.min(window.devicePixelRatio || 1, small ? 1.5 : 1.75);
    renderer.setPixelRatio(uDpr.value);
    renderer.setSize(box.w, box.h, false);
    camera.aspect = box.w / box.h;
    if (ready && !running) draw(0);
  }

  function draw(dt) {
    uTime.value += dt;
    const k = 1 - Math.exp(-dt * 5);
    scroll += (getProgress() - scroll) * k;
    look.lerp(aim, 1 - Math.exp(-dt * 2.5));

    // On desktop the globe reaches the centre at 60% of the scroll, then turns slowly behind the message.
    const p = ease(Math.min(Math.max(box.pinned ? scroll / 0.6 : scroll, 0), 1));
    // Pinned (desktop): the globe glides to the centre and grows. Otherwise it only grows a little.
    const x = box.pinned ? mix(box.x, box.w * 0.5, p) : box.x;
    const y = box.pinned ? mix(box.y, box.h * 0.6, p) : box.y;
    const r = box.pinned ? mix(box.r, box.h * 0.64, p) : box.r * mix(1, 1.18, p);

    // Camera distance that makes a sphere of radius 1 exactly r pixels wide on screen
    const tan = (r / (box.h / 2)) * Math.tan((FOV / 2) * DEG);
    const dist = 1 / Math.sin(Math.atan(tan));
    const lat = (mix(tilt, tilt + 13, p) + look.y * 3) * DEG; // camera height
    const lon = (mix(0, 14, p) + look.x * 5) * DEG; // camera swing
    camera.position.set(Math.sin(lon) * Math.cos(lat), Math.sin(lat), Math.cos(lon) * Math.cos(lat)).multiplyScalar(dist);
    camera.lookAt(0, 0, 0);
    camera.setViewOffset(box.w, box.h, box.w / 2 - x, box.h / 2 - y, box.w, box.h);
    camera.updateMatrixWorld();

    globe.rotation.y = -(startLon + 90) * DEG + uTime.value * SPIN + p * 1.15;
    globe.updateMatrixWorld();
    sky.rotation.y = uTime.value * 0.004 + p * 0.16;

    // 0 by day, 1 by night. The same range as .cr-hero-night in hero.css
    const night = light && box.pinned ? ease(Math.min(Math.max((scroll - 0.14) / 0.32, 0), 1)) : 0;
    if (light) uInk.value = 1 - night;

    // The sun stays up and to the left of the camera, so the night side is always on the right.
    uSunWorld.value.set(-0.72, 0.46, mix(mix(sunDepth, sunDepth - 0.18, p), 0.1, night)).normalize().transformDirection(camera.matrixWorld);
    uEyeWorld.value.copy(camera.position);
    const inverse = globe.matrixWorld.clone().invert();
    uSun.value.copy(uSunWorld.value).transformDirection(inverse);
    uEye.value.copy(camera.position).applyMatrix4(inverse);

    renderer.render(scene, camera);
  }

  function loop(now) {
    if (!running) return;
    frame = requestAnimationFrame(loop);
    draw(Math.min((now - last) / 1000, 0.05));
    last = now;
  }

  const lost = (e) => {
    e.preventDefault();
    api.stop();
    onLost?.();
  };
  canvas.addEventListener("webglcontextlost", lost);

  const api = {
    resize,
    point: (x, y) => aim.set(x, y),
    start() {
      if (running || disposed) return;
      running = true;
      last = performance.now();
      frame = requestAnimationFrame(loop);
    },
    stop() {
      running = false;
      cancelAnimationFrame(frame);
    },
    dispose() {
      disposed = true;
      api.stop();
      canvas.removeEventListener("webglcontextlost", lost);
      scene.traverse((o) => {
        o.geometry?.dispose();
        o.material?.dispose();
      });
      textures.forEach((t) => t.dispose());
      renderer.dispose();
    },
  };

  resize();
  draw(0);
  ready = true;
  onReady?.();
  return api;
}
