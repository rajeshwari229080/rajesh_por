import { useState } from 'react';
import { ExternalLink, Layers, X } from 'lucide-react';
import {
  ENGINEERING_PROJECTS,
  PROJECT_CATEGORIES,
  type EngineeringProject,
  type ProjectCategory,
} from '../../data/projects';

function ProjectBlockDiagram({ project }: { project: EngineeringProject }) {
  return (
    <div className="rounded-xl border border-cyan-500/20 bg-[#070d18] p-4">
      <div className="mb-2 flex items-center justify-between font-mono-tech text-[10px] text-slate-400">
        <span>SYSTEM ARCHITECTURE DIAGRAM</span>
        <span className="text-emerald-400">{project.code}</span>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {project.architectureNodes.map((node, idx) => (
          <div key={node} className="flex items-center gap-2">
            <div className="rounded-md border border-cyan-400/35 bg-slate-900/90 px-2.5 py-1.5 font-mono-tech text-[11px] text-cyan-200">
              {node}
            </div>
            {idx < project.architectureNodes.length - 1 && (
              <span className="font-mono-tech text-xs text-emerald-400" aria-hidden="true">
                →
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export function ProjectLabSection({
  selectedProjectId,
  onSelectProject,
}: {
  selectedProjectId: string | null;
  onSelectProject: (id: string | null) => void;
}) {
  const [category, setCategory] = useState<ProjectCategory>('All');

  const filtered =
    category === 'All'
      ? ENGINEERING_PROJECTS
      : ENGINEERING_PROJECTS.filter((p) => p.category === category);

  const activeProject =
    ENGINEERING_PROJECTS.find((p) => p.id === selectedProjectId) ?? null;

  return (
    <section id="projects" className="border-b border-cyan-500/15 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono-tech text-xs uppercase tracking-widest text-cyan-400">
              03 // PROJECT LABORATORY
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-slate-50 sm:text-3xl">
              Engineering Project Stations
            </h2>
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
            {PROJECT_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                aria-pressed={category === cat}
                className={`rounded-lg px-3 py-1.5 font-mono-tech text-xs transition ${
                  category === cat
                    ? 'bg-cyan-400 font-semibold text-slate-950'
                    : 'border border-slate-700 bg-slate-900/70 text-slate-300 hover:border-cyan-400/40'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {filtered.map((project) => (
            <article
              key={project.id}
              className="lab-panel flex flex-col justify-between rounded-2xl p-6 transition hover:border-cyan-400/40"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono-tech text-xs text-cyan-300">
                    {project.code} · {project.category}
                  </span>
                  <Layers className="h-4 w-4 text-slate-400" aria-hidden="true" />
                </div>

                <h3 className="font-display text-xl font-bold text-slate-50">{project.title}</h3>
                <p className="text-sm leading-relaxed text-slate-300">{project.objective}</p>

                <ProjectBlockDiagram project={project} />

                <div className="flex flex-wrap gap-1.5">
                  {project.softwareTechnologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-slate-700 bg-slate-900 px-2 py-0.5 font-mono-tech text-[11px] text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-4">
                <button
                  type="button"
                  onClick={() => onSelectProject(project.id)}
                  className="rounded-lg bg-cyan-500/15 px-4 py-2 font-mono-tech text-xs font-semibold text-cyan-200 ring-1 ring-cyan-400/40 transition hover:bg-cyan-500/25"
                >
                  Open 10-Point Engineering Dossier →
                </button>
                <a
                  href={project.docLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-cyan-300"
                >
                  {project.docLabel}
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* 10-Point Engineering Dossier Modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="dossier-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) onSelectProject(null);
          }}
        >
          <div className="lab-panel lab-panel-active max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-2xl p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <span className="font-mono-tech text-xs text-cyan-300">
                  {activeProject.code} // {activeProject.category}
                </span>
                <h3 id="dossier-title" className="mt-1 font-display text-2xl font-bold text-slate-50">
                  {activeProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onSelectProject(null)}
                aria-label="Close project dossier"
                className="rounded-lg border border-slate-700 bg-slate-900 p-2 text-slate-300 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-5 text-sm">
              <div>
                <h4 className="font-mono-tech text-xs uppercase text-amber-300">1. Problem Statement</h4>
                <p className="mt-1 text-slate-300">{activeProject.problemStatement}</p>
              </div>
              <div>
                <h4 className="font-mono-tech text-xs uppercase text-cyan-300">2. Engineering Objective</h4>
                <p className="mt-1 text-slate-300">{activeProject.objective}</p>
              </div>
              <div>
                <h4 className="font-mono-tech text-xs uppercase text-cyan-300">3. Circuit / System Architecture</h4>
                <p className="mt-1 mb-3 text-slate-300">{activeProject.architectureSummary}</p>
                <ProjectBlockDiagram project={activeProject} />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <h4 className="font-mono-tech text-xs uppercase text-emerald-300">4. Hardware Components</h4>
                  <ul className="mt-1.5 space-y-1 text-slate-300">
                    {activeProject.hardwareComponents.map((h) => (
                      <li key={h}>• {h}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-mono-tech text-xs uppercase text-emerald-300">5. Software Technologies</h4>
                  <ul className="mt-1.5 space-y-1 text-slate-300">
                    {activeProject.softwareTechnologies.map((s) => (
                      <li key={s}>• {s}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <div>
                <h4 className="font-mono-tech text-xs uppercase text-cyan-300">6. Implementation Process</h4>
                <ol className="mt-1.5 list-decimal space-y-1 pl-5 text-slate-300">
                  {activeProject.implementationProcess.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </div>
              <div>
                <h4 className="font-mono-tech text-xs uppercase text-emerald-300">7. Results &amp; Testing</h4>
                <p className="mt-1 text-slate-300">{activeProject.resultsAndTesting}</p>
              </div>
              <div className="flex justify-end border-t border-slate-800 pt-4">
                <a
                  href={activeProject.docLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-cyan-300"
                >
                  {activeProject.docLabel}
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
