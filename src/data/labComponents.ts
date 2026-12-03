export interface LabComponentSpec {
  id: string;
  name: string;
  category: string;
  position: [number, number, number];
  connectedTo: string[];
  summary: string;
  electricalRole: string;
  usedIn: string[];
}

export const LAB_COMPONENTS: LabComponentSpec[] = [
  {
    id: 'pcb',
    name: 'Multi-Layer PCB Carrier',
    category: 'Substrate & Routing',
    position: [0, -0.05, 0],
    connectedTo: ['mcu', 'ic', 'resistor', 'capacitor', 'led'],
    summary: 'FR-4 copper-clad printed circuit board routing power rails (VCC/GND) and signal traces between subsystems.',
    electricalRole: 'Provides mechanical support and low-impedance copper trace interconnects.',
    usedIn: ['Signal Analysis Circuit', 'Arduino Microcontroller App'],
  },
  {
    id: 'mcu',
    name: 'Microcontroller Unit (MCU)',
    category: 'Embedded Compute',
    position: [-1.1, 0.25, 0.3],
    connectedTo: ['pcb', 'sensor', 'led', 'motor', 'oscilloscope'],
    summary: 'Programmable embedded controller executing Embedded C firmware for GPIO, ADC polling, PWM, and UART telemetry.',
    electricalRole: 'Reads digital/analog inputs and drives control outputs via deterministic firmware.',
    usedIn: ['Arduino Microcontroller App', 'Sensor-Based Control System'],
  },
  {
    id: 'ic',
    name: 'Semiconductor Signal IC',
    category: 'Integrated Circuit',
    position: [0.35, 0.22, -0.55],
    connectedTo: ['pcb', 'resistor', 'capacitor', 'oscilloscope'],
    summary: 'Dual-inline / QFP semiconductor package representing analog conditioning and logic interfacing stages.',
    electricalRole: 'Amplifies, filters, or buffers low-level signals before measurement or digitization.',
    usedIn: ['Signal Analysis Circuit'],
  },
  {
    id: 'resistor',
    name: 'Precision Resistor Bank',
    category: 'Passive Component',
    position: [-0.25, 0.14, 0.75],
    connectedTo: ['pcb', 'led', 'ic'],
    summary: 'Axial carbon/metal-film resistor limiting current flow and setting voltage divider ratios.',
    electricalRole: 'Controls bias currents, limits LED forward current, and forms RC filter networks.',
    usedIn: ['Signal Analysis Circuit', 'Arduino Microcontroller App'],
  },
  {
    id: 'capacitor',
    name: 'Electrolytic & Decoupling Capacitor',
    category: 'Passive Component',
    position: [0.95, 0.28, 0.55],
    connectedTo: ['pcb', 'ic', 'mcu'],
    summary: 'Energy storage and decoupling capacitor stabilizing supply rails and shaping frequency response.',
    electricalRole: 'Filters high-frequency supply ripple and pairs with resistors for RC time constants.',
    usedIn: ['Signal Analysis Circuit'],
  },
  {
    id: 'led',
    name: 'Status Signal LED',
    category: 'Optoelectronics',
    position: [-0.95, 0.22, -0.75],
    connectedTo: ['pcb', 'mcu', 'resistor'],
    summary: 'Light-emitting diode providing immediate visual telemetry for GPIO state, power, or fault conditions.',
    electricalRole: 'Converts regulated forward current into optical state indication.',
    usedIn: ['Arduino Microcontroller App', 'Sensor-Based Control System'],
  },
  {
    id: 'sensor',
    name: 'Environmental Sensor Module',
    category: 'Transducer',
    position: [-2.15, 0.22, 0.85],
    connectedTo: ['mcu', 'breadboard'],
    summary: 'Physical-to-electrical transducer feeding analog or digital measurements to the microcontroller.',
    electricalRole: 'Translates physical phenomena into conditioned voltage or serial data.',
    usedIn: ['Sensor-Based Control System'],
  },
  {
    id: 'breadboard',
    name: 'Solderless Prototyping Breadboard',
    category: 'Prototyping Rig',
    position: [-2.3, 0.08, -0.45],
    connectedTo: ['sensor', 'motor', 'multimeter'],
    summary: 'Rapid-prototyping matrix with power rails and tie-point strips for iterative circuit verification.',
    electricalRole: 'Enables non-destructive component swapping and benchtop signal probing.',
    usedIn: ['Sensor-Based Control System', 'Signal Analysis Circuit'],
  },
  {
    id: 'motor',
    name: 'DC Actuator Motor',
    category: 'Electromechanical',
    position: [2.15, 0.35, 0.85],
    connectedTo: ['mcu', 'breadboard'],
    summary: 'Electromechanical actuator driven by PWM control signals for closed-loop automation tasks.',
    electricalRole: 'Converts modulated electrical power into rotational mechanical output.',
    usedIn: ['Sensor-Based Control System'],
  },
  {
    id: 'oscilloscope',
    name: 'Digital Storage Oscilloscope',
    category: 'Bench Instrumentation',
    position: [2.25, 0.58, -0.95],
    connectedTo: ['mcu', 'ic'],
    summary: 'Benchtop waveform analyzer displaying time-domain voltage traces for signal integrity verification.',
    electricalRole: 'Measures signal frequency, ripple, rise time, and noise floor without loading the circuit.',
    usedIn: ['Signal Analysis Circuit'],
  },
  {
    id: 'multimeter',
    name: 'Digital Multimeter (DMM)',
    category: 'Bench Instrumentation',
    position: [-2.25, 0.28, -1.65],
    connectedTo: ['breadboard'],
    summary: 'Precision diagnostic instrument for DC/AC voltage, resistance, and continuity troubleshooting.',
    electricalRole: 'Verifies rail voltages, component values, and trace continuity during fault isolation.',
    usedIn: ['Signal Analysis Circuit', 'Arduino Microcontroller App'],
  },
];
