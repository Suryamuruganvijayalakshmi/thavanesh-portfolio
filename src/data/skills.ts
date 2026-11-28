import type { SkillCategory } from '../types';

export const skillsData: SkillCategory[] = [
  {
    category: 'EMBEDDED SYSTEMS',
    subtitle: 'Firmware development, microcontroller architecture, and low-level peripheral drivers',
    skills: [
      { name: 'Embedded C', tag: 'Core Firmware', highlight: true },
      { name: 'ESP32 Dual-Core', tag: 'SoC Architecture', highlight: true },
      { name: 'Arduino Platform', tag: 'Prototyping' },
      { name: 'Sensor Interfacing', tag: 'Analog & Digital', highlight: true },
      { name: 'Microcontrollers', tag: 'Architecture & Registers' },
      { name: 'UART Protocol', tag: 'Serial Comms' },
      { name: 'I2C Bus', tag: 'Multi-device Comms', highlight: true },
      { name: 'SPI Protocol', tag: 'High-speed Peripherals' },
      { name: 'FreeRTOS Basics', tag: 'Task Scheduling' },
      { name: 'Interrupts & Timers', tag: 'Deterministic Control' }
    ]
  },
  {
    category: 'PROGRAMMING',
    subtitle: 'Software foundations, systems programming, and full-stack development tools',
    skills: [
      { name: 'C Language', tag: 'Low-Level Systems', highlight: true },
      { name: 'Python', tag: 'Automation & Data', highlight: true },
      { name: 'Data Structures', tag: 'Algorithms & Memory' },
      { name: 'HTML5', tag: 'Web Interfaces' },
      { name: 'CSS3', tag: 'Styling & Layouts' },
      { name: 'JavaScript', tag: 'Interactive Dashboards' }
    ]
  },
  {
    category: 'VLSI & DIGITAL DESIGN',
    subtitle: 'Hardware description languages, digital logic synthesis, and silicon architectures',
    skills: [
      { name: 'Verilog HDL', tag: 'Hardware Description', highlight: true },
      { name: 'RTL Design', tag: 'Register Transfer Level', highlight: true },
      { name: 'Digital Electronics', tag: 'Combinational & Sequential' },
      { name: 'Logic Design', tag: 'State Machines & FSMs' },
      { name: 'FPGA Fundamentals', tag: 'Synthesis & Bitstreams', highlight: true }
    ]
  },
  {
    category: 'HARDWARE DESIGN',
    subtitle: 'Schematic capture, printed circuit board layout, routing, and bench testing',
    skills: [
      { name: 'KiCad EDA', tag: 'Schematic & PCB', highlight: true },
      { name: 'PCB Design', tag: '2-Layer Layout & Routing', highlight: true },
      { name: 'Circuit Debugging', tag: 'Multimeter & Logic Analyzer' },
      { name: 'Schematic Design', tag: 'Component Selection' },
      { name: 'Soldering & Assembly', tag: 'Surface Mount & THT' }
    ]
  },
  {
    category: 'IOT & DEVELOPMENT',
    subtitle: 'Cloud dashboards, telemetry pipelines, firmware toolchains, and version control',
    skills: [
      { name: 'Blynk IoT', tag: 'Cloud Dashboards', highlight: true },
      { name: 'Firebase', tag: 'Realtime Database' },
      { name: 'MongoDB', tag: 'Data Persistence' },
      { name: 'Git & GitHub', tag: 'Version Control', highlight: true },
      { name: 'VS Code', tag: 'Primary IDE' },
      { name: 'PlatformIO', tag: 'Embedded Toolchain', highlight: true }
    ]
  }
];
