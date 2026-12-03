export interface KnowledgeTopic {
  id: string;
  code: string;
  title: string;
  summary: string;
  keyPrinciples: string[];
  visualMode: 'rc-wave' | 'logic-gate' | 'pwm-signal' | 'closed-loop';
}

export const KNOWLEDGE_TOPICS: KnowledgeTopic[] = [
  {
    id: 'circuit-theory',
    code: 'KC-01',
    title: 'Circuit Theory & RC Filtering',
    summary:
      'Kirchhoff’s voltage/current laws and RC time constants govern how analog front-ends attenuate noise and stabilize sensor inputs.',
    keyPrinciples: [
      'Ohm’s Law (V = I · R) and Kirchhoff’s node/loop conservation',
      'RC cutoff frequency f_c = 1 / (2πRC) for low-pass noise filtering',
      'Decoupling capacitors placed close to IC VCC pins to suppress ripple',
    ],
    visualMode: 'rc-wave',
  },
  {
    id: 'digital-logic',
    code: 'KC-02',
    title: 'Digital Logic & Interfacing',
    summary:
      'Combinational and sequential logic gates form the foundation of microcontrollers, address decoding, and hardware state machines.',
    keyPrinciples: [
      'Boolean algebra, AND/OR/XOR/NAND gate truth tables',
      'Logic level thresholds (3.3V / 5V) and pull-up/pull-down resistors',
      'Debouncing mechanical/sensor transitions before state evaluation',
    ],
    visualMode: 'logic-gate',
  },
  {
    id: 'signal-processing',
    code: 'KC-03',
    title: 'Signal Processing & Conditioning',
    summary:
      'Clean signal acquisition requires matching sensor impedance, filtering out-of-band interference, and verifying waveforms on an oscilloscope.',
    keyPrinciples: [
      'Time-domain vs. frequency-domain waveform inspection',
      'Amplification and level shifting prior to ADC sampling',
      'Nyquist sampling criterion to prevent aliasing',
    ],
    visualMode: 'rc-wave',
  },
  {
    id: 'embedded-programming',
    code: 'KC-04',
    title: 'Embedded C & PWM Control',
    summary:
      'Embedded C interacts directly with hardware registers, timers, and duty-cycle modulation (PWM) to control actuators deterministically.',
    keyPrinciples: [
      'Non-blocking timer loops and deterministic state machines',
      'Pulse-Width Modulation (PWM) duty cycle for motor & LED control',
      'UART serial telemetry for live bench debugging',
    ],
    visualMode: 'pwm-signal',
  },
  {
    id: 'mcu-architecture',
    code: 'KC-05',
    title: 'Microcontroller Architecture',
    summary:
      'MCUs integrate a CPU core, Flash/SRAM memory, GPIO ports, ADC channels, and serial buses (UART/I2C/SPI) on a single silicon die.',
    keyPrinciples: [
      'Harvard / Von Neumann memory bus organization',
      'Hardware timers, interrupts, and peripheral pin multiplexing',
      'Power-on reset and fail-safe watchdog recovery',
    ],
    visualMode: 'logic-gate',
  },
  {
    id: 'control-systems',
    code: 'KC-06',
    title: 'Closed-Loop Control Systems',
    summary:
      'Feedback control continuously compares measured sensor output against a setpoint to drive actuators toward stable target behavior.',
    keyPrinciples: [
      'Open-loop vs. closed-loop feedback topology',
      'Hysteresis bands to eliminate relay/actuator chatter',
      'Fail-safe fallback states on sensor fault detection',
    ],
    visualMode: 'closed-loop',
  },
];
