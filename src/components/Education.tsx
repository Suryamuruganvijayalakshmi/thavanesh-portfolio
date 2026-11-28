import React from 'react';
import { GraduationCap, Award, BookOpen, MapPin, Calendar } from 'lucide-react';
import { educationData } from '../data/experience';

export const Education: React.FC = () => {
  const coreCoursework = [
    'Microprocessors & Microcontrollers (8051, ARM, ESP32)',
    'Digital Electronics & Logic Design',
    'VLSI Design & Hardware Description Languages',
    'Signals and Systems & DSP',
    'Linear Integrated Circuits & Op-Amps',
    'Computer Communication Networks',
    'Sensors, Actuators & Signal Conditioning',
    'Control Systems & Feedback Stabilization'
  ];

  return (
    <section id="education" className="py-24 sm:py-32 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-100 text-xs font-mono text-slate-600 uppercase tracking-wider mb-4">
            <GraduationCap className="w-3.5 h-3.5 text-emerald-600" />
            <span>Academic Background</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-brand-black tracking-tight font-display">
            Education & Academic Rigor.
          </h2>

          <p className="mt-4 text-base sm:text-lg text-slate-600">
            A solid grounding in electronics, communication theory, digital circuits, and embedded systems architecture.
          </p>
        </div>

        {/* Academic Card */}
        <div className="mt-16 bg-surface-50 border border-slate-200 rounded-3xl p-8 sm:p-12 shadow-sm hover:shadow-elevated transition-shadow">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            
            {/* Degree & Institution */}
            <div className="lg:col-span-8 space-y-6">
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-emerald-600 font-bold">
                  Undergraduate Degree
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-brand-black font-display mt-1">
                  {educationData.degree}
                </h3>
                <p className="text-lg font-semibold text-slate-700 mt-2">
                  {educationData.institution}
                </p>

                <div className="mt-3 flex flex-wrap gap-4 text-xs font-mono text-slate-500">
                  <span className="flex items-center space-x-1">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    <span>{educationData.duration}</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    <span>Tiruchengode, Tamil Nadu, India</span>
                  </span>
                </div>
              </div>

              {/* Highlights */}
              <div className="pt-4 space-y-2.5">
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400">
                  Academic Focus & Distinctions
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {educationData.highlights.map((h, i) => (
                    <div
                      key={i}
                      className="p-3.5 rounded-2xl bg-white border border-slate-200/80 text-xs text-slate-700 flex items-start space-x-2.5"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 flex-shrink-0 mt-1.5" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Core Coursework */}
              <div className="pt-4">
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-slate-500" /> Core Coursework
                </h4>
                <div className="flex flex-wrap gap-2">
                  {coreCoursework.map((course, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-medium text-slate-700"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* CGPA Badge Side Card */}
            <div className="lg:col-span-4 flex flex-col justify-between p-8 bg-white rounded-2xl border border-slate-200 shadow-sm text-center">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-slate-400 block mb-2">
                  Academic Metric
                </span>
                <div className="text-6xl sm:text-7xl font-extrabold text-brand-black font-display tracking-tight">
                  {educationData.score}
                </div>
                <div className="text-sm font-mono font-bold text-emerald-600 mt-2">
                  Cumulative GPA / 10.0
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100 text-left space-y-3">
                <div className="flex items-center space-x-2 text-xs font-mono text-slate-600">
                  <Award className="w-4 h-4 text-amber-500 flex-shrink-0" />
                  <span>Distinction Standing</span>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Reflects consistent theoretical understanding and rigorous laboratory problem-solving performance across semesters.
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
