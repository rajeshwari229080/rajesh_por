import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/sections/HeroSection';
import { DomainsSection } from './components/sections/DomainsSection';
import { ProjectLabSection } from './components/sections/ProjectLabSection';
import { ElectronicsLabSection } from './components/sections/ElectronicsLabSection';
import { KnowledgeCenterSection } from './components/sections/KnowledgeCenterSection';
import { ExperienceTimelineSection } from './components/sections/ExperienceTimelineSection';
import { DocumentationVaultSection } from './components/sections/DocumentationVaultSection';
import { ContactSection } from './components/sections/ContactSection';
import { PROFILE } from './data/profile';

export function App() {
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(media.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  return (
    <div className="lab-grid-bg min-h-screen bg-[#070b12] text-slate-100">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-cyan-400 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-slate-950"
      >
        Skip to main laboratory content
      </a>

      <Navbar />

      <main id="main-content">
        <HeroSection reducedMotion={reducedMotion} />
        <DomainsSection onSelectProject={(id) => setSelectedProjectId(id)} />
        <ProjectLabSection
          selectedProjectId={selectedProjectId}
          onSelectProject={setSelectedProjectId}
        />
        <ElectronicsLabSection reducedMotion={reducedMotion} />
        <KnowledgeCenterSection />
        <ExperienceTimelineSection />
        <DocumentationVaultSection />
        <ContactSection />
      </main>

      <footer className="border-t border-cyan-500/15 bg-[#05080f] py-8 text-center">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="font-mono-tech text-xs tracking-wider text-cyan-300">
            FROM ELECTRICAL SIGNALS TO INTELLIGENT SYSTEMS — ENGINEERING THE FUTURE.
          </p>
          <p className="mt-2 text-xs text-slate-500">
            E-CORE Digital Engineering Laboratory · {PROFILE.fullName} · {PROFILE.university}
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
