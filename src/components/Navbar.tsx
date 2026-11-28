import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, FileDown, Cpu } from 'lucide-react';

interface NavbarProps {
  onOpenResume?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume }) => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = ['home', 'about', 'expertise', 'projects', 'experience', 'education', 'contact'];
      const scrollPosition = window.scrollY + 180;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Work', count: '6', href: '#projects' },
    { name: 'Expertise', count: '5', href: '#expertise' },
    { name: 'Experience', count: '1', href: '#experience' },
    { name: 'Education', count: '9.3', href: '#education' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 py-4 px-4 sm:px-8 ${
          scrolled
            ? 'bg-white/90 backdrop-blur-md border-b border-slate-100 shadow-sm'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Left: Availability Pill Badge or Brand (matches reference visual) */}
          <div className="flex items-center space-x-3">
            <a
              href="#home"
              className="inline-flex items-center space-x-2.5 px-3.5 py-1.5 rounded-full bg-white border border-slate-200/80 shadow-pill hover:border-slate-300 transition-all group"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span className="text-xs font-medium text-slate-700 tracking-tight flex items-center gap-1.5">
                Available for New Project
                <span className="hidden lg:inline text-slate-400 font-normal">| Embedded & VLSI</span>
              </span>
            </a>
          </div>

          {/* Center Navigation Links (with count brackets like Work [6], Experience [1]) */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2 bg-white/80 border border-slate-200/60 rounded-full px-4 py-1.5 shadow-pill backdrop-blur-sm">
            {navLinks.map((item) => {
              const isActive = activeSection === item.href.replace('#', '');
              return (
                <a
                  key={item.name}
                  href={item.href}
                  className={`text-[13px] font-medium px-3 py-1 rounded-full transition-colors flex items-center space-x-1 ${
                    isActive
                      ? 'text-brand-black bg-slate-100'
                      : 'text-slate-600 hover:text-brand-black hover:bg-slate-50'
                  }`}
                >
                  <span>{item.name}</span>
                  {item.count && (
                    <span className="text-[11px] font-mono text-slate-400">[{item.count}]</span>
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Action Buttons */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            {/* Resume button */}
            <a
              href="#about"
              onClick={(e) => {
                if (onOpenResume) {
                  e.preventDefault();
                  onOpenResume();
                }
              }}
              className="hidden sm:inline-flex items-center space-x-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200/80 rounded-full hover:bg-slate-50 transition-all shadow-sm"
              title="Download Thavanesh's CV / Resume"
            >
              <FileDown className="w-3.5 h-3.5 text-slate-500" />
              <span>Resume</span>
            </a>

            {/* Solid Black Pill Button: "Let's Talk ↗" (matches reference) */}
            <a
              href="#contact"
              className="inline-flex items-center space-x-1.5 px-4 sm:px-5 py-2 rounded-full bg-brand-black text-white text-xs sm:text-sm font-medium hover:bg-slate-800 transition-all shadow-sm active:scale-95 group"
            >
              <span>Let's Talk</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            {/* Mobile Hamburger toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-full border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 md:hidden bg-white/95 backdrop-blur-xl flex flex-col pt-24 px-6 pb-8 transition-all">
          <div className="flex flex-col space-y-4">
            <div className="text-xs font-mono uppercase tracking-widest text-slate-400 pb-2 border-b border-slate-100">
              Navigation
            </div>
            {navLinks.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between text-xl font-medium text-brand-black py-2 hover:text-emerald-600 transition-colors"
              >
                <span>{item.name}</span>
                {item.count && (
                  <span className="text-sm font-mono text-slate-400">[{item.count}]</span>
                )}
              </a>
            ))}
            
            <div className="pt-6 border-t border-slate-100 flex flex-col space-y-3">
              <a
                href="#about"
                onClick={() => {
                  setMobileMenuOpen(false);
                  if (onOpenResume) onOpenResume();
                }}
                className="w-full flex items-center justify-center space-x-2 py-3 rounded-full border border-slate-200 text-slate-800 font-medium text-sm hover:bg-slate-50 transition-colors"
              >
                <FileDown className="w-4 h-4" />
                <span>View / Download Resume</span>
              </a>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center space-x-2 py-3 rounded-full bg-brand-black text-white font-medium text-sm hover:bg-slate-800 transition-colors"
              >
                <span>Let's Talk</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            <div className="pt-8 text-center text-xs text-slate-400 font-mono flex items-center justify-center gap-2">
              <Cpu className="w-3.5 h-3.5 text-emerald-500" />
              <span>THAVANESH D. • ECE STUDENT</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
