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
    <section id="domains" className="border-b border-white/10 py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 max-w-2xl">
          <p className="font-mono-tech text-xs text-amber-300">What I work on</p>
          <h2 className="mt-2 font-serif-display text-3xl text-[#edeae4] sm:text-4xl">
            Engineering skills across hardware &amp; software
          </h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Notebook-style Domain Index */}
          <div className="divide-y divide-white/10 border-y border-white/10 lg:col-span-5">
            {ENGINEERING_DOMAINS.map((domain) => {
              const isSelected = domain.id === activeId;
              return (
                <button
                  key={domain.id}
                  type="button"
                  onClick={() => setActiveId(domain.id)}
                  aria-pressed={isSelected}
                  className={`flex w-full items-center justify-between px-3 py-4 text-left transition ${
                    isSelected
                      ? 'bg-[#17202c] text-[#edeae4]'
                      : 'text-[#a1a8b3] hover:bg-[#111720] hover:text-[#edeae4]'
                  }`}
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono-tech text-xs text-[#6e7785]">{domain.code}</span>
                    <span className="text-sm font-semibold">{domain.title}</span>
                  </div>
                  <ArrowRight
                    className={`h-4 w-4 transition ${
                      isSelected ? 'text-[#e07a38]' : 'text-transparent'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Detail Readout */}
          <div className="lab-panel flex flex-col justify-between rounded-xl p-6 sm:p-8 lg:col-span-7">
            <div className="space-y-5">
              <div>
                <span className="font-mono-tech text-xs text-[#e07a38]">
                  {activeDomain.code} · {activeDomain.shortTitle}
                </span>
                <h3 className="mt-1 font-serif-display text-2xl text-[#edeae4] sm:text-3xl">
                  {activeDomain.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#a1a8b3]">
                  {activeDomain.explanation}
                </p>
              </div>

              <div>
                <h4 className="font-mono-tech text-[11px] uppercase tracking-wider text-[#6e7785]">
                  Practiced areas
                </h4>
                <ul className="mt-2.5 space-y-2">
                  {activeDomain.verifiedSkills.map((skill) => (
                    <li key={skill} className="flex items-start gap-2.5 text-sm text-[#edeae4]">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-400" aria-hidden="true" />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-mono-tech text-[11px] uppercase tracking-wider text-[#6e7785]">
                  Tools used
                </h4>
                <div className="mt-2 flex flex-wrap gap-2">
                  {activeDomain.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-md border border-white/10 bg-[#0b0f14] px-2.5 py-1 font-mono-tech text-xs text-[#edeae4]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 border-t border-white/10 pt-4">
              <span className="font-mono-tech text-[11px] text-[#6e7785]">Related projects: </span>
              <div className="mt-2 flex flex-wrap gap-2">
                {relatedProjects.map((proj) => (
                  <a
                    key={proj.id}
                    href="#projects"
                    onClick={() => onSelectProject(proj.id)}
                    className="inline-flex items-center gap-1.5 rounded-md border border-amber-500/35 bg-amber-500/10 px-3 py-1.5 text-xs font-medium text-amber-200 hover:bg-amber-500/20"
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
