import { TIMELINE_ENTRIES } from '../../data/credentials';

export function ExperienceTimelineSection() {
  return (
    <section id="experience" className="border-b border-cyan-500/15 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-10">
          <p className="font-mono-tech text-xs uppercase tracking-widest text-cyan-400">
            06 // PCB-TRACK CAREER TIMELINE
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold text-slate-50 sm:text-3xl">
            Education, Internships &amp; Verified Milestones
          </h2>
        </div>

        <div className="relative space-y-6 pl-6 before:absolute before:bottom-2 before:left-[11px] before:top-2 before:w-0.5 before:bg-gradient-to-b before:from-cyan-400 before:via-emerald-400 before:to-amber-400">
          {TIMELINE_ENTRIES.map((entry) => (
            <article key={entry.id} className="lab-panel relative rounded-2xl p-6">
              {/* PCB Via Node */}
              <span
                className="absolute -left-[21px] top-7 h-3.5 w-3.5 rounded-full border-2 border-cyan-300 bg-[#070b12] shadow-[0_0_10px_rgba(34,211,238,0.65)]"
                aria-hidden="true"
              />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-tech text-xs text-cyan-300">{entry.period}</span>
                <span className="rounded border border-slate-700 bg-slate-900 px-2.5 py-0.5 font-mono-tech text-[10px] uppercase text-emerald-300">
                  {entry.type}
                </span>
              </div>
              <h3 className="mt-2 font-display text-lg font-bold text-slate-50">{entry.title}</h3>
              <p className="text-xs font-medium text-amber-300/90">{entry.organization}</p>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{entry.summary}</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {entry.highlights.map((h) => (
                  <li
                    key={h}
                    className="rounded-md border border-slate-800 bg-slate-900/75 px-2.5 py-1 font-mono-tech text-[11px] text-slate-300"
                  >
                    {h}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
