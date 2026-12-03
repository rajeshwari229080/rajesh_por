import { Suspense, lazy } from 'react';
import { ArrowDownRight, Download, FolderKanban, MapPin, GraduationCap } from 'lucide-react';
import { PROFILE } from '../../data/profile';

const HeroProcessorScene = lazy(() =>
  import('../three/HeroProcessorScene').then((m) => ({ default: m.HeroProcessorScene }))
);

export function HeroSection({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <section id="hero" className="relative overflow-hidden border-b border-cyan-500/15 py-12 lg:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-6">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3.5 py-1.5 font-mono-tech text-xs text-cyan-200">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" aria-hidden="true" />
            {PROFILE.statusLabel}
          </div>

          <h1 className="font-display text-3xl font-bold leading-[1.08] tracking-tight text-slate-50 sm:text-4xl lg:text-5xl">
            {PROFILE.heroTitle}
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {PROFILE.heroSubtitle}
          </p>

          {/* Verified Personal Info Card */}
          <div className="lab-panel flex flex-wrap items-center gap-4 rounded-xl p-4">
            <img
              src={PROFILE.photoPath}
              alt={`${PROFILE.fullName} portrait`}
              className="h-14 w-14 rounded-lg border border-cyan-400/35 object-cover"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.display = 'none';
              }}
            />
            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <strong className="font-display text-base text-slate-100">{PROFILE.fullName}</strong>
                <span className="rounded bg-emerald-500/15 px-2 py-0.5 font-mono-tech text-[11px] text-emerald-300">
                  CGPA {PROFILE.cgpa}
                </span>
              </div>
              <p className="text-xs font-medium text-cyan-300">{PROFILE.discipline}</p>
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-400">
                <span className="inline-flex items-center gap-1">
                  <GraduationCap className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                  {PROFILE.university} ({PROFILE.graduationYear})
                </span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                  {PROFILE.location}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            <a
              href="#domains"
              className="inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
            >
              Explore Engineering
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg border border-cyan-400/40 bg-slate-900/70 px-5 py-2.5 text-sm font-semibold text-cyan-200 transition hover:border-cyan-300 hover:bg-cyan-500/10"
            >
              <FolderKanban className="h-4 w-4" aria-hidden="true" />
              View Projects
            </a>
            <a
              href={PROFILE.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/70 px-5 py-2.5 text-sm font-semibold text-slate-200 transition hover:border-amber-400/50 hover:text-amber-300"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download Resume
            </a>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="lab-panel relative h-[340px] w-full overflow-hidden rounded-2xl sm:h-[420px] lg:h-[480px]">
            <div className="pointer-events-none absolute left-4 top-3 z-10 flex items-center gap-2 font-mono-tech text-[11px] text-cyan-300/90">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
              SEMICONDUCTOR CORE // INTERACTIVE 3D PCB
            </div>
            <div className="pointer-events-none absolute bottom-3 right-4 z-10 font-mono-tech text-[10px] text-slate-400">
              MOVE CURSOR TO STEER PARALLAX
            </div>
            <Suspense
              fallback={
                <div className="flex h-full items-center justify-center font-mono-tech text-xs text-cyan-300">
                  INITIALIZING 3D SILICON CORE...
                </div>
              }
            >
              <HeroProcessorScene reducedMotion={reducedMotion} />
            </Suspense>
          </div>
        </div>
      </div>
    </section>
  );
}
