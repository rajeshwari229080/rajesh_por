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
    <div className="lab-grid-bg min-h-screen bg-[#0b0f14] text-[#edeae4]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#e07a38] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#0b0f14]"
      >
        Skip to content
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

      <footer className="border-t border-white/10 bg-[#080b0f] py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 text-xs text-[#6e7785] sm:flex-row sm:px-6">
          <span>{PROFILE.fullName} · {PROFILE.university}</span>
          <span>{PROFILE.location}</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
