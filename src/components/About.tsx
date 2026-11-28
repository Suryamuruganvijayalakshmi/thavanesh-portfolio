import React from 'react';
import { Lightbulb, Wrench, RefreshCw, GraduationCap, Award, Compass, Microchip } from 'lucide-react';
import { educationData } from '../data/experience';

export const About: React.FC = () => {
  const principles = [
    {
      number: '01',
      title: 'THINK',
      tagline: 'Understanding systems from fundamentals.',
      description: 'Before laying down a line of C or drawing a PCB trace, I dissect the problem at the physical and algorithmic layer: signal timing, memory constraints, power budgeting, and clock dynamics.',
      icon: Lightbulb,
    },
    {
      number: '02',
      title: 'BUILD',
      tagline: 'Turning ideas into functioning hardware and software.',
      description: 'Bridging the abstract with physical silicon: writing deterministic firmware on ESP32 & ARM, designing multi-layer PCBs in KiCad, and integrating sensors into responsive, closed-loop electromechanical prototypes.',
      icon: Wrench,
    },
    {
      number: '03',
      title: 'IMPROVE',
      tagline: 'Testing, debugging, optimizing, and learning continuously.',
      description: 'Engineering lives in the oscilloscope traces and logic analyzer captures. I rigorously isolate edge cases, optimize execution cycles, minimize quiescent current, and refine hardware robustness iteratively.',
      icon: RefreshCw,
    },
  ];

  return (
    <section id="about" className="py-24 sm:py-32 bg-surface-50 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Tag & Heading */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-mono text-slate-600 uppercase tracking-wider mb-4 shadow-sm">
            <Compass className="w-3.5 h-3.5 text-emerald-600" />
            <span>Philosophy & Profile</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-brand-black tracking-tight font-display">
            Engineering Curiosity Into Reality.
          </h2>

          <p className="mt-6 text-base sm:text-lg text-slate-600 leading-relaxed">
            I am an Electronics and Communication Engineering student passionate about transforming technical concepts into practical systems. My interests span embedded firmware, connected devices, digital logic, PCB development, and robotics.
          </p>
        </div>

        {/* 3 Editorial Information Blocks: 01 THINK, 02 BUILD, 03 IMPROVE */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {principles.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.number}
                className="group relative bg-white rounded-3xl p-8 border border-slate-200/80 hover:border-slate-400/80 transition-all duration-300 shadow-sm hover:shadow-elevated flex flex-col justify-between"
              >
                <div>
                  {/* Top Bar with Number and Icon */}
                  <div className="flex items-center justify-between pb-6 border-b border-slate-100">
                    <span className="font-mono text-2xl font-bold text-slate-300 group-hover:text-brand-black transition-colors">
                      {item.number}
                    </span>
                    <div className="w-10 h-10 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-700 group-hover:bg-brand-black group-hover:text-white transition-all">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Title & Tagline */}
                  <h3 className="mt-6 text-2xl font-bold text-brand-black font-display tracking-tight">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm font-semibold text-emerald-600">
                    {item.tagline}
                  </p>

                  {/* Deep Description */}
                  <p className="mt-4 text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-slate-50 flex items-center text-xs font-mono text-slate-400">
                  <span>Engineered approach</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Academic Profile Highlight Banner */}
        <div className="mt-12 bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8">
              <div className="flex items-center space-x-2 text-xs font-mono text-slate-500 uppercase tracking-wider mb-2">
                <GraduationCap className="w-4 h-4 text-emerald-600" />
                <span>Academic Foundation</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-brand-black font-display">
                {educationData.degree}
              </h3>
              <p className="mt-2 text-base text-slate-600 font-medium">
                {educationData.institution}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {educationData.highlights.slice(0, 3).map((hl, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center px-3 py-1 rounded-full bg-slate-50 border border-slate-200 text-xs text-slate-600"
                  >
                    • {hl}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end justify-center p-6 bg-slate-50 rounded-2xl border border-slate-100">
              <div className="flex items-baseline space-x-2">
                <span className="text-5xl font-extrabold text-brand-black font-display">
                  {educationData.score}
                </span>
                <span className="text-sm font-bold text-emerald-600 font-mono">
                  / 10.0 {educationData.scoreLabel}
                </span>
              </div>
              <p className="mt-2 text-xs font-mono text-slate-500 flex items-center space-x-1.5">
                <Award className="w-3.5 h-3.5 text-amber-500" />
                <span>Consistently High Academic Record</span>
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
