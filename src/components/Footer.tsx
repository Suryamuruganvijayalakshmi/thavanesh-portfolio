import React from 'react';
import { ArrowUp, Mail, Cpu } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-white border-t border-slate-200 py-16 text-slate-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Main Footer Row */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-12 border-b border-slate-100">
          <div>
            <div className="flex items-center space-x-2 text-brand-black font-extrabold text-2xl font-display tracking-tight">
              <span>THAVANESH D.</span>
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
            </div>
            <p className="mt-1 text-sm text-slate-500 font-medium">
              "Designed with curiosity. Built with engineering."
            </p>
            <p className="mt-2 text-xs font-mono text-slate-400">
              Aspiring Embedded Systems & VLSI Design Engineer
            </p>
          </div>

          {/* Socials & Back to Top */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <a
              href="https://github.com/YOUR_USERNAME"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-1.5 text-xs font-medium text-slate-600 hover:text-brand-black transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
              <span>GitHub</span>
            </a>

            <a
              href="https://linkedin.com/in/thavanesh-d"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-1.5 text-xs font-medium text-slate-600 hover:text-brand-black transition-colors"
            >
              <LinkedinIcon className="w-4 h-4 text-blue-600" />
              <span>LinkedIn</span>
            </a>

            <a
              href="mailto:thavanesh.d.ece@gmail.com"
              className="flex items-center space-x-1.5 text-xs font-medium text-slate-600 hover:text-brand-black transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span>Email</span>
            </a>

            <button
              onClick={scrollToTop}
              className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-full border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors shadow-sm ml-2"
              aria-label="Back to top of page"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Bottom Sub-row */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-slate-400 gap-4">
          <div className="flex items-center space-x-2">
            <Cpu className="w-3.5 h-3.5 text-emerald-600" />
            <span>K.S. Rangasamy College of Technology • ECE Dept • CGPA 9.3</span>
          </div>
          <div>
            <span>© {currentYear} THAVANESH D. All engineering rights reserved.</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
