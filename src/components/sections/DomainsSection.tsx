import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { ENGINEERING_DOMAINS } from '../../data/domains';
import { ENGINEERING_PROJECTS } from '../../data/projects';

export function DomainsSection({
  onSelectProject,
}: {
  onSelectProject: (projectId: string) => void;
}) {
  const [activeId, setActiveId] = useState<string>(ENGINEERING_DOMAINS[0]!.id);
  const activeDomain = ENGINEERING_DOMAINS.find((d) => d.id === activeId) ?? ENGINEERING_DOMAINS[0]!;
  const relatedProjects = ENGINEERING_PROJECTS.filter((p) =>
    activeDomain.relatedProjectIds.includes(p.id)
  );

  return (
    <section id="domains" className="border-b border-[#e5e0d6] py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 max-w-2xl">
          <p className="font-mono-tech text-xs font-medium text-[#c25922]">What I work on</p>
          <h2 className="mt-2 font-serif-display text-3xl text-[#17191c] sm:text-4xl">
            Engineering skills across hardware &amp; software
          </h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="divide-y divide-[#e5e0d6] border-y border-[#e5e0d6] bg-white lg:col-span-5">
            {ENGINEERING_DOMAINS.map((domain) => {
              const isSelected = domain.id === activeId;
              return (
                <button
                  key={domain.id}
                  type="button"
                  onClick={() => setActiveId(domain.id)}
                  aria-pressed={isSelected}
                  className={`flex w-full items-center justify-between px-4 py-4 text-left transition ${
                    isSelected
                      ? 'bg-[#f2efe9] text-[#17191c]'
                      : 'text-[#4b5058] hover:bg-[#faf8f5] hover:text-[#17191c]'
                  }`}
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono-tech text-xs text-[#767b84]">{domain.code}</span>
                    <span className="text-sm font-semibold">{domain.title}</span>
                  </div>
                  <ArrowRight
                    className={`h-4 w-4 transition ${
                      isSelected ? 'text-[#c25922]' : 'text-transparent'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          <div className="lab-panel flex flex-col justify-between rounded-xl p-6 sm:p-8 lg:col-span-7">
            <div className="space-y-5">
              <div>
                <span className="font-mono-tech text-xs font-medium text-[#c25922]">
                  {activeDomain.code} · {activeDomain.shortTitle}
                </span>
                <h3 className="mt-1 font-serif-display text-2xl text-[#17191c] sm:text-3xl">
                  {activeDomain.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4b5058]">
                  {activeDomain.explanation}
                </p>
              </div>

              <div>
                <h4 className="font-mono-tech text-[11px] uppercase tracking-wider text-[#767b84]">
                  Practiced areas
                </h4>
                <ul className="mt-2.5 space-y-2">
                  {activeDomain.verifiedSkills.map((skill) => (
                    <li key={skill} className="flex items-start gap-2.5 text-sm text-[#17191c]">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0d9488]" aria-hidden="true" />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-mono-tech text-[11px] uppercase tracking-wider text-[#767b84]">
                  Tools used
                </h4>
                <div className="mt-2 flex flex-wrap gap-2">
                  {activeDomain.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-md border border-[#e5e0d6] bg-[#faf8f5] px-2.5 py-1 font-mono-tech text-xs text-[#17191c]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 border-t border-[#e5e0d6] pt-4">
              <span className="font-mono-tech text-[11px] text-[#767b84]">Related projects: </span>
              <div className="mt-2 flex flex-wrap gap-2">
                {relatedProjects.map((proj) => (
                  <a
                    key={proj.id}
                    href="#projects"
                    onClick={() => onSelectProject(proj.id)}
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#c25922]/30 bg-[#c25922]/8 px-3 py-1.5 text-xs font-semibold text-[#c25922] hover:bg-[#c25922]/15"
                  >
                    {proj.title}
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
