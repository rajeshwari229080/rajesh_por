import { useState } from 'react';
import { KNOWLEDGE_TOPICS, type KnowledgeTopic } from '../../data/knowledge';

function KnowledgeVisualizer({ topic }: { topic: KnowledgeTopic }) {
  const [duty, setDuty] = useState(50);

  if (topic.visualMode === 'pwm-signal') {
    const highWidth = Math.max(12, Math.min(88, duty));
    return (
      <div className="rounded-lg border border-[#e5e0d6] bg-[#faf8f5] p-4">
        <div className="mb-2 flex items-center justify-between font-mono-tech text-[11px] text-[#4b5058]">
          <span>PWM Duty Cycle</span>
          <span className="font-semibold text-[#c25922]">{duty}% high</span>
        </div>
        <svg viewBox="0 0 300 80" className="h-24 w-full" aria-label="PWM square wave visualization">
          <path
            d={`M 10 60 L 10 20 L ${10 + highWidth} 20 L ${10 + highWidth} 60 L 150 60 L 150 20 L ${150 + highWidth} 20 L ${150 + highWidth} 60 L 290 60`}
            fill="none"
            stroke="#c25922"
            strokeWidth="2.5"
          />
        </svg>
        <label className="mt-2 flex items-center gap-3 font-mono-tech text-[11px] text-[#767b84]">
          <span>Duty:</span>
          <input
            type="range"
            min={15}
            max={85}
            value={duty}
            onChange={(e) => setDuty(Number(e.target.value))}
            className="w-full accent-[#c25922]"
          />
        </label>
      </div>
    );
  }

  if (topic.visualMode === 'logic-gate') {
    return (
      <div className="rounded-lg border border-[#e5e0d6] bg-[#faf8f5] p-4">
        <div className="mb-2 font-mono-tech text-[11px] text-[#4b5058]">Digital Logic Gate</div>
        <svg viewBox="0 0 300 90" className="h-24 w-full" aria-label="Digital logic gate diagram">
          <line x1="20" y1="30" x2="95" y2="30" stroke="#0d9488" strokeWidth="2" />
          <line x1="20" y1="60" x2="95" y2="60" stroke="#0d9488" strokeWidth="2" />
          <path d="M95 18 H145 A27 27 0 0 1 145 72 H95 Z" fill="#ffffff" stroke="#17191c" strokeWidth="1.8" />
          <line x1="172" y1="45" x2="275" y2="45" stroke="#c25922" strokeWidth="2" />
          <text x="115" y="49" fill="#17191c" fontSize="11" fontFamily="monospace">AND</text>
          <text x="20" y="24" fill="#4b5058" fontSize="10" fontFamily="monospace">IN_A</text>
          <text x="20" y="76" fill="#4b5058" fontSize="10" fontFamily="monospace">IN_B</text>
          <text x="225" y="38" fill="#c25922" fontSize="10" fontFamily="monospace">OUT</text>
        </svg>
      </div>
    );
  }

  if (topic.visualMode === 'closed-loop') {
    return (
      <div className="rounded-lg border border-[#e5e0d6] bg-[#faf8f5] p-4">
        <div className="mb-2 font-mono-tech text-[11px] text-[#4b5058]">Closed-Loop Feedback</div>
        <svg viewBox="0 0 320 90" className="h-24 w-full" aria-label="Closed loop control diagram">
          <rect x="15" y="25" width="75" height="32" rx="4" fill="#ffffff" stroke="#0d9488" />
          <text x="25" y="45" fill="#17191c" fontSize="10" fontFamily="monospace">SETPOINT</text>
          <line x1="90" y1="41" x2="120" y2="41" stroke="#0d9488" strokeWidth="2" />
          <rect x="120" y="25" width="80" height="32" rx="4" fill="#ffffff" stroke="#17191c" />
          <text x="128" y="45" fill="#17191c" fontSize="10" fontFamily="monospace">MCU LOGIC</text>
          <line x1="200" y1="41" x2="230" y2="41" stroke="#c25922" strokeWidth="2" />
          <rect x="230" y="25" width="75" height="32" rx="4" fill="#ffffff" stroke="#c25922" />
          <text x="238" y="45" fill="#17191c" fontSize="10" fontFamily="monospace">ACTUATOR</text>
          <path d="M267 57 V78 H52 V57" fill="none" stroke="#767b84" strokeDasharray="4 3" strokeWidth="1.5" />
          <text x="122" y="75" fill="#4b5058" fontSize="9" fontFamily="monospace">SENSOR FEEDBACK</text>
        </svg>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-[#e5e0d6] bg-[#faf8f5] p-4">
      <div className="mb-2 font-mono-tech text-[11px] text-[#4b5058]">RC Signal Attenuation</div>
      <svg viewBox="0 0 300 80" className="h-24 w-full" aria-label="Sine wave signal diagram">
        <path
          d="M 10 40 Q 45 5 80 40 T 150 40 T 220 40 T 290 40"
          fill="none"
          stroke="#0d9488"
          strokeWidth="2.2"
        />
        <path
          d="M 10 40 Q 45 24 80 40 T 150 40 T 220 40 T 290 40"
          fill="none"
          stroke="#c25922"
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
    <section id="knowledge" className="border-b border-[#e5e0d6] py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 max-w-2xl">
          <p className="font-mono-tech text-xs font-medium text-[#c25922]">Study notes</p>
          <h2 className="mt-2 font-serif-display text-3xl text-[#17191c] sm:text-4xl">
            Core electrical &amp; embedded fundamentals
          </h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="divide-y divide-[#e5e0d6] border-y border-[#e5e0d6] bg-white lg:col-span-5">
            {KNOWLEDGE_TOPICS.map((topic) => (
              <button
                key={topic.id}
                type="button"
                onClick={() => setActiveId(topic.id)}
                aria-pressed={topic.id === activeId}
                className={`flex w-full items-center justify-between px-4 py-3.5 text-left transition ${
                  topic.id === activeId
                    ? 'bg-[#f2efe9] text-[#17191c]'
                    : 'text-[#4b5058] hover:bg-[#faf8f5] hover:text-[#17191c]'
                }`}
              >
                <span className="text-sm font-medium">{topic.title}</span>
                <span className="font-mono-tech text-[11px] text-[#767b84]">{topic.code}</span>
              </button>
            ))}
          </div>

          <div className="lab-panel rounded-xl p-6 sm:p-8 lg:col-span-7">
            <div className="space-y-4">
              <span className="font-mono-tech text-xs font-medium text-[#c25922]">{active.code}</span>
              <h3 className="font-serif-display text-2xl text-[#17191c] sm:text-3xl">{active.title}</h3>
              <p className="text-sm leading-relaxed text-[#4b5058]">{active.summary}</p>
              <KnowledgeVisualizer topic={active} />
              <div>
                <h4 className="font-mono-tech text-[11px] uppercase tracking-wider text-[#767b84]">
                  Key takeaways
                </h4>
                <ul className="mt-2 space-y-1.5 text-sm text-[#17191c]">
                  {active.keyPrinciples.map((p) => (
                    <li key={p} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0d9488]" aria-hidden="true" />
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
