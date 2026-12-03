(function () {
const THREE = window.THREE;

const PIN_SPECS = [
  {
    id: 'embedded',
    label: 'PIN 01 · Embedded & ECE',
    freq: 3.0,
    amp: 0.34,
    pos: [-1.15, 0.24, 0.85],
    color: 0xe87a42,
    summary: 'B.E. ECE (Anna University) — Microcontroller interfacing, signal analysis circuits, and PCB hardware.',
  },
  {
    id: 'iot',
    label: 'PIN 02 · IoT & Sensors',
    freq: 6.5,
    amp: 0.42,
    pos: [-0.38, 0.24, 0.85],
    color: 0x22d3ee,
    summary: 'Sensor-based control systems, Arduino telemetry, and EWB Engineering internship.',
  },
  {
    id: 'python',
    label: 'PIN 03 · Python Full-Stack',
    freq: 10.0,
    amp: 0.28,
    pos: [0.38, 0.24, 0.85],
    color: 0xfacc15,
    summary: 'Python Full-Stack Web Development (June 2026) and Novitech Full-Stack certification.',
  },
  {
    id: 'analytics',
    label: 'PIN 04 · Data & ML',
    freq: 14.0,
    amp: 0.38,
    pos: [1.15, 0.24, 0.85],
    color: 0x34d399,
    summary: 'Datheon Python Data Engineering & Power BI internships, plus Machine Learning Using Python.',
  },
];

const SCOPE_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const SCOPE_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uFreq;
  uniform float uAmp;
  uniform vec3 uColor;
  varying vec2 vUv;

  void main() {
    vec2 uv = vUv;
    float gridX = step(0.96, fract(uv.x * 8.0));
    float gridY = step(0.95, fract(uv.y * 4.0));
    vec3 bg = vec3(0.02, 0.05, 0.11) + (gridX + gridY) * vec3(0.04, 0.12, 0.18);

    float wave = 0.5 + uAmp * sin(uv.x * uFreq * 3.14159 - uTime * 3.6);
    float dist = abs(uv.y - wave);
    float line = smoothstep(0.036, 0.004, dist);
    float glow = exp(-dist * 18.0) * 0.52;

    vec3 col = bg + uColor * (line + glow);
    gl_FragColor = vec4(col, 1.0);
  }
`;

function initHardwareScene({ canvas, onSelectPin, onContextFailure }) {
  if (!canvas || !THREE || !THREE.OrbitControls) {
    onContextFailure?.();
    return null;
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  } catch {
    onContextFailure?.();
    return null;
  }

  if (!renderer.getContext()) {
    onContextFailure?.();
    return null;
  }

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x030711);

  const camera = new THREE.PerspectiveCamera(40, canvas.clientWidth / Math.max(canvas.clientHeight, 1), 0.1, 100);
  camera.position.set(0, 2.3, 4.3);

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);

  const controls = new THREE.OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.enablePan = false;
  controls.minDistance = 2.8;
  controls.maxDistance = 6.5;

  // PCB Substrate
  const board = new THREE.Mesh(
    new THREE.BoxGeometry(3.4, 0.14, 2.2),
    new THREE.MeshStandardMaterial({ color: 0x0a2540, roughness: 0.4, metalness: 0.3 })
  );
  scene.add(board);

  // Microcontroller IC Package
  const ic = new THREE.Mesh(
    new THREE.BoxGeometry(0.95, 0.18, 0.95),
    new THREE.MeshStandardMaterial({ color: 0x161b26, roughness: 0.35, metalness: 0.7 })
  );
  ic.position.set(-0.65, 0.16, -0.15);
  scene.add(ic);

  // Copper Trace Lines & Animated Signal Pulses
  const traceMat = new THREE.LineBasicMaterial({ color: 0xe87a42, transparent: true, opacity: 0.55 });
  const pulseGeo = new THREE.SphereGeometry(0.045, 10, 10);
  const pulses = [];

  // Oscilloscope Screen
  const scopeUniforms = {
    uTime: { value: 0 },
    uFreq: { value: PIN_SPECS[0].freq },
    uAmp: { value: PIN_SPECS[0].amp },
    uColor: { value: new THREE.Color(PIN_SPECS[0].color) },
  };
  const scopeScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(1.45, 0.92),
    new THREE.ShaderMaterial({ vertexShader: SCOPE_VERT, fragmentShader: SCOPE_FRAG, uniforms: scopeUniforms })
  );
  scopeScreen.position.set(0.75, 0.62, -0.2);
  scopeScreen.rotation.x = -0.3;
  scene.add(scopeScreen);

  // Interactive Copper Pin Headers
  const pinGeo = new THREE.CylinderGeometry(0.11, 0.11, 0.32, 16);
  const pinMeshes = [];
  PIN_SPECS.forEach((pin) => {
    const mat = new THREE.MeshStandardMaterial({
      color: pin.color,
      metalness: 0.85,
      roughness: 0.2,
      emissive: pin.color,
      emissiveIntensity: 0.28,
    });
    const mesh = new THREE.Mesh(pinGeo, mat);
    mesh.position.set(...pin.pos);
    mesh.userData = { id: pin.id };
    scene.add(mesh);
    pinMeshes.push(mesh);

    const start = new THREE.Vector3(pin.pos[0], 0.1, pin.pos[2]);
    const end = new THREE.Vector3(-0.65, 0.1, -0.15);
    const traceGeo = new THREE.BufferGeometry().setFromPoints([start, end]);
    scene.add(new THREE.Line(traceGeo, traceMat));

    const pulse = new THREE.Mesh(pulseGeo, new THREE.MeshBasicMaterial({ color: pin.color }));
    scene.add(pulse);
    pulses.push({ mesh: pulse, start, end, phase: Math.random() });
  });

  scene.add(new THREE.AmbientLight(0xffffff, 0.9));
  const keyLight = new THREE.DirectionalLight(0x22d3ee, 1.5);
  keyLight.position.set(2, 5, 3);
  scene.add(keyLight);

  let activeFreq = PIN_SPECS[0].freq;
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let downPos = { x: 0, y: 0 };

  const onPointerDown = (e) => { downPos = { x: e.clientX, y: e.clientY }; };
  const onPointerUp = (e) => {
    if (Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y) > 5) return;
    const rect = canvas.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(pinMeshes, false);
    if (hits.length > 0) {
      const id = hits[0].object.userData.id;
      focusPin(id);
      onSelectPin?.(id);
    }
  };
  canvas.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('pointerup', onPointerUp);

  function focusPin(id) {
    const spec = PIN_SPECS.find((p) => p.id === id);
    if (!spec) return;
    activeFreq = spec.freq;
    scopeUniforms.uFreq.value = spec.freq;
    scopeUniforms.uAmp.value = spec.amp;
    scopeUniforms.uColor.value.setHex(spec.color);
    pinMeshes.forEach((m) => {
      const active = m.userData.id === id;
      m.scale.setScalar(active ? 1.3 : 1.0);
      m.material.emissiveIntensity = active ? 0.7 : 0.22;
    });
  }

  const onResize = () => {
    const w = canvas.clientWidth;
    const h = Math.max(canvas.clientHeight, 1);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  };
  window.addEventListener('resize', onResize);

  let rafId = 0;
  const clock = new THREE.Clock();
  const animate = () => {
    rafId = requestAnimationFrame(animate);
    if (document.hidden) return;
    const elapsed = clock.getElapsedTime();
    scopeUniforms.uTime.value = reducedMotion ? 0 : elapsed;

    if (!reducedMotion) {
      const speed = 0.25 + activeFreq * 0.04;
      pulses.forEach((p) => {
        const t = (elapsed * speed + p.phase) % 1;
        p.mesh.position.lerpVectors(p.start, p.end, t);
      });
    }

    controls.update();
    renderer.render(scene, camera);
  };
  animate();

  return {
    focusPin,
    dispose() {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointerup', onPointerUp);
      controls.dispose();
      renderer.dispose();
    },
  };
}

window.PIN_SPECS = PIN_SPECS;
window.initHardwareScene = initHardwareScene;
})();
