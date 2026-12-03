(function () {
const CREDENTIALS = window.CREDENTIALS || [];

const PIN_FALLBACK = [
  { id: 'embedded', label: 'PIN 01 · Embedded & ECE', freq: 3.0, summary: 'B.E. ECE (Anna University) — Microcontroller interfacing, signal analysis circuits, and PCB hardware.' },
  { id: 'iot', label: 'PIN 02 · IoT & Sensors', freq: 6.5, summary: 'Sensor-based control systems, Arduino telemetry, and EWB Engineering internship.' },
  { id: 'python', label: 'PIN 03 · Python Full-Stack', freq: 10.0, summary: 'Python Full-Stack Web Development (June 2026) and Novitech Full-Stack certification.' },
  { id: 'analytics', label: 'PIN 04 · Data & ML', freq: 14.0, summary: 'Datheon Python Data Engineering & Power BI internships, plus Machine Learning Using Python.' },
];

const SCHEMATICS = {
  sensor: {
    kicker: 'IOT · AUTOMATION',
    title: 'Sensor-Based Control System',
    desc: 'Closed-loop sensor acquisition and actuator control engineered for reliable threshold response in real-time environments.',
    specs: [
      'Analog/digital sensor polling with debounced threshold triggers',
      'Automated actuator switching with fail-safe state recovery',
      'Serial telemetry logging for calibration verification',
    ],
    tags: ['Embedded C', 'IoT Sensors', 'Closed-Loop Control'],
  },
  signal: {
    kicker: 'ANALOG & DIGITAL ECE',
    title: 'Signal Analysis Circuit',
    desc: 'Precision signal conditioning and waveform diagnostics designed for clean signal integrity.',
    specs: [
      'Noise filtering and amplification stage for low-amplitude inputs',
      'Oscilloscope waveform verification across frequency bands',
      'Component-level fault isolation and bench testing',
    ],
    tags: ['Analog ECE', 'Signal Integrity', 'Oscilloscope'],
  },
  arduino: {
    kicker: 'MICROCONTROLLER',
    title: 'Arduino Microcontroller App',
    desc: 'Firmware-driven peripheral control with real-time serial monitoring and fault handling.',
    specs: [
      'PWM & GPIO peripheral orchestration',
      'Real-time UART serial monitor diagnostics',
      'Modular firmware architecture for rapid sensor swaps',
    ],
    tags: ['Arduino', 'Microcontrollers', 'UART Telemetry'],
  },
};

const scopeReadout = document.getElementById('scope-readout');
const freqBadge = document.getElementById('freq-badge');
const liveRegion = document.getElementById('aria-live-region');
const pinButtons = document.querySelectorAll('.pin-btn');
const tiles = document.querySelectorAll('[data-pin]');

let pinSpecs = PIN_FALLBACK;

function activatePin(id) {
  const spec = pinSpecs.find((p) => p.id === id);
  if (!spec) return;
  pinButtons.forEach((btn) => {
    const active = btn.dataset.pin === id;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
  tiles.forEach((tile) => {
    tile.classList.toggle('highlighted', tile.dataset.pin === id);
  });
  if (scopeReadout) scopeReadout.textContent = `${spec.label} (${spec.freq.toFixed(1)} Hz sim) — ${spec.summary}`;
  if (freqBadge) freqBadge.textContent = `SIM SIGNAL · ${spec.freq.toFixed(1)} Hz`;
  if (liveRegion) liveRegion.textContent = `Selected ${spec.label}.`;
}

let sceneCtrl = null;
try {
  if (window.PIN_SPECS) pinSpecs = window.PIN_SPECS;
  if (typeof window.initHardwareScene === 'function') {
    sceneCtrl = window.initHardwareScene({
      canvas: document.getElementById('pcb-canvas'),
      onSelectPin: (id) => activatePin(id),
      onContextFailure: () => {
        document.getElementById('webgl-fallback')?.classList.add('visible');
      },
    });
  } else {
    document.getElementById('webgl-fallback')?.classList.add('visible');
  }
} catch {
  document.getElementById('webgl-fallback')?.classList.add('visible');
}

pinButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const id = btn.dataset.pin;
    activatePin(id);
    sceneCtrl?.focusPin(id);
  });
});

// Dock Nav Scroll Spy
const navLinks = document.querySelectorAll('.dock-nav a[data-sec]');
const sections = document.querySelectorAll('main section[id]');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navLinks.forEach((a) => a.classList.toggle('active', a.dataset.sec === entry.target.id));
  });
}, { threshold: 0.35 });
sections.forEach((s) => observer.observe(s));

// Schematic Modal
const modal = document.getElementById('schematic-modal');
const schClose = document.getElementById('sch-close');
const schKicker = document.getElementById('sch-kicker');
const schTitle = document.getElementById('sch-title');
const schDesc = document.getElementById('sch-desc');
const schSpecs = document.getElementById('sch-specs');
const schTags = document.getElementById('sch-tags');
let lastFocus = null;

function openSchematic(key) {
  const data = SCHEMATICS[key];
  if (!data || !modal) return;
  lastFocus = document.activeElement;
  schKicker.textContent = data.kicker;
  schTitle.textContent = data.title;
  schDesc.textContent = data.desc;
  schSpecs.innerHTML = data.specs.map((s) => `<li>${s}</li>`).join('');
  schTags.innerHTML = data.tags.map((t) => `<span>${t}</span>`).join('');
  modal.hidden = false;
  schClose?.focus();
}
function closeSchematic() {
  if (modal) modal.hidden = true;
  lastFocus?.focus?.();
}

document.querySelectorAll('.clickable-tile[data-build]').forEach((tile) => {
  tile.addEventListener('click', () => openSchematic(tile.dataset.build));
  tile.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openSchematic(tile.dataset.build);
    }
  });
});
schClose?.addEventListener('click', closeSchematic);
modal?.addEventListener('click', (e) => { if (e.target === modal) closeSchematic(); });
window.addEventListener('keydown', (e) => { if (e.key === 'Escape' && modal && !modal.hidden) closeSchematic(); });

// Credential Vault
const credGrid = document.getElementById('cred-grid');
const credCount = document.getElementById('cred-count');
const searchInput = document.getElementById('cred-search');
const chips = document.querySelectorAll('.chip[data-cat]');
let activeCat = 'all';
let query = '';

function renderCredentials() {
  if (!credGrid) return;
  const q = query.trim().toLowerCase();
  const list = CREDENTIALS.filter((c) => {
    const okCat = activeCat === 'all' || c.folder === activeCat;
    const okQ = !q || c.title.toLowerCase().includes(q) || c.category.toLowerCase().includes(q) || c.path.toLowerCase().includes(q);
    return okCat && okQ;
  });

  if (credCount) credCount.textContent = `// ${list.length} OF ${CREDENTIALS.length} VERIFIED FILES`;

  if (!list.length) {
    credGrid.innerHTML = '<p style="color:var(--ink-muted);">No matching credentials found.</p>';
    return;
  }

  credGrid.innerHTML = list
    .map(
      (c) => `
      <a class="cred-card" href="${encodeURI(c.path)}" target="_blank" rel="noopener">
        <small>${c.ext} · ${c.folder}</small>
        <strong>${c.title}</strong>
      </a>`
    )
    .join('');
}

chips.forEach((chip) => {
  chip.addEventListener('click', () => {
    activeCat = chip.dataset.cat;
    chips.forEach((c) => c.classList.toggle('active', c === chip));
    renderCredentials();
  });
});

searchInput?.addEventListener('input', (e) => {
  query = e.target.value;
  renderCredentials();
});

renderCredentials();
activatePin('embedded');

window.addEventListener('beforeunload', () => sceneCtrl?.dispose());
})();
