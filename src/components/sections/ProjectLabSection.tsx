import { useState } from 'react';
import { ExternalLink, X } from 'lucide-react';
import {
  ENGINEERING_PROJECTS,
  PROJECT_CATEGORIES,
  type EngineeringProject,
  type ProjectCategory,
} from '../../data/projects';

function ProjectBlockDiagram({ project }: { project: EngineeringProject }) {
  return (
    <div className="rounded-lg border border-[#e5e0d6] bg-[#faf8f5] p-3.5">
      <div className="mb-2 font-mono-tech text-[10px] uppercase tracking-wider text-[#767b84]">
        Signal &amp; Data Flow
      </div>
      <div className="flex flex-wrap items-center gap-1.5">
        {project.architectureNodes.map((node, idx) => (
          <div key={node} className="flex items-center gap-1.5">
            <span className="rounded border border-[#cfc8ba] bg-white px-2 py-1 font-mono-tech text-[11px] text-[#17191c]">
              {node}
            </span>
            {idx < project.architectureNodes.length - 1 && (
              <span className="font-mono-tech text-xs text-[#c25922]" aria-hidden="true">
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
    <section id="projects" className="border-b border-[#e5e0d6] py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono-tech text-xs font-medium text-[#c25922]">Selected builds</p>
            <h2 className="mt-2 font-serif-display text-3xl text-[#17191c] sm:text-4xl">
              Hardware, circuits &amp; software projects
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter projects by category">
            {PROJECT_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                aria-pressed={category === cat}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition ${
                  category === cat
                    ? 'bg-[#17191c] text-white'
                    : 'border border-[#cfc8ba] bg-white text-[#4b5058] hover:border-[#17191c] hover:text-[#17191c]'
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
              className="lab-panel flex flex-col justify-between rounded-xl p-6 transition hover:border-[#cfc8ba]"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs text-[#767b84]">
                  <span className="font-medium text-[#0f766e]">{project.category}</span>
                  <span className="font-mono-tech">{project.code}</span>
                </div>

                <h3 className="font-serif-display text-2xl text-[#17191c]">{project.title}</h3>
                <p className="text-sm leading-relaxed text-[#4b5058]">{project.objective}</p>

                <ProjectBlockDiagram project={project} />

                <div className="flex flex-wrap gap-1.5">
                  {project.softwareTechnologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-[#e5e0d6] bg-[#faf8f5] px-2 py-0.5 font-mono-tech text-[11px] text-[#4b5058]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#e5e0d6] pt-4">
                <button
                  type="button"
                  onClick={() => onSelectProject(project.id)}
                  className="text-xs font-semibold text-[#c25922] hover:underline"
                >
                  Read full technical notes →
                </button>
                <a
                  href={project.docLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-[#4b5058] hover:text-[#17191c]"
                >
                  {project.docLabel}
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Technical Notes Modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="dossier-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) onSelectProject(null);
          }}
        >
          <div className="lab-panel lab-panel-active max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-xl p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-[#e5e0d6] pb-4">
              <div>
                <span className="font-mono-tech text-xs font-medium text-[#c25922]">
                  {activeProject.category}
                </span>
                <h3 id="dossier-title" className="mt-1 font-serif-display text-3xl text-[#17191c]">
                  {activeProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onSelectProject(null)}
                aria-label="Close project notes"
                className="rounded-md border border-[#cfc8ba] p-2 text-[#4b5058] hover:text-[#17191c]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-5 text-sm">
              <div>
                <h4 className="font-mono-tech text-xs font-semibold text-[#c25922]">Problem</h4>
                <p className="mt-1 text-[#4b5058]">{activeProject.problemStatement}</p>
              </div>
              <div>
                <h4 className="font-mono-tech text-xs font-semibold text-[#c25922]">Objective</h4>
                <p className="mt-1 text-[#4b5058]">{activeProject.objective}</p>
              </div>
              <div>
                <h4 className="font-mono-tech text-xs font-semibold text-[#c25922]">Architecture</h4>
                <p className="mt-1 mb-3 text-[#4b5058]">{activeProject.architectureSummary}</p>
                <ProjectBlockDiagram project={activeProject} />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <h4 className="font-mono-tech text-xs font-semibold text-[#0f766e]">Hardware</h4>
                  <ul className="mt-1.5 space-y-1 text-[#4b5058]">
                    {activeProject.hardwareComponents.map((h) => (
                      <li key={h}>• {h}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-mono-tech text-xs font-semibold text-[#0f766e]">Software &amp; Tools</h4>
                  <ul className="mt-1.5 space-y-1 text-[#4b5058]">
                    {activeProject.softwareTechnologies.map((s) => (
                      <li key={s}>• {s}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <div>
                <h4 className="font-mono-tech text-xs font-semibold text-[#c25922]">How it was built</h4>
                <ol className="mt-1.5 list-decimal space-y-1 pl-5 text-[#4b5058]">
                  {activeProject.implementationProcess.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </div>
              <div>
                <h4 className="font-mono-tech text-xs font-semibold text-[#0f766e]">Testing &amp; Verification</h4>
                <p className="mt-1 text-[#4b5058]">{activeProject.resultsAndTesting}</p>
              </div>
              <div className="flex justify-end border-t border-[#e5e0d6] pt-4">
                <a
                  href={activeProject.docLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#c25922] px-4 py-2 text-xs font-semibold text-white hover:bg-[#a94b1a]"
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
