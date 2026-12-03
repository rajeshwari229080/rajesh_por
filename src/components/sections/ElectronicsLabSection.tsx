import { Suspense, lazy, useState } from 'react';
import { LAB_COMPONENTS } from '../../data/labComponents';

const ElectronicsLabScene = lazy(() =>
  import('../three/ElectronicsLabScene').then((m) => ({ default: m.ElectronicsLabScene }))
);

export function ElectronicsLabSection({ reducedMotion }: { reducedMotion: boolean }) {
  const [selectedId, setSelectedId] = useState<string>('mcu');
  const selected = LAB_COMPONENTS.find((c) => c.id === selectedId) ?? LAB_COMPONENTS[0]!;

  return (
    <section id="electronics-lab" className="border-b border-white/10 py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono-tech text-xs text-amber-300">Interactive 3D bench</p>
            <h2 className="mt-2 font-serif-display text-3xl text-[#edeae4] sm:text-4xl">
              Parts &amp; instruments I work with
            </h2>
          </div>
          <p className="text-xs text-[#6e7785]">
            Visual 3D model for exploring parts (not an electrical circuit simulator).
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lab-panel overflow-hidden rounded-xl lg:col-span-7">
            <div className="h-[360px] sm:h-[420px]">
              <Suspense
                fallback={
                  <div className="flex h-full items-center justify-center font-mono-tech text-xs text-[#a1a8b3]">
                    Loading 3D workbench...
                  </div>
                }
              >
                <ElectronicsLabScene
                  selectedId={selectedId}
                  onSelect={setSelectedId}
                  reducedMotion={reducedMotion}
                />
              </Suspense>
            </div>
            <div className="flex items-center justify-between border-t border-white/10 px-4 py-2 text-[11px] text-[#6e7785]">
              <span>Drag to rotate · Scroll to zoom · Click a part</span>
              <span className="font-mono-tech text-teal-300">{selected.name}</span>
            </div>
          </div>

          <div className="lab-panel flex flex-col justify-between rounded-xl p-6 lg:col-span-5">
            <div className="space-y-4">
              <div>
                <h3 className="font-mono-tech text-[11px] uppercase tracking-wider text-[#6e7785]">
                  Components
                </h3>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {LAB_COMPONENTS.map((comp) => (
                    <button
                      key={comp.id}
                      type="button"
                      onClick={() => setSelectedId(comp.id)}
                      aria-pressed={comp.id === selectedId}
                      className={`rounded-md px-2.5 py-1 font-mono-tech text-[11px] transition ${
                        comp.id === selectedId
                          ? 'bg-[#e07a38] font-semibold text-[#0b0f14]'
                          : 'border border-white/10 bg-[#0b0f14] text-[#a1a8b3] hover:border-white/30 hover:text-[#edeae4]'
                      }`}
                    >
                      {comp.id}
                    </button>
                  ))}
                </div>
              </div>

              <div className="border-t border-white/10 pt-4">
                <span className="font-mono-tech text-xs text-teal-300">{selected.category}</span>
                <h3 className="mt-1 font-serif-display text-2xl text-[#edeae4]">{selected.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#a1a8b3]">{selected.summary}</p>
              </div>

              <div className="rounded-lg border border-white/10 bg-[#0b0f14] p-3.5">
                <h4 className="font-mono-tech text-[10px] uppercase tracking-wider text-[#6e7785]">
                  Role in circuit
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-[#edeae4]">{selected.electricalRole}</p>
              </div>

              <div>
                <h4 className="font-mono-tech text-[10px] uppercase tracking-wider text-[#6e7785]">
                  Connected to
                </h4>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {selected.connectedTo.map((id) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setSelectedId(id)}
                      className="rounded border border-teal-500/30 bg-teal-500/10 px-2 py-0.5 font-mono-tech text-[11px] text-teal-300 hover:bg-teal-500/20"
                    >
                      {id}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-5 border-t border-white/10 pt-3 text-xs text-[#6e7785]">
              Used in: <span className="text-[#a1a8b3]">{selected.usedIn.join(', ')}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
