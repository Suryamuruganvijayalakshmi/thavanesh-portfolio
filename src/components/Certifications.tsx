import React from 'react';
import { Award, ExternalLink, CheckCircle } from 'lucide-react';
import { certificationsData } from '../data/experience';

export const Certifications: React.FC = () => {
  return (
    <section id="certifications" className="py-24 sm:py-32 bg-surface-50 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-mono text-slate-600 uppercase tracking-wider mb-4 shadow-sm">
            <Award className="w-3.5 h-3.5 text-emerald-600" />
            <span>Professional Verification</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-brand-black tracking-tight font-display">
            Certifications & Training.
          </h2>

          <p className="mt-4 text-base sm:text-lg text-slate-600">
            Specialized engineering courses and foundational certifications across embedded systems, VLSI HDL, and PCB development.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {certificationsData.map((cert) => (
            <div
              key={cert.id}
              className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm hover:shadow-elevated hover:border-slate-300 transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                  <span className="text-xs font-mono text-emerald-600 font-semibold uppercase tracking-wider">
                    {cert.issuer}
                  </span>
                  <span className="text-xs font-mono text-slate-400">
                    {cert.date}
                  </span>
                </div>

                <h3 className="mt-4 text-xl font-bold text-brand-black font-display tracking-tight group-hover:text-emerald-700 transition-colors">
                  {cert.title}
                </h3>

                <div className="mt-5 space-y-2">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block">
                    Core Competencies Acquired:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {cert.skillsAcquired.map((skill, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-slate-50 border border-slate-200 text-xs text-slate-700 font-medium"
                      >
                        <CheckCircle className="w-3 h-3 text-emerald-500" />
                        <span>{skill}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-5 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs font-mono text-slate-400">
                  Credential Verification
                </span>
                <span className="inline-flex items-center space-x-1 text-xs font-mono text-slate-500 group-hover:text-brand-black transition-colors">
                  <span>[Record on file]</span>
                  <ExternalLink className="w-3 h-3" />
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
