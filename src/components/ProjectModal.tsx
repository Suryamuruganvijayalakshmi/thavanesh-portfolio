import React, { useEffect } from 'react';
import { X, ExternalLink, Cpu, Layers, Wrench, AlertTriangle, CheckCircle, Sparkles } from 'lucide-react';
import type { Project } from '../types';
import { ProjectGraphic } from './ProjectGraphic';
import { GithubIcon } from './SocialIcons';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-2 xs:p-3 sm:p-6 md:p-10 animate-in fade-in duration-200">
      
      {/* Modal Container */}
      <div 
        className="relative w-full max-w-4xl bg-white rounded-2xl sm:rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-auto max-h-[94vh] sm:max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Sticky Header */}
        <div className="sticky top-0 z-30 bg-white/95 backdrop-blur-md px-4 sm:px-8 py-3.5 sm:py-5 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center space-x-2 sm:space-x-3">
            <span className="font-mono text-[10px] sm:text-xs font-bold text-slate-500 bg-slate-100 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded">
              #{project.number}
            </span>
            <span className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-emerald-50 text-emerald-700 text-[11px] sm:text-xs font-semibold border border-emerald-200/80">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>{project.badge}</span>
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 sm:p-2 rounded-full text-slate-500 hover:text-brand-black hover:bg-slate-100 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content Body */}
        <div className="overflow-y-auto p-4 sm:p-8 space-y-6 sm:space-y-8 divide-y divide-slate-100">
          
          {/* 1. Hero Block: Title, Category & Graphic */}
          <div className="space-y-3 sm:space-y-4">
            <div className="text-[11px] sm:text-xs font-mono uppercase tracking-wider text-emerald-600 font-bold">
              {project.category}
            </div>
            <h2 className="text-xl xs:text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand-black font-display tracking-tight">
              {project.title}
            </h2>
            <p className="text-xs sm:text-base text-slate-600 leading-relaxed">
              {project.shortDesc}
            </p>

            {/* Graphic Showcase */}
            <div className="w-full h-48 xs:h-56 sm:h-72 md:h-80 rounded-xl sm:rounded-2xl overflow-hidden border border-slate-200 shadow-inner mt-3 sm:mt-4">
              <ProjectGraphic projectId={project.id} />
            </div>

            {/* Quick Tech Tag Badges */}
            <div className="flex flex-wrap gap-1.5 sm:gap-2 pt-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full bg-slate-100 text-slate-800 text-[11px] sm:text-xs font-mono font-medium border border-slate-200"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* 2. Problem Statement & Proposed Solution */}
          <div className="pt-5 sm:pt-6 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            <div className="p-4 sm:p-6 rounded-xl sm:rounded-2xl bg-slate-50 border border-slate-200/80">
              <div className="flex items-center space-x-2 text-[11px] sm:text-xs font-mono uppercase tracking-wider text-slate-500 font-bold mb-2 sm:mb-3">
                <AlertTriangle className="w-4 h-4 text-amber-500" />
                <span>1. Problem Statement</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {project.problemStatement}
              </p>
            </div>

            <div className="p-4 sm:p-6 rounded-xl sm:rounded-2xl bg-emerald-50/50 border border-emerald-200/60">
              <div className="flex items-center space-x-2 text-[11px] sm:text-xs font-mono uppercase tracking-wider text-emerald-700 font-bold mb-2 sm:mb-3">
                <Sparkles className="w-4 h-4 text-emerald-600" />
                <span>2. Proposed Solution</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {project.proposedSolution}
              </p>
            </div>
          </div>

          {/* 3. System Architecture */}
          <div className="pt-5 sm:pt-6 space-y-3 sm:space-y-4">
            <div className="flex items-center space-x-2 text-[11px] sm:text-xs font-mono uppercase tracking-wider text-slate-500 font-bold">
              <Layers className="w-4 h-4 text-emerald-600" />
              <span>3. System Architecture & Data Flow</span>
            </div>
            
            <p className="text-xs sm:text-sm text-slate-700">
              {project.systemArchitecture.overview}
            </p>

            {/* Architecture Blocks List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 mt-2 sm:mt-3">
              {project.systemArchitecture.blocks.map((block, idx) => (
                <div
                  key={idx}
                  className="flex items-start space-x-2.5 p-3 rounded-lg sm:rounded-xl bg-white border border-slate-200 text-xs text-slate-800"
                >
                  <span className="w-5 h-5 rounded-md bg-slate-100 text-slate-700 flex items-center justify-center font-mono font-bold flex-shrink-0 text-[10px]">
                    0{idx + 1}
                  </span>
                  <span>{block}</span>
                </div>
              ))}
            </div>

            {/* Data Flow Bar */}
            <div className="p-3.5 sm:p-4 rounded-xl bg-slate-900 text-emerald-400 font-mono text-[11px] sm:text-xs overflow-x-auto">
              <span className="text-slate-400 block mb-1 font-sans text-[10px] sm:text-[11px] uppercase tracking-wider">
                Telemetry Pipeline / Signal Flow:
              </span>
              <code>{project.systemArchitecture.dataFlow}</code>
            </div>
          </div>

          {/* 4 & 5. Hardware Components & Software Technologies */}
          <div className="pt-5 sm:pt-6 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            
            {/* Hardware Bill of Materials */}
            <div className="space-y-2.5 sm:space-y-3">
              <div className="flex items-center space-x-2 text-[11px] sm:text-xs font-mono uppercase tracking-wider text-slate-500 font-bold">
                <Cpu className="w-4 h-4 text-emerald-600" />
                <span>4. Hardware Components</span>
              </div>
              <div className="space-y-2">
                {project.hardwareComponents.map((comp, idx) => (
                  <div key={idx} className="p-2.5 sm:p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-xs">
                    <span className="font-bold text-slate-900 block">{comp.name}</span>
                    <span className="text-slate-500 text-[11px] sm:text-xs">{comp.role}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Software Technologies */}
            <div className="space-y-2.5 sm:space-y-3">
              <div className="flex items-center space-x-2 text-[11px] sm:text-xs font-mono uppercase tracking-wider text-slate-500 font-bold">
                <Wrench className="w-4 h-4 text-emerald-600" />
                <span>5. Software Stack & Algorithms</span>
              </div>
              <div className="flex flex-col gap-2">
                {project.softwareTechnologies.map((tech, idx) => (
                  <div
                    key={idx}
                    className="flex items-center space-x-2.5 p-2.5 sm:p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-xs text-slate-800 font-medium"
                  >
                    <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                    <span>{tech}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* 6. Working Principle */}
          <div className="pt-5 sm:pt-6 space-y-2">
            <div className="text-[11px] sm:text-xs font-mono uppercase tracking-wider text-slate-500 font-bold">
              6. Working Principle
            </div>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-slate-50 border border-slate-200">
              {project.workingPrinciple}
            </p>
          </div>

          {/* 7. Development Challenges */}
          <div className="pt-5 sm:pt-6 space-y-2">
            <div className="text-[11px] sm:text-xs font-mono uppercase tracking-wider text-slate-500 font-bold">
              7. Development Challenges & Solutions
            </div>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-amber-50/50 border border-amber-200/70">
              {project.developmentChallenges}
            </p>
          </div>

          {/* 8. Results & Current Status */}
          <div className="pt-5 sm:pt-6 space-y-2">
            <div className="text-[11px] sm:text-xs font-mono uppercase tracking-wider text-slate-500 font-bold">
              8. Results & Current Status
            </div>
            <div className="p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-emerald-50/60 border border-emerald-200 text-xs sm:text-sm text-slate-800 font-medium flex items-start space-x-2.5 sm:space-x-3">
              <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
              <span>{project.resultsStatus}</span>
            </div>
          </div>

          {/* 9. Circuit Highlights */}
          <div className="pt-5 sm:pt-6 space-y-2">
            <div className="text-[11px] sm:text-xs font-mono uppercase tracking-wider text-slate-500 font-bold">
              9. Circuit & Electrical Highlights
            </div>
            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              {project.circuitHighlights.map((hl, idx) => (
                <span
                  key={idx}
                  className="px-2.5 sm:px-3 py-1 rounded-lg sm:rounded-xl bg-slate-100 text-slate-700 text-[11px] sm:text-xs font-mono border border-slate-200"
                >
                  ⚡ {hl}
                </span>
              ))}
            </div>
          </div>

          {/* 10. Repository Link */}
          <div className="pt-5 sm:pt-6 pb-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4">
            <div className="text-[11px] sm:text-xs text-slate-500 font-mono text-center sm:text-left">
              Repository & Design Artifacts
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-2 sm:space-y-0 sm:space-x-3">
              {project.hasGithub ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center space-x-2 px-5 py-2.5 rounded-full bg-brand-black text-white text-xs font-medium hover:bg-slate-800 transition-all shadow-sm"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>View Repository</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              ) : (
                <div className="inline-flex items-center justify-center space-x-2 px-3.5 py-2 rounded-full bg-slate-100 text-slate-600 text-[11px] sm:text-xs font-mono border border-slate-200">
                  <GithubIcon className="w-4 h-4 text-slate-400" />
                  <span>Source Repo: [Protected]</span>
                </div>
              )}

              <button
                onClick={onClose}
                className="px-5 py-2.5 rounded-full border border-slate-200 text-slate-700 text-xs font-medium hover:bg-slate-50 transition-colors"
              >
                Close Modal
              </button>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
