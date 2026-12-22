import { useState } from 'react';
import { studioData } from '../data/studioData';
import RevealHeading from './RevealHeading';

export default function ProcessSection() {
  const { processSteps } = studioData.brand;
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section
      id="process"
      data-theme="light"
      className="relative bg-white text-[#14141D] py-28 sm:py-32 px-4 sm:px-8 border-t border-[#14141D]/[0.06]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Split-Screen Engineering Flow (Mercury Cool Mist Diagram) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#5265FF] mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#5265FF]" />
              <span>How Systems Ship</span>
            </div>
            <RevealHeading
              primary="From architecture"
              secondary="to production edge."
              italic
              theme="light"
              className="font-display font-medium text-[clamp(2.1rem,4vw,3.2rem)] leading-[1.06] tracking-[-0.03em]"
            />
            <p className="mt-5 text-[15px] leading-[1.62] text-[#5C5C68]">
              Every build follows a disciplined four-stage execution loop — ensuring clean system contracts, resilient AI orchestration, and effortless motion.
            </p>

            {/* Interactive Step Selector */}
            <div className="mt-8 space-y-2">
              {processSteps.map((st, idx) => {
                const isActive = idx === activeStep;
                return (
                  <button
                    key={st.step}
                    onClick={() => setActiveStep(idx)}
                    className={`w-full text-left px-4 py-3.5 rounded-xl border transition-all duration-300 flex items-start gap-4 ${
                      isActive
                        ? 'bg-[#F4F3EF] border-[#14141D]/12 shadow-sm'
                        : 'bg-transparent border-transparent hover:bg-[#F4F3EF]/60'
                    }`}
                  >
                    <span
                      className={`font-mono text-[11px] mt-0.5 tabular-nums ${
                        isActive ? 'text-[#5265FF] font-semibold' : 'text-[#8B8B98]'
                      }`}
                    >
                      {st.step}
                    </span>
                    <div>
                      <div className="font-display text-[15.5px] font-semibold text-[#14141D]">
                        {st.title}
                      </div>
                      <div className="text-[13.5px] text-[#5C5C68] mt-0.5 leading-snug">
                        {st.description}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Cool Glacier Mist Animated Node-Branching Diagram */}
          <div className="lg:col-span-7">
            <div className="relative rounded-2xl bg-[#E3ECF2] border border-[#14141D]/[0.06] p-6 sm:p-10 min-h-[380px] flex flex-col justify-center overflow-hidden">
              {/* Subtle Dot Grid Background */}
              <div
                className="absolute inset-0 opacity-45 pointer-events-none"
                style={{
                  backgroundImage:
                    'radial-gradient(rgba(20,20,29,0.16) 1px, transparent 1px)',
                  backgroundSize: '22px 22px',
                }}
                aria-hidden="true"
              />

              {/* Interactive SVG Flow Topology */}
              <div className="relative z-10 flex flex-col items-center gap-6">
                {/* Root Node */}
                <div
                  className={`px-5 py-3 rounded-xl bg-white border shadow-[0_12px_30px_-10px_rgba(20,20,29,0.12)] flex items-center gap-3 transition-all duration-300 ${
                    activeStep === 0
                      ? 'border-[#5265FF] ring-4 ring-[#5265FF]/15 scale-[1.03]'
                      : 'border-[#14141D]/[0.08]'
                  }`}
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-[#5265FF]" />
                  <div>
                    <div className="font-display text-[14px] font-semibold text-[#14141D]">
                      System Blueprint
                    </div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-[#6E6E7C]">
                      Contracts · Schemas · Boundaries
                    </div>
                  </div>
                </div>

                {/* Animated Curved Connectors */}
                <svg
                  viewBox="0 0 420 56"
                  className="w-full max-w-[420px] h-14 overflow-visible"
                  fill="none"
                >
                  <path
                    d="M210 0 C210 28, 70 22, 70 56"
                    stroke="#5265FF"
                    strokeOpacity="0.28"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M210 0 C210 28, 70 22, 70 56"
                    stroke="#5265FF"
                    strokeWidth="1.75"
                    strokeDasharray="6 12"
                    className="animate-dash-flow"
                  />
                  <path
                    d="M210 0 L210 56"
                    stroke="#5265FF"
                    strokeOpacity="0.28"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M210 0 L210 56"
                    stroke="#5265FF"
                    strokeWidth="1.75"
                    strokeDasharray="6 12"
                    className="animate-dash-flow"
                  />
                  <path
                    d="M210 0 C210 28, 350 22, 350 56"
                    stroke="#5265FF"
                    strokeOpacity="0.28"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M210 0 C210 28, 350 22, 350 56"
                    stroke="#5265FF"
                    strokeWidth="1.75"
                    strokeDasharray="6 12"
                    className="animate-dash-flow"
                  />
                </svg>

                {/* Branching Target Nodes */}
                <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  {[
                    { idx: 1, title: 'AI Orchestrator', meta: 'MCP · RAG · Ollama' },
                    { idx: 2, title: 'Spatial UI', meta: 'React · GLSL · GSAP' },
                    { idx: 3, title: 'Cloud Edge', meta: 'CI/CD · Telemetry' },
                  ].map((node) => {
                    const highlighted = activeStep === node.idx;
                    return (
                      <button
                        key={node.title}
                        onClick={() => setActiveStep(node.idx)}
                        className={`text-left px-4 py-4 rounded-xl bg-white border transition-all duration-300 shadow-[0_12px_28px_-12px_rgba(20,20,29,0.12)] ${
                          highlighted
                            ? 'border-[#5265FF] ring-4 ring-[#5265FF]/15 -translate-y-1'
                            : 'border-[#14141D]/[0.08] hover:-translate-y-0.5'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span
                            className={`w-2 h-2 rounded-full ${
                              highlighted ? 'bg-[#5265FF]' : 'bg-[#B8C4D0]'
                            }`}
                          />
                          <span className="font-mono text-[10px] text-[#7E8A98]">0{node.idx + 1}</span>
                        </div>
                        <div className="font-display text-[14px] font-semibold text-[#14141D]">
                          {node.title}
                        </div>
                        <div className="font-mono text-[10.5px] text-[#5C6A78] mt-1">
                          {node.meta}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
