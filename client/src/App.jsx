import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import EducationCertsSection from './components/EducationCertsSection';
import ContactSection from './components/ContactSection';
import SmileyChat from './components/SmileyChat';
import ResumeModal from './components/ResumeModal';
import AdminPortal from './components/AdminPortal';
import { fallbackPortfolio } from './data/fallbackPortfolio';

export default function App() {
  const isAdminRoute =
    typeof window !== 'undefined' &&
    /^\/admin\/?$/i.test(window.location.pathname);

  const [portfolio, setPortfolio] = useState(fallbackPortfolio);
  const [smileyOpen, setSmileyOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    if (isAdminRoute) return;
    let active = true;
    async function loadPortfolio() {
      try {
        const res = await fetch('/api/portfolio');
        if (!res.ok) return;
        const payload = await res.json();
        if (active && payload?.data) {
          setPortfolio(payload.data);
        }
      } catch {
        // Keep fallback portfolio content if backend is unavailable
      }
    }
    loadPortfolio();
    return () => {
      active = false;
    };
  }, [isAdminRoute]);

  if (isAdminRoute) {
    return <AdminPortal ownerName={portfolio.owner.name} />;
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#FAFAFA] text-[#111827]">
      <Navbar
        ownerName={portfolio.owner.name}
        onOpenSmiley={() => setSmileyOpen((prev) => !prev)}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main className="flex-1">
        <Hero portfolio={portfolio} />
        <AboutSection portfolio={portfolio} />
        <SkillsSection skills={portfolio.skills} />
        <ProjectsSection projects={portfolio.projects} />
        <EducationCertsSection
          education={portfolio.education}
          certifications={portfolio.certifications}
        />
        <ContactSection owner={portfolio.owner} />
      </main>

      <footer className="border-t border-[#E5E7EB] bg-white py-8">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-4 text-xs text-gray-500 sm:flex-row sm:px-6">
          <p>
            &copy; {new Date().getFullYear()} {portfolio.owner.name}. Built with MERN Stack &amp;
            Smiley AI.
          </p>
          <p className="font-mono text-[11px] text-gray-400">
            Bangalore, India
          </p>
        </div>
      </footer>

      <SmileyChat isOpen={smileyOpen} onToggle={() => setSmileyOpen((prev) => !prev)} />
      <ResumeModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
        portfolio={portfolio}
      />
    </div>
  );
}
