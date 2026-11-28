import React from 'react';
import { Briefcase, Calendar, MapPin, CheckCircle, Cpu } from 'lucide-react';
import { experienceData } from '../data/experience';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 sm:py-32 bg-surface-50 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-mono text-slate-600 uppercase tracking-wider mb-4 shadow-sm">
            <Briefcase className="w-3.5 h-3.5 text-emerald-600" />
            <span>Industrial Experience</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-brand-black tracking-tight font-display">
            Where Learning Meets Engineering.
          </h2>

          <p className="mt-4 text-base sm:text-lg text-slate-600">
            Applying academic fundamentals to physical hardware, firmware debugging, and industrial IoT product design.
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="mt-16 max-w-4xl">
          {experienceData.map((exp, idx) => (
            <div
              key={idx}
              className="relative pl-8 sm:pl-10 pb-12 border-l-2 border-slate-200 last:border-transparent last:pb-0 group"
            >
              {/* Timeline Pin / Dot */}
              <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-white border-4 border-brand-black shadow-sm group-hover:scale-125 group-hover:border-emerald-600 transition-all" />

              {/* Experience Card */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm hover:shadow-elevated hover:border-slate-300 transition-all">
                
                {/* Header Info */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 border-b border-slate-100">
                  <div>
                    <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-mono font-medium mb-2 border border-emerald-200/60">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      <span>{exp.status}</span>
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-brand-black font-display">
                      {exp.role}
                    </h3>
                    <p className="text-base font-semibold text-slate-700 mt-0.5">
                      {exp.company}
                    </p>
                  </div>

                  <div className="flex flex-col sm:items-end text-xs font-mono text-slate-500 space-y-1">
                    <span className="flex items-center space-x-1.5">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      <span>{exp.duration}</span>
                    </span>
                    <span className="flex items-center space-x-1.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      <span>{exp.location}</span>
                    </span>
                  </div>
                </div>

                {/* Scope & Responsibilities */}
                <div className="mt-6 space-y-3">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400">
                    Key Engineering Focus
                  </h4>
                  <ul className="space-y-2.5">
                    {exp.description.map((item, i) => (
                      <li key={i} className="flex items-start space-x-3 text-sm text-slate-600 leading-relaxed">
                        <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technologies Used */}
                <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap gap-2 items-center">
                  <span className="text-xs font-mono text-slate-400 mr-1 flex items-center gap-1">
                    <Cpu className="w-3.5 h-3.5" /> Stack:
                  </span>
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full bg-slate-50 border border-slate-200 text-xs font-medium text-slate-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
