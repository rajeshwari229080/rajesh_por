import { TIMELINE_ENTRIES } from '../../data/credentials';

export function ExperienceTimelineSection() {
  return (
    <section id="experience" className="border-b border-[#e5e0d6] py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 max-w-2xl">
          <p className="font-mono-tech text-xs font-medium text-[#c25922]">Background</p>
          <h2 className="mt-2 font-serif-display text-3xl text-[#17191c] sm:text-4xl">
            Education, internships &amp; achievements
          </h2>
        </div>

        <div className="relative space-y-6 pl-6 before:absolute before:bottom-2 before:left-[9px] before:top-2 before:w-px before:bg-[#cfc8ba]">
          {TIMELINE_ENTRIES.map((entry) => (
            <article key={entry.id} className="lab-panel relative rounded-xl p-6">
              <span
                className="absolute -left-[20px] top-7 h-2.5 w-2.5 rounded-full border-2 border-[#c25922] bg-[#faf8f5]"
                aria-hidden="true"
              />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-tech text-xs font-medium text-[#c25922]">{entry.period}</span>
                <span className="font-mono-tech text-[11px] text-[#767b84]">{entry.type}</span>
              </div>
              <h3 className="mt-1.5 font-serif-display text-2xl text-[#17191c]">{entry.title}</h3>
              <p className="text-xs font-semibold text-[#0f766e]">{entry.organization}</p>
              <p className="mt-2 text-sm leading-relaxed text-[#4b5058]">{entry.summary}</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {entry.highlights.map((h) => (
                  <li
                    key={h}
                    className="rounded-md border border-[#e5e0d6] bg-[#faf8f5] px-2.5 py-1 font-mono-tech text-[11px] text-[#4b5058]"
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
