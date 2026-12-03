export interface EngineeringDomain {
  id: string;
  code: string;
  title: string;
  shortTitle: string;
  accent: 'cyan' | 'emerald' | 'amber';
  explanation: string;
  verifiedSkills: string[];
  tools: string[];
  relatedProjectIds: string[];
}

export const ENGINEERING_DOMAINS: EngineeringDomain[] = [
  {
    id: 'electrical',
    code: 'MOD-01 // ECE-PWR',
    title: 'Electrical Engineering',
    shortTitle: 'Electrical',
    accent: 'cyan',
    explanation:
      'Foundational circuit analysis, analog/digital electronics, and signal conditioning verified through Proteus & Multisim schematic simulation and bench-level troubleshooting.',
    verifiedSkills: [
      'Circuit Analysis & Network Theory',
      'Analog Electronics & Signal Conditioning',
      'Digital Electronics & Logic Design',
      'Electronics & Communication Systems',
      'Circuit Simulation & Fault Troubleshooting',
    ],
    tools: ['Proteus', 'Multisim', 'Oscilloscope Diagnostics', 'Multimeter Testing'],
    relatedProjectIds: ['signal-analysis-circuit'],
  },
  {
    id: 'computer',
    code: 'MOD-02 // CMP-ARCH',
    title: 'Computer Engineering',
    shortTitle: 'Computer Eng',
    accent: 'emerald',
    explanation:
      'Microcontroller architecture, digital logic systems, and structured software-hardware interfacing for deterministic peripheral control.',
    verifiedSkills: [
      'Microcontroller Architecture & Peripherals',
      'Digital Logic & Interfacing',
      'GPIO, PWM & UART Serial Protocols',
      'Hardware-Software Co-Design',
    ],
    tools: ['Arduino IDE', 'Git', 'UART Serial Monitor'],
    relatedProjectIds: ['arduino-microcontroller-app', 'signal-analysis-circuit'],
  },
  {
    id: 'embedded-iot',
    code: 'MOD-03 // EMB-IOT',
    title: 'Embedded Systems & IoT',
    shortTitle: 'Embedded & IoT',
    accent: 'cyan',
    explanation:
      'Designing microcontroller-based applications with Embedded C and Arduino, integrating analog/digital sensors and real-time serial telemetry.',
    verifiedSkills: [
      'Embedded C Programming',
      'Arduino Microcontroller Development',
      'IoT Application Development',
      'Sensor Integration & Threshold Polling',
      'Real-Time Serial Telemetry',
    ],
    tools: ['Arduino', 'Embedded C', 'Arduino IDE', 'Proteus'],
    relatedProjectIds: ['arduino-microcontroller-app', 'sensor-control-system'],
  },
  {
    id: 'robotics-automation',
    code: 'MOD-04 // ROB-AUTO',
    title: 'Robotics & Automation',
    shortTitle: 'Robotics & Auto',
    accent: 'amber',
    explanation:
      'Closed-loop sensor-to-actuator control logic built with Embedded C for reliable automated switching and fail-safe state handling.',
    verifiedSkills: [
      'Automation Logic (Embedded C)',
      'Closed-Loop Sensor Control Systems',
      'Actuator Switching & Fail-Safe Recovery',
      'PWM Drive & Peripheral Orchestration',
    ],
    tools: ['Embedded C', 'Arduino', 'Sensor-Actuator Rigs'],
    relatedProjectIds: ['sensor-control-system', 'arduino-microcontroller-app'],
  },
  {
    id: 'programming-software',
    code: 'MOD-05 // SW-FULL',
    title: 'Programming & Software',
    shortTitle: 'Programming',
    accent: 'emerald',
    explanation:
      'Bridging low-level C and Embedded C firmware with MATLAB engineering computation and Python Full-Stack web development.',
    verifiedSkills: [
      'C & Embedded C',
      'Python Programming & Full-Stack Web',
      'MATLAB Engineering Simulation',
      'Git Version Control & Debugging',
    ],
    tools: ['C', 'Embedded C', 'Python', 'MATLAB', 'Git'],
    relatedProjectIds: ['python-fullstack-analytics'],
  },
  {
    id: 'emerging-tech',
    code: 'MOD-06 // AI-DATA',
    title: 'Emerging Technologies',
    shortTitle: 'Emerging Tech',
    accent: 'amber',
    explanation:
      'Applying Machine Learning using Python, Data Analytics & Power BI, and AI automation & agent workflows to turn engineering telemetry into decisions.',
    verifiedSkills: [
      'Machine Learning Using Python',
      'Data Analytics & Power BI Dashboards',
      'Python for Data Engineering & Automation',
      'Generative AI & Agent Workflow Training',
    ],
    tools: ['Python', 'Power BI', 'ML Pipelines', 'LangChain Concepts'],
    relatedProjectIds: ['python-fullstack-analytics'],
  },
];
