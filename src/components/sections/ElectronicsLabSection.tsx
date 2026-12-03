import { Suspense, lazy, useState } from 'react';
import { Info, Cpu } from 'lucide-react';
import { LAB_COMPONENTS } from '../../data/labComponents';

const ElectronicsLabScene = lazy(() =>
  import('../three/ElectronicsLabScene').then((m) => ({ default: m.ElectronicsLabScene }))
);

export function ElectronicsLabSection({ reducedMotion }: { reducedMotion: boolean }) {
  const [selectedId, setSelectedId] = useState<string>('mcu');
  const selected = LAB_COMPONENTS.find((c) => c.id === selectedId) ?? LAB_COMPONENTS[0]!;

  return (
    <section id="electronics-lab" className="border-b border-cyan-500/15 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono-tech text-xs uppercase tracking-widest text-cyan-400">
              04 // 3D ELECTRONICS LABORATORY
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-slate-50 sm:text-3xl">
              Interactive Hardware Workbench
            </h2>
          </div>
          <div className="inline-flex items-center gap-2 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 font-mono-tech text-[11px] text-amber-200">
            <Info className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            Visual architectural model (not a SPICE electrical simulation)
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* 3D Workbench */}
          <div className="lab-panel relative h-[380px] overflow-hidden rounded-2xl sm:h-[440px] lg:col-span-7">
            <div className="pointer-events-none absolute left-4 top-3 z-10 font-mono-tech text-[11px] text-cyan-300">
              DRAG TO ORBIT · SCROLL TO ZOOM · CLICK COMPONENT TO INSPECT
            </div>
            <Suspense
              fallback={
                <div className="flex h-full items-center justify-center font-mono-tech text-xs text-cyan-300">
                  LOADING 3D BENCH INSTRUMENTATION...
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

          {/* Component Selector & Technical Inspector */}
          <div className="lab-panel lab-panel-active flex flex-col justify-between rounded-2xl p-6 lg:col-span-5">
            <div className="space-y-4">
              <div>
                <h3 className="font-mono-tech text-[11px] uppercase tracking-wider text-slate-400">
                  Select Workbench Component (11)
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
                          ? 'bg-cyan-400 font-semibold text-slate-950'
                          : 'border border-slate-700 bg-slate-900/75 text-slate-300 hover:border-cyan-400/40'
                      }`}
                    >
                      {comp.id.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>

              <div className="border-t border-slate-800 pt-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono-tech text-xs text-cyan-300">{selected.category}</span>
                  <Cpu className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                </div>
                <h3 className="mt-1 font-display text-xl font-bold text-slate-50">{selected.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{selected.summary}</p>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3.5">
                <h4 className="font-mono-tech text-[10px] uppercase tracking-wider text-emerald-300">
                  Electrical Role
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">{selected.electricalRole}</p>
              </div>

              <div>
                <h4 className="font-mono-tech text-[10px] uppercase tracking-wider text-slate-400">
                  Highlighted Interconnects
                </h4>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {selected.connectedTo.map((id) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setSelectedId(id)}
                      className="rounded border border-emerald-500/35 bg-emerald-500/10 px-2 py-0.5 font-mono-tech text-[11px] text-emerald-300 hover:bg-emerald-500/20"
                    >
                      → {id.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-5 border-t border-slate-800 pt-3 text-xs text-slate-400">
              <span className="font-mono-tech text-slate-300">Referenced in:</span>{' '}
              {selected.usedIn.join(' · ')}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
