import { useState } from 'react';
import { BookOpen } from 'lucide-react';
import { KNOWLEDGE_TOPICS, type KnowledgeTopic } from '../../data/knowledge';

function KnowledgeVisualizer({ topic }: { topic: KnowledgeTopic }) {
  const [duty, setDuty] = useState(50);

  if (topic.visualMode === 'pwm-signal') {
    const highWidth = Math.max(12, Math.min(88, duty));
    return (
      <div className="rounded-xl border border-cyan-500/20 bg-[#070d18] p-4">
        <div className="mb-2 flex items-center justify-between font-mono-tech text-[11px] text-cyan-300">
          <span>INTERACTIVE PWM DUTY CYCLE</span>
          <span>{duty}% HIGH</span>
        </div>
        <svg viewBox="0 0 300 80" className="h-24 w-full" aria-label="PWM square wave visualization">
          <path
            d={`M 10 60 L 10 20 L ${10 + highWidth} 20 L ${10 + highWidth} 60 L 150 60 L 150 20 L ${150 + highWidth} 20 L ${150 + highWidth} 60 L 290 60`}
            fill="none"
            stroke="#22d3ee"
            strokeWidth="2.5"
          />
        </svg>
        <label className="mt-2 flex items-center gap-3 font-mono-tech text-[11px] text-slate-400">
          <span>Duty:</span>
          <input
            type="range"
            min={15}
            max={85}
            value={duty}
            onChange={(e) => setDuty(Number(e.target.value))}
            className="w-full accent-cyan-400"
          />
        </label>
      </div>
    );
  }

  if (topic.visualMode === 'logic-gate') {
    return (
      <div className="rounded-xl border border-cyan-500/20 bg-[#070d18] p-4">
        <div className="mb-2 font-mono-tech text-[11px] text-emerald-300">
          DIGITAL LOGIC // HARDWARE INTERFACING MODEL
        </div>
        <svg viewBox="0 0 300 90" className="h-24 w-full" aria-label="Digital logic gate diagram">
          <line x1="20" y1="30" x2="95" y2="30" stroke="#22d3ee" strokeWidth="2" />
          <line x1="20" y1="60" x2="95" y2="60" stroke="#10b981" strokeWidth="2" />
          <path d="M95 18 H145 A27 27 0 0 1 145 72 H95 Z" fill="#0f172a" stroke="#22d3ee" strokeWidth="2" />
          <line x1="172" y1="45" x2="275" y2="45" stroke="#f59e0b" strokeWidth="2" />
          <text x="115" y="49" fill="#e2e8f0" fontSize="11" fontFamily="monospace">AND</text>
          <text x="20" y="24" fill="#94a3b8" fontSize="10" fontFamily="monospace">IN_A</text>
          <text x="20" y="76" fill="#94a3b8" fontSize="10" fontFamily="monospace">IN_B</text>
          <text x="225" y="38" fill="#f59e0b" fontSize="10" fontFamily="monospace">OUT</text>
        </svg>
      </div>
    );
  }

  if (topic.visualMode === 'closed-loop') {
    return (
      <div className="rounded-xl border border-cyan-500/20 bg-[#070d18] p-4">
        <div className="mb-2 font-mono-tech text-[11px] text-amber-300">
          CLOSED-LOOP FEEDBACK TOPOLOGY
        </div>
        <svg viewBox="0 0 320 90" className="h-24 w-full" aria-label="Closed loop control diagram">
          <rect x="15" y="25" width="75" height="32" rx="4" fill="#0f172a" stroke="#22d3ee" />
          <text x="25" y="45" fill="#e2e8f0" fontSize="10" fontFamily="monospace">SETPOINT</text>
          <line x1="90" y1="41" x2="120" y2="41" stroke="#22d3ee" strokeWidth="2" />
          <rect x="120" y="25" width="80" height="32" rx="4" fill="#0f172a" stroke="#10b981" />
          <text x="128" y="45" fill="#e2e8f0" fontSize="10" fontFamily="monospace">MCU LOGIC</text>
          <line x1="200" y1="41" x2="230" y2="41" stroke="#10b981" strokeWidth="2" />
          <rect x="230" y="25" width="75" height="32" rx="4" fill="#0f172a" stroke="#f59e0b" />
          <text x="238" y="45" fill="#e2e8f0" fontSize="10" fontFamily="monospace">ACTUATOR</text>
          <path d="M267 57 V78 H52 V57" fill="none" stroke="#64748b" strokeDasharray="4 3" strokeWidth="1.5" />
          <text x="122" y="75" fill="#94a3b8" fontSize="9" fontFamily="monospace">SENSOR FEEDBACK</text>
        </svg>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-cyan-500/20 bg-[#070d18] p-4">
      <div className="mb-2 font-mono-tech text-[11px] text-cyan-300">
        ANALOG WAVEFORM &amp; RC ATTENUATION MODEL
      </div>
      <svg viewBox="0 0 300 80" className="h-24 w-full" aria-label="Sine wave signal diagram">
        <path
          d="M 10 40 Q 45 5 80 40 T 150 40 T 220 40 T 290 40"
          fill="none"
          stroke="#22d3ee"
          strokeWidth="2.2"
        />
        <path
          d="M 10 40 Q 45 24 80 40 T 150 40 T 220 40 T 290 40"
          fill="none"
          stroke="#10b981"
          strokeDasharray="4 4"
          strokeWidth="1.6"
        />
      </svg>
    </div>
  );
}

export function KnowledgeCenterSection() {
  const [activeId, setActiveId] = useState(KNOWLEDGE_TOPICS[0]!.id);
  const active = KNOWLEDGE_TOPICS.find((t) => t.id === activeId) ?? KNOWLEDGE_TOPICS[0]!;

  return (
    <section id="knowledge" className="border-b border-cyan-500/15 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-10">
          <p className="font-mono-tech text-xs uppercase tracking-widest text-cyan-400">
            05 // ENGINEERING KNOWLEDGE CENTER
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold text-slate-50 sm:text-3xl">
            Core Electrical &amp; Computer Principles
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-2 lg:col-span-5">
            {KNOWLEDGE_TOPICS.map((topic) => (
              <button
                key={topic.id}
                type="button"
                onClick={() => setActiveId(topic.id)}
                aria-pressed={topic.id === activeId}
                className={`lab-panel flex w-full items-center justify-between rounded-xl px-4 py-3.5 text-left transition ${
                  topic.id === activeId ? 'lab-panel-active' : 'hover:border-cyan-400/35'
                }`}
              >
                <div>
                  <span className="font-mono-tech text-[10px] text-cyan-400">{topic.code}</span>
                  <h3 className="font-display text-sm font-semibold text-slate-100">{topic.title}</h3>
                </div>
                <BookOpen className="h-4 w-4 text-slate-400" aria-hidden="true" />
              </button>
            ))}
          </div>

          <div className="lab-panel lab-panel-active flex flex-col justify-between rounded-2xl p-6 lg:col-span-7">
            <div className="space-y-4">
              <span className="font-mono-tech text-xs text-cyan-300">{active.code} // TECHNICAL BRIEF</span>
              <h3 className="font-display text-2xl font-bold text-slate-50">{active.title}</h3>
              <p className="text-sm leading-relaxed text-slate-300">{active.summary}</p>
              <KnowledgeVisualizer topic={active} />
              <div>
                <h4 className="font-mono-tech text-[11px] uppercase tracking-wider text-slate-400">
                  Key Engineering Principles
                </h4>
                <ul className="mt-2 space-y-1.5 text-sm text-slate-200">
                  {active.keyPrinciples.map((p) => (
                    <li key={p} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" aria-hidden="true" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
