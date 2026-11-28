import React from 'react';

interface ProjectGraphicProps {
  projectId: string;
  className?: string;
}

export const ProjectGraphic: React.FC<ProjectGraphicProps> = ({ projectId, className = '' }) => {
  switch (projectId) {
    case 'self-balancing-robot':
      return (
        <div className={`relative w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800 text-white overflow-hidden p-6 ${className}`}>
          {/* Subtle grid */}
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]" />
          
          <svg viewBox="0 0 300 200" className="w-full h-auto max-h-56 z-10" fill="none">
            {/* Ground line */}
            <line x1="20" y1="170" x2="280" y2="170" stroke="#64748B" strokeWidth="2" strokeDasharray="4 4" />
            
            {/* Left Wheel */}
            <circle cx="110" cy="155" r="24" stroke="#10B981" strokeWidth="4" fill="#0F172A" />
            <circle cx="110" cy="155" r="8" fill="#10B981" />
            <line x1="110" y1="131" x2="110" y2="179" stroke="#10B981" strokeWidth="2" />
            
            {/* Right Wheel */}
            <circle cx="190" cy="155" r="24" stroke="#10B981" strokeWidth="4" fill="#0F172A" />
            <circle cx="190" cy="155" r="8" fill="#10B981" />
            <line x1="190" y1="131" x2="190" y2="179" stroke="#10B981" strokeWidth="2" />
            
            {/* Connecting Axle */}
            <rect x="110" y="152" width="80" height="6" rx="3" fill="#334155" />
            
            {/* Inverted Pendulum Chassis (angled for dynamic balance effect) */}
            <g transform="rotate(-4 150 155)">
              {/* Vertical Standoffs */}
              <line x1="130" y1="155" x2="130" y2="40" stroke="#94A3B8" strokeWidth="3" />
              <line x1="170" y1="155" x2="170" y2="40" stroke="#94A3B8" strokeWidth="3" />
              
              {/* Lower Deck - TB6612 Motor Driver */}
              <rect x="120" y="115" width="60" height="18" rx="2" fill="#1E293B" stroke="#38BDF8" strokeWidth="1.5" />
              <text x="150" y="128" fill="#38BDF8" fontSize="8" fontFamily="monospace" textAnchor="middle">TB6612FNG</text>
              
              {/* Mid Deck - Battery & MPU6050 */}
              <rect x="120" y="75" width="60" height="22" rx="2" fill="#047857" stroke="#10B981" strokeWidth="1.5" />
              <text x="150" y="89" fill="#FFFFFF" fontSize="8" fontFamily="monospace" textAnchor="middle" fontWeight="bold">MPU6050 6-DOF</text>
              
              {/* Top Deck - ESP32 SoC */}
              <rect x="115" y="30" width="70" height="30" rx="3" fill="#0F172A" stroke="#10B981" strokeWidth="2" />
              <rect x="135" y="35" width="30" height="18" rx="2" fill="#334155" />
              <text x="150" y="47" fill="#10B981" fontSize="9" fontFamily="monospace" textAnchor="middle" fontWeight="bold">ESP32</text>
              
              {/* PID Vector indicators */}
              <path d="M150 25 L150 12" stroke="#F59E0B" strokeWidth="2" markerEnd="url(#arrow)" />
              <text x="160" y="18" fill="#F59E0B" fontSize="9" fontFamily="monospace">θ = -1.2°</text>
            </g>
          </svg>
          
          <div className="absolute bottom-3 left-4 flex items-center space-x-2 text-[11px] font-mono text-emerald-400 bg-black/60 px-2.5 py-1 rounded-md backdrop-blur-sm border border-emerald-500/20">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>PID Loop @ 100Hz Active</span>
          </div>
        </div>
      );

    case 'smart-plant-monitoring':
      return (
        <div className={`relative w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-900 to-emerald-950 text-white overflow-hidden p-6 ${className}`}>
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]" />
          
          <svg viewBox="0 0 300 200" className="w-full h-auto max-h-56 z-10" fill="none">
            {/* Plant Pot */}
            <path d="M110 120 L120 180 L180 180 L190 120 Z" fill="#334155" stroke="#64748B" strokeWidth="2" />
            <ellipse cx="150" cy="120" rx="40" ry="10" fill="#1E293B" stroke="#64748B" strokeWidth="2" />
            
            {/* Plant stem & leaves */}
            <path d="M150 120 Q150 70 140 50" stroke="#10B981" strokeWidth="4" strokeLinecap="round" />
            <path d="M145 80 Q120 70 115 90 Q130 95 145 80" fill="#10B981" />
            <path d="M148 65 Q175 55 180 75 Q165 80 148 65" fill="#059669" />
            
            {/* Capacitive Probe inserted in soil */}
            <rect x="160" y="115" width="8" height="50" rx="2" fill="#0284C7" stroke="#38BDF8" strokeWidth="1" />
            
            {/* Connected IoT Cloud Node */}
            <circle cx="230" cy="60" r="30" fill="#0F172A" stroke="#10B981" strokeWidth="2" />
            <text x="230" y="55" fill="#10B981" fontSize="10" fontFamily="monospace" textAnchor="middle" fontWeight="bold">BLYNK</text>
            <text x="230" y="70" fill="#94A3B8" fontSize="8" fontFamily="monospace" textAnchor="middle">IoT CLOUD</text>
            
            {/* Wireless signal wave */}
            <path d="M185 85 Q205 75 200 65" stroke="#10B981" strokeWidth="2" strokeDasharray="3 3" />
            
            {/* Sensor readouts badge */}
            <rect x="25" y="30" width="80" height="50" rx="4" fill="#0F172A" stroke="#334155" strokeWidth="1" />
            <text x="35" y="45" fill="#38BDF8" fontSize="8" fontFamily="monospace">MOIST: 68%</text>
            <text x="35" y="58" fill="#F59E0B" fontSize="8" fontFamily="monospace">TEMP: 26.4°C</text>
            <text x="35" y="71" fill="#10B981" fontSize="8" fontFamily="monospace">PUMP: AUTO</text>
          </svg>
          
          <div className="absolute bottom-3 left-4 flex items-center space-x-2 text-[11px] font-mono text-emerald-400 bg-black/60 px-2.5 py-1 rounded-md backdrop-blur-sm border border-emerald-500/20">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
            <span>Blynk Wi-Fi Telemetry Online</span>
          </div>
        </div>
      );

    case 'milk-quality-screening':
      return (
        <div className={`relative w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-900 to-blue-950 text-white overflow-hidden p-6 ${className}`}>
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]" />
          
          <svg viewBox="0 0 300 200" className="w-full h-auto max-h-56 z-10" fill="none">
            {/* Sample Beaker */}
            <rect x="40" y="70" width="70" height="90" rx="4" stroke="#94A3B8" strokeWidth="2" fill="none" />
            <rect x="42" y="100" width="66" height="58" rx="2" fill="#E2E8F0" opacity="0.8" />
            
            {/* Probes dipping in */}
            <line x1="60" y1="40" x2="60" y2="135" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />
            <line x1="85" y1="40" x2="85" y2="135" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
            
            {/* ADS1115 ADC Module */}
            <rect x="135" y="45" width="55" height="35" rx="3" fill="#1E293B" stroke="#38BDF8" strokeWidth="1.5" />
            <text x="162" y="60" fill="#38BDF8" fontSize="8" fontFamily="monospace" textAnchor="middle" fontWeight="bold">ADS1115</text>
            <text x="162" y="72" fill="#94A3B8" fontSize="7" fontFamily="monospace" textAnchor="middle">16-Bit ADC</text>
            
            {/* Traces */}
            <path d="M85 40 L135 55" stroke="#38BDF8" strokeWidth="1.5" strokeDasharray="3 3" />
            <path d="M190 62 L220 62 L220 100" stroke="#10B981" strokeWidth="2" />
            
            {/* OLED Display 128x64 */}
            <rect x="195" y="100" width="85" height="55" rx="4" fill="#020617" stroke="#38BDF8" strokeWidth="2" />
            <rect x="202" y="106" width="71" height="43" fill="#000000" />
            <text x="237" y="120" fill="#38BDF8" fontSize="8" fontFamily="monospace" textAnchor="middle">COND: 5.12 mS</text>
            <text x="237" y="132" fill="#F59E0B" fontSize="8" fontFamily="monospace" textAnchor="middle">TEMP: 25.1°C</text>
            <text x="237" y="143" fill="#10B981" fontSize="7" fontFamily="monospace" textAnchor="middle">STATUS: NORMAL</text>
          </svg>
          
          <div className="absolute bottom-3 left-4 flex items-center space-x-2 text-[11px] font-mono text-cyan-400 bg-black/60 px-2.5 py-1 rounded-md backdrop-blur-sm border border-cyan-500/20">
            <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
            <span>Screening Prototype Benchmark</span>
          </div>
        </div>
      );

    case 'weedguard-vision':
      return (
        <div className={`relative w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-900 to-zinc-900 text-white overflow-hidden p-6 ${className}`}>
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]" />
          
          <svg viewBox="0 0 300 200" className="w-full h-auto max-h-56 z-10" fill="none">
            {/* Camera Viewfinder Box */}
            <rect x="30" y="30" width="160" height="120" rx="6" stroke="#475569" strokeWidth="2" fill="#0F172A" />
            <circle cx="110" cy="90" r="4" fill="#EF4444" />
            
            {/* Crop foliage */}
            <path d="M60 110 Q70 70 85 90 Q80 120 60 110" fill="#22C55E" opacity="0.6" />
            <text x="65" y="130" fill="#94A3B8" fontSize="7" fontFamily="monospace">Crop</text>
            
            {/* Detected Weed Bounding Box */}
            <rect x="110" y="60" width="50" height="45" stroke="#10B981" strokeWidth="2" fill="#10B981" fillOpacity="0.15" strokeDasharray="4 2" />
            <text x="112" y="55" fill="#10B981" fontSize="8" fontFamily="monospace" fontWeight="bold">WEED #01: 94%</text>
            <path d="M125 90 Q135 68 145 80 Q140 100 125 90" fill="#10B981" />
            
            {/* Target Crosshair */}
            <path d="M135 75 L135 85 M130 80 L140 80" stroke="#EF4444" strokeWidth="2" />
            
            {/* ESP32 Hardware Unit */}
            <rect x="215" y="45" width="65" height="90" rx="4" fill="#1E293B" stroke="#10B981" strokeWidth="1.5" />
            <text x="247" y="65" fill="#10B981" fontSize="9" fontFamily="monospace" textAnchor="middle" fontWeight="bold">ESP32</text>
            <text x="247" y="78" fill="#94A3B8" fontSize="7" fontFamily="monospace" textAnchor="middle">UART ACTUATOR</text>
            
            {/* Serial link line */}
            <line x1="190" y1="90" x2="215" y2="90" stroke="#F59E0B" strokeWidth="2" strokeDasharray="3 2" />
            <text x="202" y="85" fill="#F59E0B" fontSize="6" fontFamily="monospace" textAnchor="middle">115200</text>
            
            {/* Wheel control pulses */}
            <circle cx="230" cy="115" r="8" fill="#047857" />
            <circle cx="260" cy="115" r="8" fill="#047857" />
          </svg>
          
          <div className="absolute bottom-3 left-4 flex items-center space-x-2 text-[11px] font-mono text-emerald-400 bg-black/60 px-2.5 py-1 rounded-md backdrop-blur-sm border border-emerald-500/20">
            <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
            <span>OpenCV Color Segmentation + UART Link</span>
          </div>
        </div>
      );

    case 'petta-line-follower':
      return (
        <div className={`relative w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-900 to-amber-950 text-white overflow-hidden p-6 ${className}`}>
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]" />
          
          <svg viewBox="0 0 300 200" className="w-full h-auto max-h-56 z-10" fill="none">
            {/* Guide Track Line */}
            <path d="M20 140 Q80 140 120 100 Q160 60 220 60 T290 60" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" />
            <path d="M20 140 Q80 140 120 100 Q160 60 220 60 T290 60" stroke="#000000" strokeWidth="4" strokeLinecap="round" />
            
            {/* Robot Chassis traversing */}
            <g transform="translate(130, 60) rotate(-35)">
              <rect x="-25" y="-35" width="50" height="70" rx="8" fill="#1E293B" stroke="#F59E0B" strokeWidth="2" />
              
              {/* 8-Channel IR Array front */}
              <rect x="-22" y="-45" width="44" height="10" rx="2" fill="#0F172A" stroke="#EF4444" strokeWidth="1" />
              {[-16, -11, -6, -1, 4, 9, 14].map((offset, i) => (
                <circle key={i} cx={offset} cy="-40" r="1.5" fill={i === 3 ? "#22C55E" : "#EF4444"} />
              ))}
              
              {/* N20 Motors Left & Right */}
              <rect x="-30" y="5" width="6" height="24" rx="2" fill="#F59E0B" />
              <rect x="24" y="5" width="6" height="24" rx="2" fill="#F59E0B" />
              
              {/* ESP32 Core */}
              <rect x="-15" y="-15" width="30" height="30" rx="2" fill="#020617" stroke="#38BDF8" strokeWidth="1" />
              <text x="0" y="2" fill="#38BDF8" fontSize="7" fontFamily="monospace" textAnchor="middle" fontWeight="bold">ESP32</text>
            </g>
            
            {/* Wi-Fi Web Tuning Badge */}
            <rect x="180" y="120" width="105" height="50" rx="4" fill="#0F172A" stroke="#F59E0B" strokeWidth="1" />
            <text x="232" y="135" fill="#F59E0B" fontSize="8" fontFamily="monospace" textAnchor="middle" fontWeight="bold">WI-FI PID DASHBOARD</text>
            <text x="232" y="148" fill="#E2E8F0" fontSize="7" fontFamily="monospace" textAnchor="middle">Kp: 24.5 | Kd: 12.0</text>
            <text x="232" y="159" fill="#10B981" fontSize="7" fontFamily="monospace" textAnchor="middle">Speed: 100% Locked</text>
          </svg>
          
          <div className="absolute bottom-3 left-4 flex items-center space-x-2 text-[11px] font-mono text-amber-400 bg-black/60 px-2.5 py-1 rounded-md backdrop-blur-sm border border-amber-500/20">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
            <span>200Hz Loop + Asynchronous WebSockets</span>
          </div>
        </div>
      );

    case 'smart-water-tank-monitor':
      return (
        <div className={`relative w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-900 to-cyan-950 text-white overflow-hidden p-6 ${className}`}>
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]" />
          
          <svg viewBox="0 0 300 200" className="w-full h-auto max-h-56 z-10" fill="none">
            {/* Water Tank */}
            <rect x="35" y="40" width="90" height="120" rx="4" stroke="#64748B" strokeWidth="2" fill="#0F172A" />
            <rect x="37" y="90" width="86" height="68" rx="2" fill="#0284C7" fillOpacity="0.4" />
            
            {/* Ultrasonic sensor on top */}
            <rect x="65" y="32" width="30" height="12" rx="2" fill="#334155" stroke="#38BDF8" strokeWidth="1" />
            <path d="M72 44 L72 88 M88 44 L88 88" stroke="#38BDF8" strokeWidth="1.5" strokeDasharray="3 3" />
            <text x="80" y="65" fill="#38BDF8" fontSize="7" fontFamily="monospace" textAnchor="middle">LEVEL: 78%</text>
            
            {/* Pipe & Flow Sensor */}
            <rect x="125" y="130" width="50" height="12" fill="#334155" />
            <circle cx="150" cy="136" r="10" fill="#0891B2" stroke="#22D3EE" strokeWidth="1.5" />
            <text x="150" y="139" fill="#FFFFFF" fontSize="7" fontFamily="monospace" textAnchor="middle">FLOW</text>
            
            {/* Custom KiCad 2-Layer PCB board */}
            <rect x="195" y="45" width="85" height="95" rx="4" fill="#047857" stroke="#10B981" strokeWidth="2" />
            <text x="237" y="60" fill="#FFFFFF" fontSize="8" fontFamily="monospace" textAnchor="middle" fontWeight="bold">KiCad PCB</text>
            <text x="237" y="70" fill="#A7F3D0" fontSize="7" fontFamily="monospace" textAnchor="middle">2-LAYER FR4</text>
            
            {/* PCB Traces & Chips */}
            <rect x="210" y="80" width="22" height="22" rx="2" fill="#0F172A" stroke="#A7F3D0" strokeWidth="1" />
            <rect x="245" y="80" width="25" height="30" rx="2" fill="#1E293B" stroke="#38BDF8" strokeWidth="1" />
            <text x="257" y="96" fill="#38BDF8" fontSize="6" fontFamily="monospace" textAnchor="middle">RELAY</text>
            
            {/* Copper Traces */}
            <path d="M221 102 L221 125 L205 125" stroke="#FDE047" strokeWidth="1.5" />
            <path d="M232 90 L245 90" stroke="#FDE047" strokeWidth="1.5" />
          </svg>
          
          <div className="absolute bottom-3 left-4 flex items-center space-x-2 text-[11px] font-mono text-cyan-400 bg-black/60 px-2.5 py-1 rounded-md backdrop-blur-sm border border-cyan-500/20">
            <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
            <span>Custom KiCad Schematic + Leak Detection</span>
          </div>
        </div>
      );

    default:
      return (
        <div className={`w-full h-full flex items-center justify-center bg-slate-900 text-slate-400 font-mono text-xs ${className}`}>
          Hardware Schematic Preview
        </div>
      );
  }
};
