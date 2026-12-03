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
    code: '01',
    title: 'Electrical & Analog Circuits',
    shortTitle: 'Electrical',
    accent: 'amber',
    explanation:
      'I design and test basic analog and digital circuits in Proteus and Multisim, then probe hardware on the bench to track down noise or faulty components.',
    verifiedSkills: [
      'Circuit analysis & network fundamentals',
      'Analog signal conditioning & filtering',
      'Digital logic & basic gate interfacing',
      'Proteus & Multisim schematic simulation',
      'Bench troubleshooting with multimeter & scope',
    ],
    tools: ['Proteus', 'Multisim', 'Oscilloscope', 'Multimeter'],
    relatedProjectIds: ['signal-analysis-circuit'],
  },
  {
    id: 'computer',
    code: '02',
    title: 'Computer & Digital Systems',
    shortTitle: 'Computer Eng',
    accent: 'cyan',
    explanation:
      'Working close to microcontroller pins, timers, and serial buses—writing clean C routines that talk reliably to peripherals.',
    verifiedSkills: [
      'Microcontroller architecture & pin mapping',
      'Digital logic design fundamentals',
      'GPIO, PWM, and UART serial communication',
      'Version control with Git',
    ],
    tools: ['Arduino IDE', 'Git', 'UART Serial Monitor'],
    relatedProjectIds: ['arduino-microcontroller-app', 'signal-analysis-circuit'],
  },
  {
    id: 'embedded-iot',
    code: '03',
    title: 'Embedded Systems & IoT',
    shortTitle: 'Embedded & IoT',
    accent: 'cyan',
    explanation:
      'Building Arduino-based applications in Embedded C—reading sensors, debouncing noisy inputs, and logging telemetry over serial.',
    verifiedSkills: [
      'Embedded C programming',
      'Arduino microcontroller applications',
      'IoT application development',
      'Sensor polling & threshold calibration',
      'Real-time serial monitoring',
    ],
    tools: ['Arduino', 'Embedded C', 'Arduino IDE', 'Proteus'],
    relatedProjectIds: ['arduino-microcontroller-app', 'sensor-control-system'],
  },
  {
    id: 'robotics-automation',
    code: '04',
    title: 'Automation & Control Logic',
    shortTitle: 'Automation',
    accent: 'amber',
    explanation:
      'Writing closed-loop control logic in Embedded C so sensor readings trigger actuators predictably without relay chatter.',
    verifiedSkills: [
      'Sensor-based automation logic (Embedded C)',
      'Closed-loop threshold control',
      'Fail-safe actuator switching',
      'PWM peripheral control',
    ],
    tools: ['Embedded C', 'Arduino', 'Actuator Drivers'],
    relatedProjectIds: ['sensor-control-system', 'arduino-microcontroller-app'],
  },
  {
    id: 'programming-software',
    code: '05',
    title: 'Programming & Web Stack',
    shortTitle: 'Programming',
    accent: 'emerald',
    explanation:
      'Alongside C and MATLAB for engineering coursework, I have trained in Python Full-Stack web development.',
    verifiedSkills: [
      'C & Embedded C',
      'Python programming & Full-Stack basics',
      'MATLAB simulations',
      'Git & debugging workflows',
    ],
    tools: ['C', 'Embedded C', 'Python', 'MATLAB', 'Git'],
    relatedProjectIds: ['python-fullstack-analytics'],
  },
  {
    id: 'emerging-tech',
    code: '06',
    title: 'Data, ML & Automation',
    shortTitle: 'Data & ML',
    accent: 'emerald',
    explanation:
      'Completed internships and coursework in Machine Learning with Python, Power BI reporting, and Python automation workflows.',
    verifiedSkills: [
      'Machine Learning using Python',
      'Data Analytics & Power BI dashboards',
      'Python data engineering & automation',
      'AI agent & workflow concepts',
    ],
    tools: ['Python', 'Power BI', 'ML Workflows'],
    relatedProjectIds: ['python-fullstack-analytics'],
  },
];
