import { useState } from 'react';
import { KNOWLEDGE_TOPICS, type KnowledgeTopic } from '../../data/knowledge';

function KnowledgeVisualizer({ topic }: { topic: KnowledgeTopic }) {
  const [duty, setDuty] = useState(50);

  if (topic.visualMode === 'pwm-signal') {
    const highWidth = Math.max(12, Math.min(88, duty));
    return (
      <div className="rounded-lg border border-white/10 bg-[#0b0f14] p-4">
        <div className="mb-2 flex items-center justify-between font-mono-tech text-[11px] text-[#a1a8b3]">
          <span>PWM Duty Cycle</span>
          <span className="text-amber-300">{duty}% high</span>
        </div>
        <svg viewBox="0 0 300 80" className="h-24 w-full" aria-label="PWM square wave visualization">
          <path
            d={`M 10 60 L 10 20 L ${10 + highWidth} 20 L ${10 + highWidth} 60 L 150 60 L 150 20 L ${150 + highWidth} 20 L ${150 + highWidth} 60 L 290 60`}
            fill="none"
            stroke="#e07a38"
            strokeWidth="2.5"
          />
        </svg>
        <label className="mt-2 flex items-center gap-3 font-mono-tech text-[11px] text-[#6e7785]">
          <span>Duty:</span>
          <input
            type="range"
            min={15}
            max={85}
            value={duty}
            onChange={(e) => setDuty(Number(e.target.value))}
            className="w-full accent-[#e07a38]"
          />
        </label>
      </div>
    );
  }

  if (topic.visualMode === 'logic-gate') {
    return (
      <div className="rounded-lg border border-white/10 bg-[#0b0f14] p-4">
        <div className="mb-2 font-mono-tech text-[11px] text-[#a1a8b3]">Digital Logic Gate</div>
        <svg viewBox="0 0 300 90" className="h-24 w-full" aria-label="Digital logic gate diagram">
          <line x1="20" y1="30" x2="95" y2="30" stroke="#2dd4bf" strokeWidth="2" />
          <line x1="20" y1="60" x2="95" y2="60" stroke="#2dd4bf" strokeWidth="2" />
          <path d="M95 18 H145 A27 27 0 0 1 145 72 H95 Z" fill="#111720" stroke="#edeae4" strokeWidth="1.8" />
          <line x1="172" y1="45" x2="275" y2="45" stroke="#e07a38" strokeWidth="2" />
          <text x="115" y="49" fill="#edeae4" fontSize="11" fontFamily="monospace">AND</text>
          <text x="20" y="24" fill="#a1a8b3" fontSize="10" fontFamily="monospace">IN_A</text>
          <text x="20" y="76" fill="#a1a8b3" fontSize="10" fontFamily="monospace">IN_B</text>
          <text x="225" y="38" fill="#e07a38" fontSize="10" fontFamily="monospace">OUT</text>
        </svg>
      </div>
    );
  }

  if (topic.visualMode === 'closed-loop') {
    return (
      <div className="rounded-lg border border-white/10 bg-[#0b0f14] p-4">
        <div className="mb-2 font-mono-tech text-[11px] text-[#a1a8b3]">Closed-Loop Feedback</div>
        <svg viewBox="0 0 320 90" className="h-24 w-full" aria-label="Closed loop control diagram">
          <rect x="15" y="25" width="75" height="32" rx="4" fill="#111720" stroke="#2dd4bf" />
          <text x="25" y="45" fill="#edeae4" fontSize="10" fontFamily="monospace">SETPOINT</text>
          <line x1="90" y1="41" x2="120" y2="41" stroke="#2dd4bf" strokeWidth="2" />
          <rect x="120" y="25" width="80" height="32" rx="4" fill="#111720" stroke="#edeae4" />
          <text x="128" y="45" fill="#edeae4" fontSize="10" fontFamily="monospace">MCU LOGIC</text>
          <line x1="200" y1="41" x2="230" y2="41" stroke="#e07a38" strokeWidth="2" />
          <rect x="230" y="25" width="75" height="32" rx="4" fill="#111720" stroke="#e07a38" />
          <text x="238" y="45" fill="#edeae4" fontSize="10" fontFamily="monospace">ACTUATOR</text>
          <path d="M267 57 V78 H52 V57" fill="none" stroke="#6e7785" strokeDasharray="4 3" strokeWidth="1.5" />
          <text x="122" y="75" fill="#a1a8b3" fontSize="9" fontFamily="monospace">SENSOR FEEDBACK</text>
        </svg>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-white/10 bg-[#0b0f14] p-4">
      <div className="mb-2 font-mono-tech text-[11px] text-[#a1a8b3]">RC Signal Attenuation</div>
      <svg viewBox="0 0 300 80" className="h-24 w-full" aria-label="Sine wave signal diagram">
        <path
          d="M 10 40 Q 45 5 80 40 T 150 40 T 220 40 T 290 40"
          fill="none"
          stroke="#2dd4bf"
          strokeWidth="2.2"
        />
        <path
          d="M 10 40 Q 45 24 80 40 T 150 40 T 220 40 T 290 40"
          fill="none"
          stroke="#e07a38"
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
    <section id="knowledge" className="border-b border-white/10 py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 max-w-2xl">
          <p className="font-mono-tech text-xs text-amber-300">Study notes</p>
          <h2 className="mt-2 font-serif-display text-3xl text-[#edeae4] sm:text-4xl">
            Core electrical &amp; embedded fundamentals
          </h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="divide-y divide-white/10 border-y border-white/10 lg:col-span-5">
            {KNOWLEDGE_TOPICS.map((topic) => (
              <button
                key={topic.id}
                type="button"
                onClick={() => setActiveId(topic.id)}
                aria-pressed={topic.id === activeId}
                className={`flex w-full items-center justify-between px-3 py-3.5 text-left transition ${
                  topic.id === activeId
                    ? 'bg-[#17202c] text-[#edeae4]'
                    : 'text-[#a1a8b3] hover:bg-[#111720] hover:text-[#edeae4]'
                }`}
              >
                <span className="text-sm font-medium">{topic.title}</span>
                <span className="font-mono-tech text-[11px] text-[#6e7785]">{topic.code}</span>
              </button>
            ))}
          </div>

          <div className="lab-panel rounded-xl p-6 sm:p-8 lg:col-span-7">
            <div className="space-y-4">
              <span className="font-mono-tech text-xs text-[#e07a38]">{active.code}</span>
              <h3 className="font-serif-display text-2xl text-[#edeae4] sm:text-3xl">{active.title}</h3>
              <p className="text-sm leading-relaxed text-[#a1a8b3]">{active.summary}</p>
              <KnowledgeVisualizer topic={active} />
              <div>
                <h4 className="font-mono-tech text-[11px] uppercase tracking-wider text-[#6e7785]">
                  Key takeaways
                </h4>
                <ul className="mt-2 space-y-1.5 text-sm text-[#edeae4]">
                  {active.keyPrinciples.map((p) => (
                    <li key={p} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-400" aria-hidden="true" />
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
