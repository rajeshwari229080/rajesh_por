import { TIMELINE_ENTRIES } from '../../data/credentials';

export function ExperienceTimelineSection() {
  return (
    <section id="experience" className="border-b border-white/10 py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 max-w-2xl">
          <p className="font-mono-tech text-xs text-amber-300">Background</p>
          <h2 className="mt-2 font-serif-display text-3xl text-[#edeae4] sm:text-4xl">
            Education, internships &amp; achievements
          </h2>
        </div>

        <div className="relative space-y-6 pl-6 before:absolute before:bottom-2 before:left-[9px] before:top-2 before:w-px before:bg-white/15">
          {TIMELINE_ENTRIES.map((entry) => (
            <article key={entry.id} className="lab-panel relative rounded-xl p-6">
              <span
                className="absolute -left-[20px] top-7 h-2.5 w-2.5 rounded-full border border-[#e07a38] bg-[#0b0f14]"
                aria-hidden="true"
              />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-tech text-xs text-[#e07a38]">{entry.period}</span>
                <span className="font-mono-tech text-[11px] text-[#6e7785]">{entry.type}</span>
              </div>
              <h3 className="mt-1.5 font-serif-display text-2xl text-[#edeae4]">{entry.title}</h3>
              <p className="text-xs font-medium text-teal-300">{entry.organization}</p>
              <p className="mt-2 text-sm leading-relaxed text-[#a1a8b3]">{entry.summary}</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {entry.highlights.map((h) => (
                  <li
                    key={h}
                    className="rounded-md border border-white/10 bg-[#0b0f14] px-2.5 py-1 font-mono-tech text-[11px] text-[#a1a8b3]"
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
