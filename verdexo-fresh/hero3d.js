// Hero 3D: the Verdexo mark as a glossy two-sided ribbon (azure face, ink back), with a soft light gliding along it
// and the logo's trail of dots at the left tip. Turns slowly, leans a little toward the pointer, tips back on scroll.
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

const host = document.querySelector("[data-infinity]");
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const TWIST = +(host?.dataset.twist ?? 1);           // full twists along the loop

function supported() {
  try { const c = document.createElement("canvas"); return !!(c.getContext("webgl2") || c.getContext("webgl")); } catch { return false; }
}

const canRun = !!host && supported();
if (host && !canRun) host.classList.add("no-3d");

// Build the scene once the page has painted, so the entrance animation stays smooth
const whenIdle = (fn) => (window.requestIdleCallback ? requestIdleCallback(fn, { timeout: 1200 }) : setTimeout(fn, 300));
if (canRun) (document.readyState === "complete" ? whenIdle(build) : addEventListener("load", () => whenIdle(build), { once: true }));

function build() {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  host.append(renderer.domElement);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.03).texture;

  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 100);

  class Lemniscate extends THREE.Curve {
    getPoint(t, out = new THREE.Vector3()) {
      const a = t * Math.PI * 2, s = Math.sin(a), c = Math.cos(a), d = 1 + s * s;
      return out.set((2.6 * c) / d, (2.6 * s * c) / d * 1.12, 0.5 * s);
    }
  }
  const curve = new Lemniscate();
  const SEG = 420, RAD = 48, W = +(host.dataset.w ?? 0.42), THICK = 0.075;
  const geo = new THREE.TubeGeometry(curve, SEG, 1, RAD, true);
  const frames = curve.computeFrenetFrames(SEG, true);

  // Reshape every ring into a flat band (a rounded rectangle in cross-section) that twists along the loop.
  const pos = geo.attributes.position, n = pos.count, ring = RAD + 1;
  const colors = new Float32Array(n * 3), along = new Float32Array(n);
  const c = new THREE.Vector3(), N = new THREE.Vector3(), B = new THREE.Vector3(), p = new THREE.Vector3(), col = new THREE.Color();
  const skyA = new THREE.Color("#4dbcf7"), skyB = new THREE.Color("#1f86e0"), skyC = new THREE.Color("#1550b0");
  const inkA = new THREE.Color("#1a2333"), inkB = new THREE.Color("#06090f");
  const off = +(host.dataset.off ?? 2.2);
  for (let i = 0; i < n; i++) {
    const r = Math.floor(i / ring), j = i % ring, t = r / SEG;
    curve.getPoint(t, c);
    N.copy(frames.normals[r % SEG]); B.copy(frames.binormals[r % SEG]);
    const th = (j / RAD) * Math.PI * 2;
    // superellipse cross-section: wide and thin with rounded edges
    const cu = Math.cos(th), sv = Math.sin(th);
    const u = Math.sign(cu) * Math.pow(Math.abs(cu), 0.35) * W, v = Math.sign(sv) * Math.pow(Math.abs(sv), 0.8) * THICK;
    const tw = t * Math.PI * 2 * TWIST + off, ct = Math.cos(tw), st = Math.sin(tw);
    const ru = u * ct - v * st, rv = u * st + v * ct;
    p.copy(c).addScaledVector(N, ru).addScaledVector(B, rv);
    pos.setXYZ(i, p.x, p.y, p.z);
    // face colour: the +v face is the azure side, the −v face is ink; edges blend between them
    const face = THREE.MathUtils.smoothstep(sv, -0.25, 0.25);
    const g = (c.x / 2.6 + 1) / 2;                    // 0 at the left tip, 1 at the right
    col.copy(skyA).lerp(skyB, Math.min(1, g * 1.6)).lerp(skyC, Math.max(0, g - 0.55) * 2);
    const ink = inkA.clone().lerp(inkB, g);
    col.lerp(ink, 1 - face);
    colors.set([col.r, col.g, col.b], i * 3);
    along[i] = t;
  }
  geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  geo.setAttribute("along", new THREE.BufferAttribute(along, 1));
  geo.computeVertexNormals();

  const uTime = { value: 0 };
  const mat = new THREE.MeshPhysicalMaterial({ vertexColors: true, metalness: 0.08, roughness: 0.2, clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 1.25 });
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.uTime = uTime;
    sh.vertexShader = sh.vertexShader
      .replace("#include <common>", "#include <common>\nattribute float along;\nvarying float vAlong;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvAlong = along;");
    sh.fragmentShader = sh.fragmentShader
      .replace("#include <common>", "#include <common>\nuniform float uTime;\nvarying float vAlong;")
      .replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>
        float s1 = fract(vAlong - uTime * 0.06) - 0.5;
        float s2 = fract(vAlong - uTime * 0.06 + 0.5) - 0.5;
        float glide = exp(-s1 * s1 * 900.0) + 0.6 * exp(-s2 * s2 * 1400.0);
        totalEmissiveRadiance += vec3(0.55, 0.85, 1.0) * glide * 0.55;`);
  };
  const ribbon = new THREE.Mesh(geo, mat);

  // The logo's trail of dots, breaking off the upper-left tip in tidy staggered rows
  const dots = new THREE.Group();
  const sphere = new THREE.SphereGeometry(1, 24, 24);
  const layout = [[0, 0, 1], [0, 1, 0.95], [1, 0.5, 0.85], [1, -0.5, 0.8], [1, 1.5, 0.7], [2, 0, 0.65], [2, 1, 0.6], [3, 0.5, 0.45], [3, 1.5, 0.38], [4, 1, 0.3]];
  layout.forEach(([cx, row, k], i) => {
    const m = new THREE.Mesh(sphere, new THREE.MeshPhysicalMaterial({ color: "#2a9cf0", metalness: 0.1, roughness: 0.25, clearcoat: 1, transparent: true }));
    m.scale.setScalar(0.085 * k);
    m.position.set(-2.62 - cx * 0.22, 0.42 + row * 0.2 - cx * 0.02, 0.05);
    m.userData = { k, i };
    dots.add(m);
  });

  const group = new THREE.Group();
  group.add(ribbon, dots);
  scene.add(group);

  const key = new THREE.DirectionalLight("#ffffff", 1.5); key.position.set(2, 4, 6); scene.add(key);
  const rim = new THREE.DirectionalLight("#8fd6ff", 1.4); rim.position.set(-4, 2, -5); scene.add(rim);
  scene.add(new THREE.AmbientLight("#dbeeff", 0.3));

  function resize() {
    const w = host.clientWidth, h = host.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    const fitW = 7.4 / (2 * Math.tan(THREE.MathUtils.degToRad(14)) * camera.aspect);   // keep the full width in view
    camera.position.set(0, 0, Math.max(10.5, fitW));
    camera.updateProjectionMatrix();
  }
  resize();
  new ResizeObserver(resize).observe(host);

  let px = 0, py = 0, tx = 0, ty = 0, scroll = 0, visible = true;
  addEventListener("pointermove", (e) => { tx = e.clientX / innerWidth - 0.5; ty = e.clientY / innerHeight - 0.5; }, { passive: true });
  addEventListener("scroll", () => { scroll = Math.min(1, scrollY / innerHeight); }, { passive: true });
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(host);

  const clock = new THREE.Clock();
  function frame() {
    const t = still ? 3 : clock.getElapsedTime();
    uTime.value = t;
    px += (tx - px) * 0.04; py += (ty - py) * 0.04;
    group.rotation.y = Math.sin(t * 0.3) * 0.26 + px * 0.3;
    group.rotation.x = -0.1 + py * 0.16 + scroll * 0.45;
    dots.children.forEach((d) => { d.material.opacity = (0.35 + d.userData.k * 0.65) * (0.75 + 0.25 * Math.sin(t * 1.4 - d.userData.i * 0.5)); });
    renderer.render(scene, camera);
  }
  frame();
  requestAnimationFrame(() => host.classList.add("is-3d"));
  if (!still) renderer.setAnimationLoop(() => { if (visible) frame(); });
}
