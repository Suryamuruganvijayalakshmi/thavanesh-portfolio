import React, { useState } from 'react';
import { ArrowUpRight, Layers } from 'lucide-react';
import { projectsData } from '../data/projects';
import type { Project } from '../types';
import { ProjectGraphic } from './ProjectGraphic';
import { ProjectModal } from './ProjectModal';

export const Projects: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<string>('All');
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const filters = ['All', 'Embedded & IoT', 'Robotics & Hardware'];

  const filteredProjects =
    selectedFilter === 'All'
      ? projectsData
      : projectsData.filter((p) => p.category === selectedFilter);

  return (
    <section id="projects" className="py-16 sm:py-24 md:py-32 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header: Matching Image 2 (SELECTED WORK) */}
        <div className="text-center md:text-left mb-8 sm:mb-12">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-100 text-[11px] sm:text-xs font-mono text-slate-600 uppercase tracking-wider mb-3 sm:mb-4">
            <Layers className="w-3.5 h-3.5 text-emerald-600" />
            <span>Engineering Showcase</span>
          </div>
          
          <h2 className="text-2xl xs:text-3xl sm:text-5xl md:text-6xl font-extrabold text-brand-black tracking-tight font-display uppercase">
            SELECTED WORK
          </h2>
        </div>

        {/* Filter Bar & View All Work Button */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pb-6 sm:pb-8 mb-4 border-b border-slate-100">
          
          {/* Filter Pills - smooth mobile horizontal swipe */}
          <div className="flex items-center space-x-2 overflow-x-auto pb-2 sm:pb-0 scrollbar-none">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setSelectedFilter(filter)}
                className={`px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-all whitespace-nowrap flex-shrink-0 ${
                  selectedFilter === filter
                    ? 'bg-brand-black text-white shadow-sm'
                    : 'text-slate-600 hover:text-brand-black hover:bg-slate-100 bg-slate-50 sm:bg-transparent'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* Right Action: View All Work */}
          <button
            onClick={() => setSelectedFilter('All')}
            className="hidden sm:inline-flex items-center space-x-1.5 px-5 py-2 rounded-full border border-slate-200 text-xs sm:text-sm font-medium text-slate-700 hover:bg-slate-50 transition-all shadow-sm"
          >
            <span>View All Work</span>
            <ArrowUpRight className="w-4 h-4 text-slate-500" />
          </button>
        </div>

        {/* Projects Grid: 1 col on mobile, 2 cols on md+ */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-10">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => setActiveProject(project)}
              className="group cursor-pointer bg-white rounded-2xl sm:rounded-3xl border border-slate-200/90 overflow-hidden hover:border-slate-400/90 transition-all duration-300 hover:shadow-elevated flex flex-col justify-between"
            >
              {/* Card Image Area with Real Project Tag */}
              <div className="relative w-full h-48 xs:h-56 sm:h-72 md:h-80 bg-slate-900 overflow-hidden border-b border-slate-100">
                {/* Real Project Badge */}
                <div className="absolute top-3 left-3 sm:top-4 sm:left-4 z-20">
                  <span className="inline-flex items-center space-x-1 sm:space-x-1.5 px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full bg-white/95 backdrop-blur-md text-brand-black text-[10px] sm:text-xs font-semibold shadow-sm border border-slate-200">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span>{project.badge}</span>
                  </span>
                </div>

                {/* Project Number */}
                <div className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20">
                  <span className="px-2 py-0.5 rounded-md bg-black/60 backdrop-blur-md text-white font-mono text-[10px] sm:text-xs font-bold border border-white/10">
                    #{project.number}
                  </span>
                </div>

                {/* SVG Graphic with Subtle Hover Scale */}
                <div className="w-full h-full transform transition-transform duration-500 group-hover:scale-[1.03]">
                  <ProjectGraphic projectId={project.id} />
                </div>
              </div>

              {/* Card Content Footer */}
              <div className="p-4 sm:p-6 md:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] sm:text-xs font-mono text-emerald-600 font-semibold tracking-wider uppercase">
                      {project.category}
                    </span>
                    <span className="text-xs font-mono text-slate-400 group-hover:text-brand-black transition-colors flex items-center gap-1">
                      <span>Spec Sheet</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>

                  <h3 className="mt-1.5 sm:mt-2 text-lg sm:text-2xl font-bold text-brand-black font-display tracking-tight group-hover:text-emerald-700 transition-colors">
                    {project.title}
                  </h3>

                  <p className="mt-2 text-xs sm:text-sm text-slate-600 line-clamp-2 leading-relaxed">
                    {project.shortDesc}
                  </p>
                </div>

                {/* Technology Pill Tags */}
                <div className="mt-4 sm:mt-6 pt-3 sm:pt-5 border-t border-slate-100 flex flex-wrap gap-1.5 sm:gap-2 items-center">
                  {project.tags.slice(0, 4).map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full bg-slate-100 text-slate-700 text-[11px] sm:text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                  {project.tags.length > 4 && (
                    <span className="text-[10px] sm:text-[11px] font-mono text-slate-400 pl-1">
                      +{project.tags.length - 4} more
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Comprehensive 10-Point Technical Detail Modal */}
      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
};
