import React, { useState } from 'react';
import { ArrowUpRight, Mail, FileText, Cpu, Radio, Sparkles, Check } from 'lucide-react';
import portraitImg from '../assets/thavanesh.png';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

interface HeroProps {
  onOpenResume?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText('thavanesh.d.ece@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  return (
    <section
      id="home"
      className="relative min-h-[92vh] sm:min-h-screen pt-20 sm:pt-24 md:pt-28 pb-10 sm:pb-12 flex flex-col justify-between overflow-hidden bg-white select-none"
    >
      {/* Subtle background tech ambient lines */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.035] bg-circuit-grid" />
      
      {/* Top Banner / Giant Typography Container */}
      <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-8 pt-2 sm:pt-6 text-center z-10">
        {/* Massive Outlined + Filled Name Header (Exact match to DYMAS ALFIN reference) */}
        <h1 className="font-display font-extrabold uppercase tracking-tight text-[11vw] xs:text-[10vw] sm:text-[9.5vw] md:text-[8.5vw] lg:text-[110px] leading-[0.92] flex flex-wrap items-center justify-center gap-x-2 xs:gap-x-3 sm:gap-x-6 select-none">
          <span className="stroke-text tracking-tight transition-transform duration-500 hover:scale-[1.01]">
            THAVANESH
          </span>
          <span className="text-brand-black tracking-tight">
            D.
          </span>
        </h1>
      </div>

      {/* Hero Center Grid: Left Description, Center Portrait, Right Social Stack */}
      <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-8 mt-2 sm:mt-0 flex-1 grid grid-cols-1 md:grid-cols-12 items-end z-20 gap-y-8 md:gap-y-0">
        
        {/* LEFT COLUMN: Role, Description, and CTA Button */}
        <div className="order-2 md:order-1 md:col-span-4 pb-4 md:pb-16 text-left">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-[11px] sm:text-xs font-mono uppercase tracking-wider mb-3 sm:mb-4 border border-slate-200/60">
            <Cpu className="w-3.5 h-3.5 text-emerald-600" />
            <span>ECE • CGPA 9.3</span>
          </div>

          <h2 className="text-xl xs:text-2xl sm:text-3xl font-bold text-brand-black tracking-tight font-display">
            Electronics & Communication Engineer
          </h2>

          <p className="mt-2.5 sm:mt-3 text-sm sm:text-base text-slate-600 leading-relaxed max-w-sm">
            Building intelligence beyond the circuit. I design and build intelligent systems at the intersection of embedded engineering, electronics, robotics, and connected technologies.
          </p>

          <div className="mt-5 sm:mt-6 flex flex-col xs:flex-row items-stretch xs:items-center gap-2.5 sm:gap-3">
            <a
              href="#projects"
              className="inline-flex items-center justify-center space-x-2 px-6 py-3 rounded-full bg-brand-black text-white text-xs sm:text-sm font-medium hover:bg-slate-800 transition-all shadow-md hover:shadow-lg active:scale-95 group"
            >
              <span>Explore My Work</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <button
              onClick={onOpenResume}
              className="inline-flex items-center justify-center space-x-1.5 px-4 py-3 rounded-full bg-white border border-slate-200 text-slate-700 text-xs sm:text-sm font-medium hover:bg-slate-50 transition-all shadow-sm hover:border-slate-300"
            >
              <FileText className="w-4 h-4 text-slate-500" />
              <span>Resume</span>
            </button>
          </div>

          {/* Micro status ticker */}
          <div className="mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-slate-100 flex items-center space-x-2.5 text-[11px] sm:text-xs text-slate-500 font-mono">
            <span className="flex h-2 w-2 relative flex-shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="truncate">Focus: Embedded Firmware • VLSI & RTL • Robotics</span>
          </div>
        </div>

        {/* CENTER COLUMN: Clean Portrait seamlessly blending into white background */}
        <div className="order-1 md:order-2 md:col-span-4 flex justify-center items-end relative overflow-visible pt-2 md:pt-0">
          
          {/* Subtle halo glow behind portrait */}
          <div className="absolute -bottom-8 w-60 h-60 sm:w-80 sm:h-80 bg-slate-100 rounded-full blur-2xl -z-10 pointer-events-none opacity-80" />

          {/* Floating technical tag #1 - Hidden on small mobile to prevent clutter */}
          <div className="hidden sm:flex absolute left-0 top-1/4 items-center space-x-2 px-3 py-1.5 rounded-full bg-white/95 border border-slate-200 shadow-pill text-xs font-mono text-slate-700 backdrop-blur-md animate-pulse">
            <Radio className="w-3.5 h-3.5 text-emerald-500" />
            <span>ESP32 • 240MHz</span>
          </div>

          {/* Floating technical tag #2 */}
          <div className="hidden sm:flex absolute right-0 top-1/3 items-center space-x-2 px-3 py-1.5 rounded-full bg-white/95 border border-slate-200 shadow-pill text-xs font-mono text-slate-700 backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>Verilog HDL</span>
          </div>

          {/* The High-Resolution Portrait Photo - responsive width */}
          <div className="relative w-52 xs:w-60 sm:w-72 md:w-80 lg:w-96 max-w-full">
            <img
              src={portraitImg}
              alt="Thavanesh D - Electronics and Communication Engineer"
              className="w-full h-auto object-contain mx-auto drop-shadow-sm select-none pointer-events-none transform transition-transform duration-700 hover:scale-[1.02]"
              loading="eager"
            />
          </div>
        </div>

        {/* RIGHT COLUMN: Social Links (2x2 grid on mobile, vertical stack on desktop) */}
        <div className="order-3 md:order-3 md:col-span-4 pb-4 md:pb-16 flex flex-col md:items-end justify-end">
          <div className="w-full md:w-auto flex flex-col space-y-2">
            <span className="text-[11px] font-mono uppercase tracking-widest text-slate-400 mb-1 text-left md:text-right block">
              Connect / Profiles
            </span>

            {/* Responsive grid on mobile, vertical stack on md+ */}
            <div className="grid grid-cols-2 sm:grid-cols-2 md:flex md:flex-col gap-2 w-full md:w-auto">
              
              {/* GitHub */}
              <a
                href="https://github.com/YOUR_USERNAME"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between space-x-2 px-3.5 py-2.5 rounded-full bg-white border border-slate-200 hover:border-slate-400 hover:bg-slate-50 transition-all shadow-sm text-slate-700 hover:text-brand-black text-xs font-medium"
              >
                <span className="order-2 md:order-1">GitHub</span>
                <GithubIcon className="w-4 h-4 order-1 md:order-2 text-slate-500 group-hover:text-brand-black transition-colors flex-shrink-0" />
              </a>

              {/* LinkedIn */}
              <a
                href="https://linkedin.com/in/thavanesh-d"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between space-x-2 px-3.5 py-2.5 rounded-full bg-white border border-slate-200 hover:border-slate-400 hover:bg-slate-50 transition-all shadow-sm text-slate-700 hover:text-brand-black text-xs font-medium"
              >
                <span className="order-2 md:order-1">LinkedIn</span>
                <LinkedinIcon className="w-4 h-4 order-1 md:order-2 text-blue-600 transition-colors flex-shrink-0" />
              </a>

              {/* Email with copy confirmation */}
              <button
                onClick={handleCopyEmail}
                className="group flex items-center justify-between space-x-2 px-3.5 py-2.5 rounded-full bg-white border border-slate-200 hover:border-slate-400 hover:bg-slate-50 transition-all shadow-sm text-slate-700 hover:text-brand-black text-xs font-medium text-left"
                title="Click to copy email address"
              >
                <span className="order-2 md:order-1 truncate">
                  {copiedEmail ? 'Copied!' : 'Email'}
                </span>
                {copiedEmail ? (
                  <Check className="w-4 h-4 order-1 md:order-2 text-emerald-600 flex-shrink-0" />
                ) : (
                  <Mail className="w-4 h-4 order-1 md:order-2 text-slate-500 group-hover:text-brand-black transition-colors flex-shrink-0" />
                )}
              </button>

              {/* Resume / Credential */}
              <button
                onClick={onOpenResume}
                className="group flex items-center justify-between space-x-2 px-3.5 py-2.5 rounded-full bg-white border border-slate-200 hover:border-slate-400 hover:bg-slate-50 transition-all shadow-sm text-slate-700 hover:text-brand-black text-xs font-medium text-left"
              >
                <span className="order-2 md:order-1">Curriculum Vitae</span>
                <FileText className="w-4 h-4 order-1 md:order-2 text-slate-500 group-hover:text-brand-black transition-colors flex-shrink-0" />
              </button>
            </div>
          </div>

          <div className="mt-4 sm:mt-6 text-left md:text-right font-mono text-[11px] text-slate-400">
            <span>Coimbatore, Tamil Nadu, India</span>
          </div>
        </div>

      </div>

      {/* Bottom Scroll Prompt */}
      <div className="w-full flex justify-center items-center pt-2">
        <a
          href="#about"
          className="inline-flex flex-col items-center text-slate-400 hover:text-slate-700 transition-colors group"
          aria-label="Scroll to about section"
        >
          <span className="text-[10px] font-mono uppercase tracking-widest mb-1 group-hover:translate-y-0.5 transition-transform">
            Scroll to Explore
          </span>
          <div className="w-5 h-7 sm:h-8 border-2 border-slate-300 rounded-full flex justify-center pt-1 group-hover:border-slate-600 transition-colors">
            <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce group-hover:bg-slate-800" />
          </div>
        </a>
      </div>
    </section>
  );
};
