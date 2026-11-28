import type { Project } from '../types';

export const projectsData: Project[] = [
  {
    id: 'self-balancing-robot',
    number: '01',
    title: 'Self-Balancing Robot',
    shortDesc: 'A two-wheel self-balancing robotic system using an ESP32 and MPU6050 6-DOF IMU sensor with closed-loop PID-based dynamic stabilization.',
    category: 'Robotics & Hardware',
    badge: 'REAL PROJECT',
    tags: ['ESP32', 'MPU6050', 'TB6612FNG', 'Embedded C', 'PID Control'],
    githubUrl: 'https://github.com/YOUR_USERNAME/self-balancing-robot-esp32',
    hasGithub: false,
    problemStatement: 'Inverted pendulum systems are inherently unstable and non-linear. Designing a low-cost, compact robotic chassis capable of continuous orientation sensing, zero-latency attitude estimation, and millisecond-accurate motor control presents significant physical and mathematical challenges.',
    proposedSolution: 'Developed an autonomous inverted-pendulum two-wheeled robot driven by a 32-bit ESP32 microcontroller. Built a complementary filter for fusion of gyroscope angular velocity and accelerometer tilt angles, feeding a tuned Proportional-Integral-Derivative (PID) algorithm running at 100 Hz to generate corrective PWM drive signals.',
    systemArchitecture: {
      overview: 'Closed-loop feedback control architecture comprising sensor sampling, attitude estimation, error calculation, PID calculation, and dual H-Bridge PWM generation.',
      blocks: [
        'MPU6050 IMU Sensor (I2C @ 400kHz)',
        'ESP32 Dual-Core (Core 0: IMU & PID, Core 1: Telemetry/Control)',
        'TB6612FNG Dual H-Bridge Motor Driver',
        'High-Torque DC Geared Motors with Magnetic Encoders',
        '2S Li-ion Battery & Buck Converter Power Management'
      ],
      dataFlow: 'Raw Accelerometer + Gyro -> Complementary Filter -> Target Pitch Angle (0 deg) -> PID Math -> Left/Right Motor PWM -> Mechanical Stabilization'
    },
    hardwareComponents: [
      { name: 'ESP32 NodeMCU-32S', role: 'Main microcontroller running 100Hz real-time PID loop' },
      { name: 'MPU6050 6-Axis IMU', role: 'Measures 3-axis acceleration and pitch rotational velocity' },
      { name: 'TB6612FNG Driver', role: 'Dual MOSFET H-bridge providing efficient low-heat motor driving' },
      { name: '12V Metal Geared Motors', role: 'Provide high torque corrective drive impulses' },
      { name: 'LM2596 DC-DC Buck', role: 'Steps down battery voltage to clean 5V logic rail' }
    ],
    softwareTechnologies: ['Embedded C', 'FreeRTOS Task Scheduling', 'I2C Communication', 'PID Math Tuning', 'PWM Generation'],
    workingPrinciple: 'The IMU detects forward or backward tipping angle. The PID algorithm calculates the precise corrective speed and direction needed to drive the wheels beneath the center of gravity, effectively restoring equilibrium before mechanical tipping occurs.',
    developmentChallenges: 'Overcame accelerometer vibration noise during rapid motor actuation by implementing complementary sensor fusion, and fine-tuned PID Kd (derivative) parameters to eliminate mechanical oscillation and overshoot.',
    resultsStatus: 'Functional physical prototype successfully maintains upright balance on flat surfaces and withstands mild physical tap disturbances without falling.',
    circuitHighlights: ['Low-noise isolated ground plane for IMU', 'Flyback diode protection on motor rails', 'Dedicated I2C pull-ups on SDA/SCL lines'],
    accentColor: '#10B981'
  },
  {
    id: 'smart-plant-monitoring',
    number: '02',
    title: 'Smart Plant Monitoring System',
    shortDesc: 'An IoT-based plant health automation system measuring soil moisture, ambient light intensity, temperature, and humidity with automated cloud telemetry.',
    category: 'Embedded & IoT',
    badge: 'REAL PROJECT',
    tags: ['ESP32', 'Blynk', 'DHT11', 'LDR', 'Soil Moisture', 'Relay'],
    githubUrl: 'https://github.com/YOUR_USERNAME/smart-plant-monitoring-iot',
    hasGithub: false,
    problemStatement: 'Traditional agricultural and indoor plant care relies heavily on manual checking, often leading to over-watering, dry root damage, or sub-optimal sunlight exposure due to delayed human intervention.',
    proposedSolution: 'Engineered an autonomous IoT soil and climate monitoring station using ESP32. Interfaces capacitive soil moisture probes, DHT11 microclimate sensors, and photoresistors, transmitting telemetry to the Blynk IoT Cloud and controlling automated solenoid irrigation valves via relay.',
    systemArchitecture: {
      overview: 'Edge sensor acquisition node streaming encrypted telemetry over 2.4 GHz Wi-Fi to cloud endpoints with autonomous threshold-triggered actuation.',
      blocks: [
        'Multi-Sensor Cluster (Capacitive Moisture, DHT11, LDR)',
        'ESP32 Wi-Fi SoC Microcontroller',
        'Single-Channel Optocoupled Relay Module',
        'Submersible 5V Water Pump / Solenoid Valve',
        'Blynk IoT Mobile Dashboard & Push Notifications'
      ],
      dataFlow: 'Sensor Pin ADC Reading -> Moving Average Calibration -> Wi-Fi JSON Packet -> Blynk Cloud Server -> Mobile Alert & Relay Trigger'
    },
    hardwareComponents: [
      { name: 'ESP32 Wi-Fi Board', role: 'Handles analog/digital sensor readings and 802.11 b/g/n telemetry' },
      { name: 'Capacitive Soil Sensor v1.2', role: 'Measures dielectric permittivity of soil without copper corrosion' },
      { name: 'DHT11 Sensor', role: 'Captures ambient environmental temperature and relative humidity' },
      { name: 'LDR Light Sensor', role: 'Measures lux intensity across diurnal day/night cycles' },
      { name: 'Optocoupled 5V Relay', role: 'Safely switches 12V submersible pump power rail' }
    ],
    softwareTechnologies: ['Embedded C', 'Blynk IoT C++ SDK', 'Wi-Fi Manager', 'Deep Sleep Power Optimization', 'ADC Calibration'],
    workingPrinciple: 'The microcontroller wakes every 15 minutes, samples soil moisture and environmental metrics, compares readings against moisture thresholds, and activates irrigation relays if dry conditions persist, sending live updates to mobile.',
    developmentChallenges: 'Addressed ADC non-linearity on the ESP32 chip by implementing multi-point polynomial calibration and voltage divider scaling for accurate moisture percentage calculation.',
    resultsStatus: 'Fully operational hardware setup running in testing environment with automatic irrigation triggers and instant smartphone notification alerts.',
    circuitHighlights: ['Optocoupler optical isolation between logic and pump coils', 'Capacitive probe prevents electrolytic corrosion', 'Power-saving deep-sleep duty cycles'],
    accentColor: '#059669'
  },
  {
    id: 'milk-quality-screening',
    number: '03',
    title: 'Milk Quality & Screening Prototype',
    shortDesc: 'An experimental screening prototype measuring milk parameters using high-precision digital temperature and electrical conductivity sensing with on-device OLED display.',
    category: 'Robotics & Hardware',
    badge: 'PROTOTYPE',
    tags: ['ESP32', 'DS18B20', 'Conductivity Circuit', 'ADS1115', 'OLED', 'Buzzer'],
    githubUrl: 'https://github.com/YOUR_USERNAME/milk-quality-screening',
    hasGithub: false,
    problemStatement: 'Early detection of milk parameter anomalies and spoilage is vital in rural dairy collection centers. Lab-grade biochemical tests take hours, creating a demand for quick, portable on-site preliminary physical parameter screening.',
    proposedSolution: 'Designed a battery-operated screening instrument that measures solution electrical conductivity and high-accuracy digital temperature in real time, converting signals via a 16-bit ADC to classify sample condition into standard thresholds.',
    systemArchitecture: {
      overview: 'Analog electrical conductivity front-end paired with a 16-bit external ADC and digital 1-Wire temperature sensor connected to an ESP32 host processor with OLED readout.',
      blocks: [
        'Stainless Steel Dual-Electrode Conductivity Sensor',
        'DS18B20 Digital Waterproof Temperature Sensor (1-Wire)',
        'ADS1115 16-Bit I2C Analog-to-Digital Converter',
        'ESP32 Controller & Threshold Classification Algorithm',
        '0.96" I2C OLED Display (SSD1306) & Audio Buzzer Alert'
      ],
      dataFlow: 'Liquid Immersion -> AC Excitation -> ADS1115 ADC -> Temperature Compensation Math -> OLED UI & Buzzer Status'
    },
    hardwareComponents: [
      { name: 'ESP32 Microcontroller', role: 'Data processing, temperature compensation math, and UI display' },
      { name: 'ADS1115 16-Bit ADC', role: 'Provides high-precision analog sampling avoiding ESP32 ADC noise' },
      { name: 'DS18B20 1-Wire Probe', role: 'Accurate 0.0625 deg C resolution digital liquid temperature reading' },
      { name: 'AC Excitation Circuit', role: 'Alternating pulse circuit preventing DC probe electrolysis' },
      { name: 'SSD1306 128x64 OLED', role: 'Local visual display of mS/cm, deg C, and screening category' }
    ],
    softwareTechnologies: ['Embedded C', '1-Wire Protocol', 'I2C Driver', 'Temperature Compensation Algorithms', 'U8g2 Graphics'],
    workingPrinciple: 'A low-voltage AC waveform is passed through the milk probe to read conductance. The reading is temperature-compensated to standard 25 deg C reference and displayed as normal, diluted, or abnormal conductivity.',
    developmentChallenges: 'Preventing electrode electrolysis when measuring liquid conductivity: solved by driving alternating current pulses rather than continuous DC voltage across probes.',
    resultsStatus: 'Experimental screening prototype validated in controlled bench tests using benchmark saline and milk dilutions. (Presented strictly as screening prototype, not clinical diagnostic device).',
    circuitHighlights: ['Active AC signal excitation prevents probe degradation', '16-bit ADC provides microvolt sensitivity', 'Optoisolated sample probe circuitry'],
    accentColor: '#3B82F6'
  },
  {
    id: 'weedguard-vision',
    number: '04',
    title: 'WeedGuard — Vision & Hardware',
    shortDesc: 'A computer-vision-assisted weed detection concept integrating OpenCV image processing algorithms and embedded microcontroller hardware for agricultural robotics.',
    category: 'Embedded & IoT',
    badge: 'PROTOTYPE',
    tags: ['Python', 'OpenCV', 'ESP32', 'MPU6050', 'Distance Sensor'],
    githubUrl: 'https://github.com/YOUR_USERNAME/weedguard-vision-embedded',
    hasGithub: false,
    problemStatement: 'Unchecked weed proliferation significantly reduces crop yields, while blanket herbicide spraying causes soil toxicity, high economic costs, and chemical runoff into water tables.',
    proposedSolution: 'Developed an integrated hardware-software weed detection prototype combining OpenCV color-space segmentation (HSV green-channel masking and contour sizing) on camera frames with an ESP32-governed robotic chassis and spatial obstacle detection.',
    systemArchitecture: {
      overview: 'Hybrid edge-vision and embedded controller architecture where vision classification streams coordinate target frames to an embedded motion controller over UART.',
      blocks: [
        'Camera Module & Edge Vision Engine (OpenCV Python)',
        'HSV Color Masking & Morphological Filter Pipeline',
        'UART Serial Interface for Real-Time Coordinates',
        'ESP32 Navigation & Actuation Controller',
        'Ultrasonic / Infrared Obstacle Proximity Sensors'
      ],
      dataFlow: 'Video Stream -> HSV Thresholding -> Contour Area Filtering -> Target Bounding Box -> UART -> ESP32 Motor Actuation'
    },
    hardwareComponents: [
      { name: 'ESP32 MCU Board', role: 'Executes chassis motion commands and ultrasonic safety monitoring' },
      { name: 'USB/CSI Camera Sensor', role: 'Captures continuous top-down crop foliage frames' },
      { name: 'HC-SR04 Ultrasonic Sensor', role: 'Safeguards robotic chassis against field perimeter collision' },
      { name: 'MPU6050 Gyroscope', role: 'Provides yaw-angle heading stabilization on uneven field soil' },
      { name: 'L298N Motor Driver', role: 'Drives high-traction planetary geared all-terrain rubber wheels' }
    ],
    softwareTechnologies: ['Python 3', 'OpenCV 4.x', 'Embedded C', 'UART Serial Protocol', 'Computer Vision Filters'],
    workingPrinciple: 'The vision pipeline isolates green vegetation from soil, analyzes contour morphology to distinguish broad-leaf weeds from slim crop stalks, and commands the ESP32 mobile unit to target weed clusters for precision localized treatment.',
    developmentChallenges: 'Varying outdoor natural illumination caused false positives; resolved by dynamic HSV lighting thresholds and histogram equalization before morphological closing operations.',
    resultsStatus: 'Functional software vision pipeline and hardware bench prototype demonstrating real-time bounding box tracking and serial motor command responses.',
    circuitHighlights: ['Dual-rail power distribution separating vision processor and motors', 'Dedicated hardware UART serial buffer', 'Filtered sensor power rails'],
    accentColor: '#10B981'
  },
  {
    id: 'petta-line-follower',
    number: '05',
    title: 'PETTA 2.0 Line Follower',
    shortDesc: 'An intelligent high-speed line-following robot featuring closed-loop PID guidance and a custom real-time Wi-Fi based parameter tuning web interface.',
    category: 'Robotics & Hardware',
    badge: 'REAL PROJECT',
    tags: ['ESP32', 'Embedded C', 'PID', 'Wi-Fi Tuning', 'IR Sensor Array'],
    githubUrl: 'https://github.com/YOUR_USERNAME/petta-line-follower-esp32',
    hasGithub: false,
    problemStatement: 'High-speed line followers often lose track of sharp 90-degree corners or experience oscillations if PID constants (Kp, Ki, Kd) cannot be calibrated rapidly under varying track surface frictions.',
    proposedSolution: 'Built PETTA 2.0 around an ESP32 hosting an asynchronous WebSocket and HTTP web server. An 8-channel infrared sensor array samples track reflectance at 200 Hz, while an engineer can tune PID parameters on-the-fly over smartphone Wi-Fi without reflashing firmware.',
    systemArchitecture: {
      overview: 'High-speed deterministic sensor loop coupled with asynchronous web-socket tuning interface hosted directly on the ESP32 chip in Access Point mode.',
      blocks: [
        '8-Channel High-Sensitivity IR Reflectance Array',
        'ESP32 240MHz Dual-Core SoC (Core 1: Sensor & PID, Core 0: Web Server)',
        'TB6612FNG Dual Channel High-Frequency PWM Driver',
        'Coreless N20 Micro Metal Gearmotors',
        'Integrated HTML5/JavaScript Live Tuning Dashboard'
      ],
      dataFlow: 'IR Array Read -> Weighted Center Position Error -> PID Computation -> Differential Left/Right Speed -> Motor PWM'
    },
    hardwareComponents: [
      { name: 'ESP32 Microcontroller', role: 'Executes 200Hz PID loop on Core 1 and Wi-Fi AP server on Core 0' },
      { name: '8-Channel IR Array', role: 'Provides high-resolution analog/digital track position line mapping' },
      { name: 'TB6612FNG Driver', role: 'High efficiency motor driver operating at 20kHz PWM' },
      { name: 'N20 High-RPM Motors', role: 'Provides rapid microsecond differential steering reactions' },
      { name: 'Custom Acrylic/FR4 Chassis', role: 'Low-center-of-gravity lightweight race-ready frame' }
    ],
    softwareTechnologies: ['Embedded C', 'FreeRTOS Dual-Core Tasks', 'ESPAsyncWebServer', 'WebSockets', 'PID Algorithm'],
    workingPrinciple: 'The IR array calculates weighted line error. The differential PID algorithm adjusts PWM values between left and right motors to keep the robot centered on the line through hairpins and rapid transitions.',
    developmentChallenges: 'Eliminating firmware flash cycle downtime during PID tuning: solved by running an asynchronous web dashboard on ESP32 Core 0 that updates volatile PID float variables live over WebSockets.',
    resultsStatus: 'Successfully navigated complex test tracks with acute angles, smooth S-curves, and grid intersections with zero track departure.',
    circuitHighlights: ['20kHz ultrasonic PWM prevents motor whine', 'Independent core distribution prevents web traffic from lagging the control loop', 'Ultra-low ESR capacitor bank'],
    accentColor: '#F59E0B'
  },
  {
    id: 'smart-water-tank-monitor',
    number: '06',
    title: 'Smart Water Tank & Leakage Monitor',
    shortDesc: 'A hardware monitoring concept engineered around continuous water-level tracking, pipe leakage detection, and custom KiCad PCB development.',
    category: 'Embedded & IoT',
    badge: 'HARDWARE DEV',
    tags: ['ESP32', 'KiCad', 'PCB Design', 'Sensors', 'Embedded Systems'],
    githubUrl: 'https://github.com/YOUR_USERNAME/smart-water-tank-pcb',
    hasGithub: false,
    problemStatement: 'Unmonitored water storage leads to tank overflow wastage, silent pipe leaks, and motor dry-running damage, costing significant electrical power and clean water in residential and industrial facilities.',
    proposedSolution: 'Designed a dedicated custom PCB in KiCad around the ESP32 featuring waterproof ultrasonic level measurement, inline hall-effect flow tracking, automated relay cutoff, and Wi-Fi emergency alerts to safeguard pumps and infrastructure.',
    systemArchitecture: {
      overview: 'Dedicated embedded hardware controller featuring custom PCB layout, sensor conditioning circuits, and fail-safe relay switching circuitry.',
      blocks: [
        'JSN-SR04T Waterproof Ultrasonic Level Sensor',
        'YF-S201 Hall Effect Flow Sensor (Flow Rate & Leakage)',
        'Custom 2-Layer KiCad FR4 PCB Board',
        'ESP32 Microcontroller Core',
        'Solid-State Relay Control for AC Pump Motor'
      ],
      dataFlow: 'Tank Distance & Flow Pulses -> Volume & Inflow Rate Calc -> Overflow/Leak Condition Check -> Pump Auto Cut-off -> MQTT Telemetry'
    },
    hardwareComponents: [
      { name: 'Custom FR4 PCB (Designed in KiCad)', role: 'Houses power regulation, sensor headers, screw terminals, and ESP32 socket' },
      { name: 'JSN-SR04T Sensor', role: 'Non-contact ultrasonic water level probe resistant to humidity and vapor' },
      { name: 'YF-S201 Water Flow Sensor', role: 'Generates frequency pulses proportional to water flow volume' },
      { name: 'Solid State Relay (SSR)', role: 'Spark-free switching of high-power AC water pump motor' },
      { name: 'Buck Converter Circuit', role: '12V DC input to clean 5V and 3.3V low-dropout regulated rails' }
    ],
    softwareTechnologies: ['KiCad PCB Layout & Schematics', 'Embedded C', 'Hardware Interrupts for Flow Pulses', 'FreeRTOS Watchdog', 'Wi-Fi/MQTT'],
    workingPrinciple: 'Monitors instantaneous flow rate against tank level increase rate. If flow occurs without level rise, a pipe leak is flagged and the pump shuts down instantly, logging data to the cloud.',
    developmentChallenges: 'Designed a noise-immune 2-layer PCB layout with separate digital and power ground planes to prevent motor inductive surge spikes from resetting the ESP32.',
    resultsStatus: 'Complete KiCad schematic and PCB layout engineered, prototyped on test bench with simulated overflow and dry-run safety shutoff validations.',
    circuitHighlights: ['Optically isolated relay control', 'Star-ground layout with copper pour shielding', 'Reverse polarity diode and TVS surge suppression'],
    accentColor: '#06B6D4'
  }
];
