import type { ExperienceItem, EducationItem, CertificationItem, ExploringTopic } from '../types';

export const experienceData: ExperienceItem[] = [
  {
    role: 'Embedded Systems & IoT Intern',
    company: 'Enthu Technology Solutions India Pvt. Ltd.',
    location: 'Coimbatore, India',
    duration: 'June – July 2026',
    status: 'Upcoming / Scheduled',
    description: [
      'Worked with ESP32-based embedded system development for industrial IoT applications.',
      'Explored sensor interfacing protocols and developed modular embedded firmware in C.',
      'Participated in printed circuit board (PCB) design reviews and hardware prototyping.',
      'Utilized Arduino IDE and PlatformIO with Embedded C for firmware debugging and validation.'
    ],
    technologies: ['ESP32', 'Embedded C', 'IoT Protocols', 'Sensor Interfacing', 'PCB Design', 'Arduino IDE']
  }
];

export const educationData: EducationItem = {
  degree: 'B.E. Electronics and Communication Engineering',
  institution: 'K.S. Rangasamy College of Technology',
  duration: '2023 – 2027',
  score: '9.3',
  scoreLabel: 'CGPA',
  highlights: [
    'Deep focus on Embedded Systems, Digital Electronics, and VLSI Architectures.',
    'Consistently high academic standing with 9.3 cumulative grade point average.',
    'Active participant in hardware hackathons, robotics challenges, and technical symposiums.',
    'Core coursework in Microprocessors & Microcontrollers, Digital Signal Processing, Signals & Systems, and Communication Engineering.'
  ]
};

export const certificationsData: CertificationItem[] = [
  {
    id: 'cert-1',
    title: 'Embedded Systems Design & Architecture',
    issuer: 'Technical Certification / Course Platform',
    date: '2025',
    credentialUrl: '#',
    skillsAcquired: ['ARM Cortex Architecture', 'Bare-Metal Programming', 'Interrupt Service Routines', 'Low-power Modes']
  },
  {
    id: 'cert-2',
    title: 'VLSI Digital Design with Verilog HDL',
    issuer: 'Technical Academy / Specialization',
    date: '2025',
    credentialUrl: '#',
    skillsAcquired: ['Verilog HDL', 'Finite State Machines (FSM)', 'RTL Simulation & Testbenches']
  },
  {
    id: 'cert-3',
    title: 'IoT System Architecture & Cloud Telemetry',
    issuer: 'Professional Training Partner',
    date: '2024',
    credentialUrl: '#',
    skillsAcquired: ['MQTT Protocol', 'ESP32 Wi-Fi Stack', 'Cloud Sensor Streaming', 'Actuation Nodes']
  },
  {
    id: 'cert-4',
    title: 'PCB Design & Schematic Development in KiCad',
    issuer: 'Hardware Engineering Academy',
    date: '2024',
    credentialUrl: '#',
    skillsAcquired: ['Schematic Capture', 'Footprint Generation', 'Track Routing', 'Design Rule Checking (DRC)']
  }
];

export const exploringTopicsData: ExploringTopic[] = [
  {
    title: 'Advanced Embedded Systems',
    description: 'Deepening RTOS internals, multi-threading architectures, DMA transfers, and memory-constrained safety-critical firmware.',
    techTags: ['FreeRTOS', 'ARM Cortex-M', 'Bare-Metal', 'DMA'],
    progress: 'Active Research'
  },
  {
    title: 'FPGA Development & SystemVerilog',
    description: 'Developing parameterized digital modules, clock domain crossing synchronizers, and comprehensive verification testbenches.',
    techTags: ['SystemVerilog', 'Xilinx Vivado', 'FPGA Synthesis', 'ModelSim'],
    progress: 'In Progress'
  },
  {
    title: 'ASIC Design Fundamentals',
    description: 'Understanding physical design flow, static timing analysis (STA), logic synthesis, and silicon layout fabrication basics.',
    techTags: ['ASIC Flow', 'STA', 'Standard Cells', 'OpenROAD'],
    progress: 'Exploring'
  },
  {
    title: 'Digital Verification (UVM)',
    description: 'Studying universal verification methodology, constrained random testing, functional coverage, and assertion-based verification.',
    techTags: ['UVM', 'Assertions (SVA)', 'Coverage-Driven Verification'],
    progress: 'Learning'
  },
  {
    title: 'Ethical Hacking & Hardware Security',
    description: 'Investigating IoT hardware vulnerabilities, UART/JTAG debugging port exploitation, firmware extraction, and bus sniffing.',
    techTags: ['Hardware Security', 'JTAG/UART Exploitation', 'Firmware Reverse Eng'],
    progress: 'Curiosity Track'
  }
];
