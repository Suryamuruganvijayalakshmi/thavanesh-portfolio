import React from 'react';
import { Terminal } from 'lucide-react';
import { exploringTopicsData } from '../data/experience';

export const CurrentlyExploring: React.FC = () => {
  return (
    <section id="exploring" className="py-24 sm:py-32 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-slate-100">
          <div>
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-100 text-xs font-mono text-slate-600 uppercase tracking-wider mb-4">
              <Terminal className="w-3.5 h-3.5 text-emerald-600" />
              <span>Continuous Growth</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-brand-black tracking-tight font-display">
              Always Learning. Always Building.
            </h2>

            <p className="mt-3 text-slate-600 max-w-xl text-base">
              Actively exploring next-generation silicon design, advanced real-time operating systems, and hardware-level cybersecurity.
            </p>
          </div>

          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-slate-900 text-emerald-400 font-mono text-xs shadow-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>Active Research Queue [6 Tracks]</span>
          </div>
        </div>

        {/* Terminal / Oscilloscope Inspired Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {exploringTopicsData.map((topic, idx) => (
            <div
              key={idx}
              className="group bg-surface-50 rounded-3xl p-7 border border-slate-200/90 hover:border-slate-400/90 transition-all duration-300 hover:shadow-elevated flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-slate-200/60">
                  <span className="font-mono text-xs text-slate-400 font-bold">
                    TRACK_0{idx + 1}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-white text-emerald-700 text-[11px] font-mono border border-slate-200 font-medium">
                    {topic.progress}
                  </span>
                </div>

                <h3 className="mt-4 text-xl font-bold text-brand-black font-display tracking-tight group-hover:text-emerald-700 transition-colors">
                  {topic.title}
                </h3>

                <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                  {topic.description}
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-200/60">
                <div className="flex flex-wrap gap-1.5">
                  {topic.techTags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-md bg-white border border-slate-200 text-[11px] font-mono text-slate-700"
                    >
                      {tag}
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
