import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Expertise } from './components/Expertise';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Education } from './components/Education';
import { Certifications } from './components/Certifications';
import { CurrentlyExploring } from './components/CurrentlyExploring';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';

export const App: React.FC = () => {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white text-brand-black flex flex-col font-sans selection:bg-brand-black selection:text-white">
      {/* Navigation */}
      <Navbar onOpenResume={() => setResumeOpen(true)} />

      {/* Main Content */}
      <main className="flex-1">
        {/* SECTION B — HERO */}
        <Hero onOpenResume={() => setResumeOpen(true)} />

        {/* SECTION C — ABOUT ME */}
        <About />

        {/* SECTION D — TECHNICAL EXPERTISE */}
        <Expertise />

        {/* SECTION E — FEATURED PROJECTS / SELECTED WORK */}
        <Projects />

        {/* SECTION F — EXPERIENCE */}
        <Experience />

        {/* SECTION G — EDUCATION */}
        <Education />

        {/* SECTION H — CERTIFICATIONS */}
        <Certifications />

        {/* SECTION I — CURRENTLY EXPLORING */}
        <CurrentlyExploring />

        {/* SECTION J — CONTACT */}
        <Contact />
      </main>

      {/* SECTION K — FOOTER */}
      <Footer />

      {/* Detailed Printable Resume Modal */}
      <ResumeModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
      />
    </div>
  );
};

export default App;
