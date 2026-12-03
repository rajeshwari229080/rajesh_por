export type ProjectCategory =
  | 'All'
  | 'Embedded & IoT'
  | 'Electrical Circuits'
  | 'Automation'
  | 'Software & AI';

export interface EngineeringProject {
  id: string;
  code: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  problemStatement: string;
  objective: string;
  architectureSummary: string;
  architectureNodes: string[];
  hardwareComponents: string[];
  softwareTechnologies: string[];
  implementationProcess: string[];
  resultsAndTesting: string;
  diagramType: 'sensor-loop' | 'signal-chain' | 'mcu-bus' | 'data-pipeline';
  docLink: string;
  docLabel: string;
  relatedDomainIds: string[];
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Embedded & IoT',
  'Electrical Circuits',
  'Automation',
  'Software & AI',
];

export const ENGINEERING_PROJECTS: EngineeringProject[] = [
  {
    id: 'sensor-control-system',
    code: 'LAB-PRJ-01',
    title: 'Sensor-Based Control System',
    category: 'Automation',
    problemStatement:
      'Manual threshold monitoring in hardware environments introduces latency and inconsistent actuator switching when sensor readings fluctuate near trigger boundaries.',
    objective:
      'Design a deterministic closed-loop automation controller in Embedded C that acquires sensor signals, filters transient noise, and drives actuators with fail-safe state recovery.',
    architectureSummary:
      'Input sensor conditioning -> Analog/Digital acquisition -> Debounced threshold comparator in Embedded C -> Driver stage -> Actuator output with UART telemetry feedback.',
    architectureNodes: ['Sensor Input', 'Signal Polling & Debounce', 'Embedded C Logic', 'Actuator Driver', 'Serial Telemetry'],
    hardwareComponents: [
      'Microcontroller Unit (Arduino-compatible)',
      'Analog & Digital Environmental Sensors',
      'Actuator Switching Stage',
      'Prototyping Breadboard & Jumper Bus',
    ],
    softwareTechnologies: ['Embedded C', 'Arduino IDE', 'UART Serial Monitor'],
    implementationProcess: [
      'Structured deterministic polling loop with debounced threshold evaluation to prevent chatter.',
      'Implemented state-machine transitions for normal operation, trigger activation, and fail-safe recovery.',
      'Added real-time serial telemetry logging to verify sensor thresholds during bench calibration.',
    ],
    resultsAndTesting:
      'Verified during Technical Internship (Jul 2026 – Nov 2026) through benchtop sensor stimulation and serial log inspection for reliable threshold response.',
    diagramType: 'sensor-loop',
    docLink: './RW resume.pdf',
    docLabel: 'View Resume Record (PDF)',
    relatedDomainIds: ['embedded-iot', 'robotics-automation'],
  },
  {
    id: 'signal-analysis-circuit',
    code: 'LAB-PRJ-02',
    title: 'Signal Analysis & Conditioning Circuit',
    category: 'Electrical Circuits',
    problemStatement:
      'Low-amplitude analog signals are susceptible to noise and distortion, making accurate waveform inspection and downstream digital conversion unreliable.',
    objective:
      'Simulate, build, and troubleshoot a multi-stage analog/digital signal conditioning circuit in Proteus to preserve signal integrity across test bands.',
    architectureSummary:
      'Signal source -> Passive/active filtering stage -> Conditioning & amplification -> Oscilloscope & multimeter test nodes for waveform verification.',
    architectureNodes: ['Test Signal Source', 'Noise Filtering Stage', 'Amplification', 'Test Probe Nodes', 'Waveform Diagnostics'],
    hardwareComponents: [
      'Discrete Resistors & Capacitors',
      'Semiconductor Amplification IC',
      'PCB / Breadboard Test Rig',
      'Oscilloscope & Digital Multimeter Probes',
    ],
    softwareTechnologies: ['Proteus Simulation', 'Multisim', 'MATLAB (Signal Analysis)'],
    implementationProcess: [
      'Captured schematic topology and simulated frequency response in Proteus prior to hardware assembly.',
      'Probed intermediate nodes to isolate component-level faults and verify noise attenuation.',
      'Validated waveform stability across test bands during Electronics Internship.',
    ],
    resultsAndTesting:
      'Completed schematic validation in Proteus and hardware troubleshooting during Electronics Internship (Dec 2026 – May 2026).',
    diagramType: 'signal-chain',
    docLink: './RW resume.pdf',
    docLabel: 'View Electronics Record (PDF)',
    relatedDomainIds: ['electrical', 'computer'],
  },
  {
    id: 'arduino-microcontroller-app',
    code: 'LAB-PRJ-03',
    title: 'Arduino Microcontroller Application',
    category: 'Embedded & IoT',
    problemStatement:
      'Embedded prototypes often suffer from tightly coupled peripheral code, making sensor swaps, PWM tuning, and fault diagnostics slow and error-prone.',
    objective:
      'Engineer modular microcontroller firmware on Arduino with clean GPIO/PWM orchestration, real-time UART monitoring, and structured fault handling.',
    architectureSummary:
      'Modular firmware HAL -> GPIO & PWM peripheral drivers -> Fault handler -> UART serial diagnostics interface.',
    architectureNodes: ['Firmware Init', 'GPIO / PWM Drivers', 'Fault Guard', 'UART Diagnostics', 'Hardware Peripherals'],
    hardwareComponents: [
      'Arduino Microcontroller Board',
      'LED Status Indicators & Resistors',
      'Sensor & Actuator Peripherals',
      'USB-UART Interface',
    ],
    softwareTechnologies: ['Embedded C', 'Arduino IDE', 'Git'],
    implementationProcess: [
      'Separated peripheral pin definitions and driver routines into modular functions for rapid hardware iteration.',
      'Implemented real-time UART serial telemetry for live state inspection and fault reporting.',
      'Iterated firmware reliability routines during Embedded Systems Internship.',
    ],
    resultsAndTesting:
      'Delivered during Embedded Systems Internship (Nov 2025 – Mar 2026), achieving a 20% improvement in system reliability as documented in resume.',
    diagramType: 'mcu-bus',
    docLink: './Internship/EWB_Certificate_Rajeshwari_M_EWB-INT-2026-9223.pdf',
    docLabel: 'View EWB Certificate (PDF)',
    relatedDomainIds: ['embedded-iot', 'computer', 'robotics-automation'],
  },
  {
    id: 'python-fullstack-analytics',
    code: 'LAB-PRJ-04',
    title: 'Python Full-Stack & Data Analytics Workflows',
    category: 'Software & AI',
    problemStatement:
      'Raw engineering and operational datasets require automated ingestion, machine learning classification, and visual reporting to support fast technical decisions.',
    objective:
      'Combine Python Full-Stack web engineering with Python ML pipelines and Power BI analytics based on verified Datheon, Novitech, and HCL GUVI training.',
    architectureSummary:
      'Data ingestion (Python) -> Cleaning & ML modeling -> Full-Stack API/UI layer -> Power BI executive analytics.',
    architectureNodes: ['Python Ingestion', 'ML & Automation', 'Full-Stack Web Layer', 'Power BI Dashboard'],
    hardwareComponents: ['Workstation Runtime (Local / Cloud)'],
    softwareTechnologies: ['Python', 'Machine Learning', 'Power BI', 'Full-Stack Web', 'Git'],
    implementationProcess: [
      'Built Python automation scripts for structured data processing and ML experimentation.',
      'Completed Full-Stack web application training (June 2026 cohort & Novitech certification).',
      'Designed analytical reporting views aligned with Datheon Data Analytics & Power BI workflows.',
    ],
    resultsAndTesting:
      'Backed by verified certifications from HCL GUVI, Novitech (AI & Full-Stack), EWB AI & ML, and Datheon offer letters.',
    diagramType: 'data-pipeline',
    docLink: './Internship/Python full stack june 2026/RW intership for python full stack.pdf',
    docLabel: 'View Full-Stack Certificate (PDF)',
    relatedDomainIds: ['programming-software', 'emerging-tech'],
  },
];
