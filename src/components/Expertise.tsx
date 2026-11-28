import React, { useState } from 'react';
import { Cpu, Terminal, Binary, CircuitBoard, Cloud, Layers, CheckCircle2 } from 'lucide-react';
import { skillsData } from '../data/skills';

export const Expertise: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  const categories = ['ALL', ...skillsData.map((s) => s.category)];

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'EMBEDDED SYSTEMS':
        return Cpu;
      case 'PROGRAMMING':
        return Terminal;
      case 'VLSI & DIGITAL DESIGN':
        return Binary;
      case 'HARDWARE DESIGN':
        return CircuitBoard;
      case 'IOT & DEVELOPMENT':
        return Cloud;
      default:
        return Layers;
    }
  };

  const filteredCategories =
    selectedCategory === 'ALL'
      ? skillsData
      : skillsData.filter((c) => c.category === selectedCategory);

  return (
    <section id="expertise" className="py-24 sm:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-slate-100">
          <div>
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-100 text-xs font-mono text-slate-600 uppercase tracking-wider mb-4">
              <Cpu className="w-3.5 h-3.5 text-emerald-600" />
              <span>Technical Competencies</span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-brand-black tracking-tight font-display">
              Technical Expertise.
            </h2>
            
            <p className="mt-3 text-slate-600 max-w-xl text-base">
              A comprehensive toolkit spanning silicon-level hardware description, microcontroller firmware, custom PCB layout, and cloud telemetry.
            </p>
          </div>

          {/* Quick Stats / Info */}
          <div className="flex items-center space-x-6 text-xs font-mono text-slate-500">
            <div>
              <span className="block text-xl font-bold text-brand-black font-display">25+</span>
              <span>Core Tools & Stacks</span>
            </div>
            <div className="h-8 w-px bg-slate-200" />
            <div>
              <span className="block text-xl font-bold text-emerald-600 font-display">Zero</span>
              <span>Fake Percentages</span>
            </div>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="mt-8 flex items-center space-x-2 overflow-x-auto pb-4 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? 'bg-brand-black text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-brand-black'
              }`}
            >
              {cat === 'ALL' ? 'All Domains [5]' : cat}
            </button>
          ))}
        </div>

        {/* Skill Category Cards Grid */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredCategories.map((group) => {
            const Icon = getCategoryIcon(group.category);
            return (
              <div
                key={group.category}
                className="bg-surface-50 border border-slate-200/80 rounded-3xl p-8 hover:border-slate-300 transition-all hover:shadow-elevated group"
              >
                {/* Header */}
                <div className="flex items-start justify-between pb-6 border-b border-slate-200/60">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200 flex items-center justify-center text-slate-800 shadow-sm group-hover:bg-brand-black group-hover:text-white transition-all">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-brand-black font-display tracking-tight">
                        {group.category}
                      </h3>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {group.subtitle}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-slate-400">
                    {group.skills.length} Skills
                  </span>
                </div>

                {/* Skills Chips Grid */}
                <div className="mt-6 flex flex-wrap gap-2.5">
                  {group.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className={`inline-flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-medium transition-all ${
                        skill.highlight
                          ? 'bg-white border border-emerald-500/40 text-slate-900 shadow-sm hover:border-emerald-500'
                          : 'bg-white border border-slate-200 text-slate-700 hover:border-slate-400'
                      }`}
                    >
                      {skill.highlight ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                      ) : (
                        <span className="w-1.5 h-1.5 rounded-full bg-slate-300 flex-shrink-0" />
                      )}
                      <span className="font-semibold">{skill.name}</span>
                      <span className="text-[10px] font-mono text-slate-400 border-l border-slate-200 pl-2">
                        {skill.tag}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
