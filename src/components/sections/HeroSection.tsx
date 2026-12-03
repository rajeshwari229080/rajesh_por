import { Suspense, lazy } from 'react';
import { ArrowRight, Download, GraduationCap, Linkedin, MapPin } from 'lucide-react';
import { PROFILE } from '../../data/profile';

const HeroProcessorScene = lazy(() =>
  import('../three/HeroProcessorScene').then((m) => ({ default: m.HeroProcessorScene }))
);

export function HeroSection({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <section id="hero" className="border-b border-[#e5e0d6] py-12 lg:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#0d9488]/25 bg-[#0d9488]/10 px-3 py-1 text-xs font-medium text-[#0f766e]">
            <span className="h-2 w-2 rounded-full bg-[#0d9488]" aria-hidden="true" />
            {PROFILE.statusLabel}
          </div>

          <h1 className="font-serif-display text-4xl leading-[1.06] tracking-tight text-[#17191c] sm:text-5xl lg:text-[3.45rem]">
            {PROFILE.heroTitle}
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-[#4b5058]">
            {PROFILE.heroSubtitle}
          </p>

          <div className="flex items-center gap-4 border-y border-[#e5e0d6] py-4">
            <img
              src={PROFILE.photoPath}
              alt={`${PROFILE.fullName} portrait`}
              className="h-14 w-14 rounded-full border border-[#cfc8ba] object-cover"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.display = 'none';
              }}
            />
            <div className="space-y-1 text-xs">
              <div className="flex flex-wrap items-center gap-2">
                <strong className="text-sm font-semibold text-[#17191c]">{PROFILE.fullName}</strong>
                <span className="rounded bg-[#c25922]/10 px-2 py-0.5 font-mono-tech text-[11px] font-medium text-[#c25922]">
                  CGPA {PROFILE.cgpa}
                </span>
              </div>
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-[#4b5058]">
                <span className="inline-flex items-center gap-1.5">
                  <GraduationCap className="h-3.5 w-3.5 text-[#767b84]" aria-hidden="true" />
                  {PROFILE.university} ({PROFILE.graduationYear})
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#767b84]" aria-hidden="true" />
                  {PROFILE.location}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-[#c25922] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#a94b1a]"
            >
              View projects
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#cfc8ba] bg-white px-4 py-2.5 text-sm font-medium text-[#17191c] transition hover:border-[#0d9488] hover:text-[#0f766e]"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
              LinkedIn
            </a>
            <a
              href={PROFILE.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2.5 text-sm font-medium text-[#4b5058] transition hover:text-[#17191c]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Resume
            </a>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="lab-panel overflow-hidden rounded-xl">
            <div className="relative h-[330px] w-full bg-[#f2efe9] sm:h-[400px] lg:h-[440px]">
              <Suspense
                fallback={
                  <div className="flex h-full items-center justify-center font-mono-tech text-xs text-[#4b5058]">
                    Loading 3D processor model...
                  </div>
                }
              >
                <HeroProcessorScene reducedMotion={reducedMotion} />
              </Suspense>
            </div>
            <div className="flex items-center justify-between border-t border-[#e5e0d6] bg-white px-4 py-2.5 text-[11px] text-[#4b5058]">
              <span>Interactive 3D PCB &amp; processor package</span>
              <span className="font-mono-tech text-[#767b84]">Move pointer to tilt</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
