import { useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, Zap, CircuitBoard, Bot, Code2, Sparkles, ArrowRight } from 'lucide-react';
import { ENGINEERING_DOMAINS } from '../../data/domains';
import { ENGINEERING_PROJECTS } from '../../data/projects';

const DOMAIN_ICONS: Record<string, typeof Zap> = {
  electrical: Zap,
  computer: Cpu,
  'embedded-iot': CircuitBoard,
  'robotics-automation': Bot,
  'programming-software': Code2,
  'emerging-tech': Sparkles,
};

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
    <section id="domains" className="border-b border-cyan-500/15 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono-tech text-xs uppercase tracking-widest text-cyan-400">
              02 // INTERACTIVE ENGINEERING MODULES
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-slate-50 sm:text-3xl">
              Six Verified Engineering Domains
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-400">
            Select any hardware or software module to illuminate its verified competencies, tools, and linked laboratory builds.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* 6 Interactive 3D-styled Modules */}
          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
            {ENGINEERING_DOMAINS.map((domain) => {
              const Icon = DOMAIN_ICONS[domain.id] ?? Cpu;
              const isSelected = domain.id === activeId;
              return (
                <motion.button
                  key={domain.id}
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => setActiveId(domain.id)}
                  aria-pressed={isSelected}
                  className={`lab-panel group flex flex-col items-start rounded-xl p-5 text-left transition ${
                    isSelected ? 'lab-panel-active' : 'hover:border-cyan-400/35'
                  }`}
                >
                  <div className="mb-3 flex w-full items-center justify-between">
                    <span className="font-mono-tech text-[11px] text-slate-400">{domain.code}</span>
                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-lg border ${
                        isSelected
                          ? 'border-cyan-400/50 bg-cyan-400/15 text-cyan-300'
                          : 'border-slate-700 bg-slate-900 text-slate-400 group-hover:text-cyan-300'
                      }`}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-slate-100">{domain.title}</h3>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-400">
                    {domain.explanation}
                  </p>
                </motion.button>
              );
            })}
          </div>

          {/* Active Module Readout Panel */}
          <div className="lab-panel lab-panel-active flex flex-col justify-between rounded-2xl p-6 lg:col-span-5">
            <div className="space-y-5">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <span className="font-mono-tech text-xs text-cyan-300">{activeDomain.code}</span>
                <span className="rounded bg-emerald-500/15 px-2 py-0.5 font-mono-tech text-[10px] text-emerald-300">
                  VERIFIED MODULE
                </span>
              </div>

              <div>
                <h3 className="font-display text-2xl font-bold text-slate-50">{activeDomain.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{activeDomain.explanation}</p>
              </div>

              <div>
                <h4 className="font-mono-tech text-[11px] uppercase tracking-wider text-slate-400">
                  Verified Skills &amp; Competencies
                </h4>
                <ul className="mt-2 space-y-1.5">
                  {activeDomain.verifiedSkills.map((skill) => (
                    <li key={skill} className="flex items-center gap-2 text-sm text-slate-200">
                      <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" aria-hidden="true" />
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-mono-tech text-[11px] uppercase tracking-wider text-slate-400">
                  Instruments &amp; Tools
                </h4>
                <div className="mt-2 flex flex-wrap gap-2">
                  {activeDomain.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-md border border-slate-700 bg-slate-900/80 px-2.5 py-1 font-mono-tech text-xs text-cyan-200"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 border-t border-slate-800 pt-4">
              <h4 className="font-mono-tech text-[11px] uppercase tracking-wider text-slate-400">
                Linked Project Stations
              </h4>
              <div className="mt-2 flex flex-wrap gap-2">
                {relatedProjects.map((proj) => (
                  <a
                    key={proj.id}
                    href="#projects"
                    onClick={() => onSelectProject(proj.id)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/35 bg-cyan-500/10 px-3 py-1.5 text-xs font-medium text-cyan-200 hover:bg-cyan-500/20"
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
