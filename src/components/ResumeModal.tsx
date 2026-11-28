import React, { useEffect } from 'react';
import { X, Printer, ExternalLink, Mail, MapPin, GraduationCap, Briefcase, Award, Cpu } from 'lucide-react';
import { educationData, experienceData, certificationsData } from '../data/experience';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-2 xs:p-3 sm:p-6 md:p-8 animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-4xl bg-white rounded-2xl sm:rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-auto max-h-[94vh] sm:max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Bar */}
        <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-md px-4 sm:px-6 py-3 sm:py-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="font-mono text-[10px] sm:text-xs font-bold text-slate-500 bg-slate-100 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded">
              CURRICULUM VITAE
            </span>
            <span className="text-xs font-medium text-slate-500 hidden sm:inline">THAVANESH D.</span>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={handlePrint}
              className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors"
              title="Print Resume"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Print / Save as PDF</span>
              <span className="sm:hidden">Print</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 sm:p-2 rounded-full text-slate-500 hover:text-brand-black hover:bg-slate-100 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Resume Sheet */}
        <div className="overflow-y-auto p-4 sm:p-8 md:p-10 font-sans text-slate-800 space-y-6 sm:space-y-8">
          
          {/* Header */}
          <div className="border-b-2 border-brand-black pb-5 sm:pb-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4">
              <div>
                <h1 className="text-2xl sm:text-4xl font-extrabold text-brand-black tracking-tight font-display">
                  THAVANESH D
                </h1>
                <p className="text-xs sm:text-sm font-semibold text-emerald-700 mt-1 uppercase tracking-wider font-mono">
                  Electronics & Communication Engineering Student
                </p>
                <p className="text-[11px] sm:text-xs text-slate-600 mt-0.5 sm:mt-1">
                  Aspiring Embedded Systems / VLSI Design Engineer
                </p>
              </div>

              <div className="text-[11px] sm:text-xs font-mono text-slate-600 space-y-1">
                <div className="flex items-center space-x-1.5">
                  <Mail className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                  <span className="break-all">thavanesh.d.ece@gmail.com</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <MapPin className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                  <span>Coimbatore, Tamil Nadu, India</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                  <span>linkedin.com/in/thavanesh-d</span>
                </div>
              </div>
            </div>
          </div>

          {/* Education */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-widest text-slate-400 font-bold mb-2.5 sm:mb-3 flex items-center gap-1.5">
              <GraduationCap className="w-4 h-4 text-emerald-600" /> Education
            </h2>
            <div className="p-3.5 sm:p-4 rounded-xl bg-slate-50 border border-slate-200">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                <div>
                  <h3 className="font-bold text-brand-black text-xs sm:text-sm">
                    {educationData.degree}
                  </h3>
                  <p className="text-xs text-slate-600 mt-0.5">
                    {educationData.institution}
                  </p>
                </div>
                <div className="mt-2 sm:mt-0 text-left sm:text-right">
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] sm:text-xs font-mono font-bold">
                    CGPA: {educationData.score} / 10.0
                  </span>
                  <p className="text-[10px] sm:text-[11px] font-mono text-slate-400 mt-0.5">{educationData.duration}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Experience */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-widest text-slate-400 font-bold mb-2.5 sm:mb-3 flex items-center gap-1.5">
              <Briefcase className="w-4 h-4 text-emerald-600" /> Work Experience
            </h2>
            {experienceData.map((exp, idx) => (
              <div key={idx} className="p-3.5 sm:p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                  <div>
                    <h3 className="font-bold text-brand-black text-xs sm:text-sm">{exp.role}</h3>
                    <p className="text-xs text-slate-600">{exp.company} • {exp.location}</p>
                  </div>
                  <span className="text-[11px] sm:text-xs font-mono text-slate-500 mt-1 sm:mt-0">{exp.duration}</span>
                </div>
                <ul className="list-disc list-inside text-xs text-slate-700 space-y-1 pt-1">
                  {exp.description.map((d, i) => (
                    <li key={i}>{d}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Technical Skills */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-widest text-slate-400 font-bold mb-2.5 sm:mb-3 flex items-center gap-1.5">
              <Cpu className="w-4 h-4 text-emerald-600" /> Technical Skills
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 text-xs">
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <span className="font-bold text-slate-900 block mb-1">Embedded Systems & Hardware</span>
                <p className="text-slate-600">Embedded C, ESP32, Arduino, Sensor Interfacing, UART, I2C, SPI, KiCad PCB Design</p>
              </div>
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <span className="font-bold text-slate-900 block mb-1">Digital Design & VLSI</span>
                <p className="text-slate-600">Verilog HDL, RTL Design, Digital Electronics, Logic Design, FPGA Fundamentals</p>
              </div>
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <span className="font-bold text-slate-900 block mb-1">Programming & Tools</span>
                <p className="text-slate-600">C, Python, Data Structures, HTML, CSS, JavaScript, Git/GitHub, VS Code, PlatformIO</p>
              </div>
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <span className="font-bold text-slate-900 block mb-1">IoT & Cloud</span>
                <p className="text-slate-600">Blynk IoT, Firebase, Sensor Signal Conditioning, Microcontroller Firmware</p>
              </div>
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-widest text-slate-400 font-bold mb-2.5 sm:mb-3 flex items-center gap-1.5">
              <Award className="w-4 h-4 text-emerald-600" /> Certifications & Courses
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {certificationsData.map((c) => (
                <div key={c.id} className="p-2.5 rounded-lg border border-slate-200 bg-white">
                  <span className="font-bold text-slate-900 block">{c.title}</span>
                  <span className="text-slate-500 font-mono text-[11px]">{c.issuer} • {c.date}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
