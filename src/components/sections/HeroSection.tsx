import { Suspense, lazy } from 'react';
import { ArrowRight, Download, GraduationCap, MapPin } from 'lucide-react';
import { PROFILE } from '../../data/profile';

const HeroProcessorScene = lazy(() =>
  import('../three/HeroProcessorScene').then((m) => ({ default: m.HeroProcessorScene }))
);

export function HeroSection({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <section id="hero" className="border-b border-white/10 py-12 lg:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-6">
          <div className="inline-flex items-center gap-2 text-xs font-medium text-teal-300">
            <span className="h-2 w-2 rounded-full bg-teal-400" aria-hidden="true" />
            {PROFILE.statusLabel}
          </div>

          <h1 className="font-serif-display text-4xl leading-[1.06] tracking-tight text-[#edeae4] sm:text-5xl lg:text-[3.4rem]">
            {PROFILE.heroTitle}
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-[#a1a8b3]">
            {PROFILE.heroSubtitle}
          </p>

          <div className="flex items-center gap-4 border-y border-white/10 py-4">
            <img
              src={PROFILE.photoPath}
              alt={`${PROFILE.fullName} portrait`}
              className="h-14 w-14 rounded-full border border-white/20 object-cover"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.display = 'none';
              }}
            />
            <div className="space-y-1 text-xs">
              <div className="flex flex-wrap items-center gap-2">
                <strong className="text-sm font-semibold text-[#edeae4]">{PROFILE.fullName}</strong>
                <span className="font-mono-tech text-[11px] text-amber-300">CGPA {PROFILE.cgpa}</span>
              </div>
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-[#a1a8b3]">
                <span className="inline-flex items-center gap-1.5">
                  <GraduationCap className="h-3.5 w-3.5 text-[#a1a8b3]" aria-hidden="true" />
                  {PROFILE.university} ({PROFILE.graduationYear})
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#a1a8b3]" aria-hidden="true" />
                  {PROFILE.location}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-[#e07a38] px-5 py-2.5 text-sm font-semibold text-[#0b0f14] transition hover:bg-[#ea8c4f]"
            >
              View projects
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#domains"
              className="inline-flex items-center rounded-lg border border-white/15 px-4 py-2.5 text-sm font-medium text-[#edeae4] transition hover:border-white/35"
            >
              Skills &amp; tools
            </a>
            <a
              href={PROFILE.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2.5 text-sm font-medium text-[#a1a8b3] transition hover:text-[#edeae4]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Resume
            </a>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="lab-panel overflow-hidden rounded-xl">
            <div className="relative h-[330px] w-full sm:h-[400px] lg:h-[440px]">
              <Suspense
                fallback={
                  <div className="flex h-full items-center justify-center font-mono-tech text-xs text-[#a1a8b3]">
                    Loading 3D processor model...
                  </div>
                }
              >
                <HeroProcessorScene reducedMotion={reducedMotion} />
              </Suspense>
            </div>
            <div className="flex items-center justify-between border-t border-white/10 px-4 py-2.5 text-[11px] text-[#a1a8b3]">
              <span>Interactive 3D PCB &amp; processor package</span>
              <span className="font-mono-tech text-[#6e7785]">Move pointer to tilt</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
