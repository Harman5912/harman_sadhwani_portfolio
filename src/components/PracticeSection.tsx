import { useState } from 'react';
import { Check, Cpu, Sparkles, Terminal } from 'lucide-react';
import RevealHeading from './RevealHeading';
import { handleSpotlightLeave, handleSpotlightMove } from '../hooks/useSpotlight';

interface PracticeSectionProps {
  onJumpToStack: () => void;
}

export default function PracticeSection({ onJumpToStack }: PracticeSectionProps) {
  const [routeMode, setRouteMode] = useState<'local' | 'cloud'>('local');
  const [autoAudit, setAutoAudit] = useState(true);
  const [frameBoost, setFrameBoost] = useState(true);

  return (
    <section
      id="practice"
      data-theme="light"
      className="relative bg-[#F4F3EF] text-[#14141D] py-28 sm:py-32 px-4 sm:px-8"
    >
      <div className="max-w-7xl mx-auto">
        {/* Editorial Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#5265FF] mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#5265FF]" />
              <span>Craft &amp; Systems</span>
            </div>
            <RevealHeading
              primary="Software shouldn't feel fragile."
              secondary="It should feel inevitable."
              italic
              theme="light"
              className="font-display font-medium text-[clamp(2.15rem,4.4vw,3.5rem)] leading-[1.06] tracking-[-0.03em]"
            />
          </div>
          <button
            onClick={onJumpToStack}
            className="self-start md:self-auto px-5 py-2.5 rounded-full text-[13px] font-medium text-[#14141D] border border-[#14141D]/15 hover:bg-[#14141D] hover:text-white transition-colors"
          >
            View full stack →
          </button>
        </div>

        {/* Mercury-Style 2×2 Editorial Bento Grid with Interactive Micro-UI Crops */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-7 gap-y-12">
          {/* Tile 1: Stacked Depth Routing Card (Keys.AI) */}
          <article className="group">
            <div
              onMouseMove={handleSpotlightMove}
              onMouseLeave={handleSpotlightLeave}
              className="spotlight-card spotlight-card-light relative h-[320px] sm:h-[360px] rounded-2xl bg-[#EAE9E4] border border-[#14141D]/[0.06] overflow-hidden flex items-center justify-center p-8"
            >
              {/* Blurred Background Depth Clones */}
              <div
                className="w-[260px] h-[160px] rounded-2xl bg-[#1C1C28]/40 blur-[2px] absolute translate-x-7 -translate-y-6 rotate-[6deg] transition-transform duration-700 group-hover:translate-x-10 group-hover:-translate-y-8"
                aria-hidden="true"
              />
              <div
                className="w-[260px] h-[160px] rounded-2xl bg-[#5265FF]/20 blur-[1px] absolute -translate-x-5 translate-y-5 -rotate-[4deg] transition-transform duration-700 group-hover:-translate-x-8 group-hover:translate-y-7"
                aria-hidden="true"
              />

              {/* Primary Interactive Routing Card */}
              <div className="relative z-10 w-full max-w-[300px] rounded-2xl bg-[#14141D] text-white p-5 shadow-[0_26px_60px_-14px_rgba(20,20,29,0.42)] border border-white/[0.1] transition-transform duration-500 group-hover:-translate-y-1.5">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <Cpu className="w-4 h-4 text-[#8E9BFF]" />
                    <span className="font-mono text-[11px] tracking-wider uppercase text-[#B5B5C5]">
                      Inference Router
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] text-emerald-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    Active
                  </span>
                </div>

                <div className="font-display text-[24px] font-medium tracking-[-0.02em] tabular-nums mb-1">
                  {routeMode === 'local' ? '14.2 ms' : '118.6 ms'}
                </div>
                <div className="text-[12px] text-[#8E8E9E] mb-5">
                  {routeMode === 'local'
                    ? 'Private Ollama · On-device weights'
                    : 'Frontier Cloud LLM · Streaming API'}
                </div>

                <div className="grid grid-cols-2 p-1 rounded-full bg-white/[0.08] border border-white/[0.08]">
                  <button
                    onClick={() => setRouteMode('local')}
                    className={`py-1.5 rounded-full text-[12px] font-medium transition-all ${
                      routeMode === 'local' ? 'bg-[#5265FF] text-white shadow' : 'text-[#A4A4B4]'
                    }`}
                  >
                    Local AI
                  </button>
                  <button
                    onClick={() => setRouteMode('cloud')}
                    className={`py-1.5 rounded-full text-[12px] font-medium transition-all ${
                      routeMode === 'cloud' ? 'bg-[#5265FF] text-white shadow' : 'text-[#A4A4B4]'
                    }`}
                  >
                    Cloud API
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-5 px-1">
              <h3 className="font-display text-[19px] font-semibold tracking-[-0.02em] text-[#14141D]">
                Hybrid local &amp; cloud AI
              </h3>
              <p className="mt-1.5 text-[14.5px] leading-[1.58] text-[#5C5C68] max-w-md">
                Seamless routing between private on-device Ollama models and frontier cloud LLMs with zero workflow friction.
              </p>
            </div>
          </article>

          {/* Tile 2: Floating Magnetic Pills over Minimal AST Sheet (Crown Code) */}
          <article className="group">
            <div
              onMouseMove={handleSpotlightMove}
              onMouseLeave={handleSpotlightLeave}
              className="spotlight-card spotlight-card-light relative h-[320px] sm:h-[360px] rounded-2xl bg-[#EAE9E4] border border-[#14141D]/[0.06] overflow-hidden flex items-center justify-center p-8"
            >
              {/* Minimal Sheet */}
              <div className="w-full max-w-[300px] rounded-2xl bg-white p-5 border border-[#14141D]/[0.06] shadow-[0_24px_60px_-18px_rgba(20,20,29,0.16)]">
                <div className="flex items-center gap-2 text-[#5C5C68] text-[12px] mb-4 pb-3 border-b border-[#14141D]/[0.06]">
                  <Terminal className="w-3.5 h-3.5 text-[#5265FF]" />
                  <span className="font-mono">crown-code / refactor.ts</span>
                </div>
                <div className="space-y-2.5 font-mono text-[11.5px] text-[#5C5C68]">
                  <div className="flex justify-between">
                    <span>AST Nodes</span>
                    <span className="text-[#14141D] font-medium tabular-nums">1,482</span>
                  </div>
                  <div className="h-2 rounded-full bg-[#F1F1EE] overflow-hidden">
                    <div className="h-full w-4/5 rounded-full bg-[#14141D]" />
                  </div>
                  <div className="flex justify-between pt-2">
                    <span>Diff Hunks</span>
                    <span className="text-[#14141D] font-medium tabular-nums">06 files</span>
                  </div>
                  <div className="h-2 rounded-full bg-[#F1F1EE] overflow-hidden">
                    <div className="h-full w-3/5 rounded-full bg-[#5265FF]" />
                  </div>
                </div>
              </div>

              {/* Floating Pill Tags (Mercury Bill-sheet signature) */}
              <div className="animate-float-slow absolute top-10 left-8 sm:left-12 px-3.5 py-2 rounded-full bg-white shadow-[0_14px_30px_-8px_rgba(20,20,29,0.18)] border border-[#14141D]/[0.05] inline-flex items-center gap-1.5 text-[12px] font-medium text-[#14141D]">
                <Sparkles className="w-3.5 h-3.5 text-[#5265FF]" />
                <span>AST Verified</span>
              </div>
              <div className="animate-float-slow-alt absolute bottom-11 right-7 sm:right-11 px-3.5 py-2 rounded-full bg-white shadow-[0_14px_30px_-8px_rgba(20,20,29,0.18)] border border-[#14141D]/[0.05] inline-flex items-center gap-1.5 text-[12px] font-medium text-[#14141D]">
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span>Sandboxed Exec</span>
              </div>
              <div className="animate-float-slow absolute top-14 right-9 px-3 py-1.5 rounded-full bg-[#14141D] text-white shadow-lg text-[11px] font-mono">
                0 errors
              </div>
            </div>

            <div className="mt-5 px-1">
              <h3 className="font-display text-[19px] font-semibold tracking-[-0.02em] text-[#14141D]">
                Agentic developer tooling
              </h3>
              <p className="mt-1.5 text-[14.5px] leading-[1.58] text-[#5C5C68] max-w-md">
                Multi-file codebase indexing, dependency graph awareness, and sandboxed command execution built for speed.
              </p>
            </div>
          </article>

          {/* Tile 3: Interactive Toggle Policy Card (ReviewBOT) */}
          <article className="group">
            <div
              onMouseMove={handleSpotlightMove}
              onMouseLeave={handleSpotlightLeave}
              className="spotlight-card spotlight-card-light relative h-[320px] sm:h-[360px] rounded-2xl bg-[#EAE9E4] border border-[#14141D]/[0.06] overflow-hidden flex items-center justify-center p-8"
            >
              <div className="w-full max-w-[320px] rounded-2xl bg-white p-6 border border-[#14141D]/[0.06] shadow-[0_24px_60px_-18px_rgba(20,20,29,0.16)] transition-transform duration-500 group-hover:-translate-y-1">
                <div className="flex items-center justify-between pb-5 border-b border-[#14141D]/[0.07]">
                  <div>
                    <div className="font-display text-[15px] font-semibold text-[#14141D]">
                      Auto-Audit PRs
                    </div>
                    <div className="text-[12px] text-[#6E6E7C] mt-0.5">
                      Run AST &amp; security checks on push
                    </div>
                  </div>
                  <button
                    onClick={() => setAutoAudit((v) => !v)}
                    role="switch"
                    aria-checked={autoAudit}
                    aria-label="Toggle Auto-Audit PRs"
                    className={`relative w-12 h-7 rounded-full transition-colors duration-300 ${
                      autoAudit ? 'bg-[#5265FF]' : 'bg-[#D5D5D0]'
                    }`}
                  >
                    <span
                      className={`absolute top-1 left-1 w-5 h-5 rounded-full bg-white shadow-sm transition-transform duration-300 ${
                        autoAudit ? 'translate-x-5' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>

                <div className="pt-5 grid grid-cols-3 gap-3">
                  <div>
                    <div className="font-display text-[20px] font-semibold text-[#14141D] tabular-nums">
                      {autoAudit ? '98%' : '—'}
                    </div>
                    <div className="text-[11px] text-[#6E6E7C]">Coverage</div>
                  </div>
                  <div>
                    <div className="font-display text-[20px] font-semibold text-[#14141D] tabular-nums">
                      {autoAudit ? '0' : '—'}
                    </div>
                    <div className="text-[11px] text-[#6E6E7C]">Critical</div>
                  </div>
                  <div>
                    <div className="font-display text-[20px] font-semibold text-[#5265FF] tabular-nums">
                      {autoAudit ? 'Live' : 'Idle'}
                    </div>
                    <div className="text-[11px] text-[#6E6E7C]">GitHub</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-5 px-1">
              <h3 className="font-display text-[19px] font-semibold tracking-[-0.02em] text-[#14141D]">
                Production-first delivery
              </h3>
              <p className="mt-1.5 text-[14.5px] leading-[1.58] text-[#5C5C68] max-w-md">
                End-to-end ownership from GitHub PR diagnostics and relational schemas to monitored cloud deployment.
              </p>
            </div>
          </article>

          {/* Tile 4: Frosted Glass Progress Pill over Breathing Radial Aurora (60fps WebGL) */}
          <article className="group">
            <div
              onMouseMove={handleSpotlightMove}
              onMouseLeave={handleSpotlightLeave}
              className="spotlight-card spotlight-card-light relative h-[320px] sm:h-[360px] rounded-2xl bg-[#1A1A26] overflow-hidden flex items-center justify-center p-8 cursor-pointer"
              onClick={() => setFrameBoost((b) => !b)}
            >
              {/* Soft Breathing Cobalt/Periwinkle Aurora */}
              <div
                className="animate-aurora-breath absolute w-[280px] h-[280px] rounded-full blur-3xl pointer-events-none"
                style={{
                  background:
                    'radial-gradient(circle, rgba(82,101,255,0.62) 0%, rgba(142,155,255,0.28) 45%, transparent 72%)',
                }}
                aria-hidden="true"
              />

              {/* Frosted Glass Progress Pill */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setFrameBoost((b) => !b);
                }}
                className="relative z-20 transform-gpu w-full max-w-[280px] px-5 py-4 rounded-2xl bg-[#222234]/85 backdrop-blur-xl border border-white/[0.22] shadow-[0_24px_60px_-14px_rgba(0,0,0,0.55)] text-left focus:outline-none"
              >
                <div className="flex items-center justify-between text-white text-[13px] font-medium mb-3">
                  <span>GLSL Shader Pipeline</span>
                  <span className="font-mono text-[#D6DBFF] tabular-nums">
                    {frameBoost ? '60 fps' : '30 fps'}
                  </span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-white/[0.18] overflow-hidden">
                  <div
                    className={`h-full rounded-full bg-white transition-all duration-500 ${
                      frameBoost ? 'w-[96%]' : 'w-[52%]'
                    }`}
                  />
                </div>
                <div className="mt-2.5 flex items-center justify-between font-mono text-[10.5px] text-white/80">
                  <span>{frameBoost ? 'GPU Balanced' : 'Eco Saver'}</span>
                  <span>Click to toggle</span>
                </div>
              </button>
            </div>

            <div className="mt-5 px-1">
              <h3 className="font-display text-[19px] font-semibold tracking-[-0.02em] text-[#14141D]">
                Spatial WebGL at 60fps
              </h3>
              <p className="mt-1.5 text-[14.5px] leading-[1.58] text-[#5C5C68] max-w-md">
                Custom fragment shaders, GPU-conscious rendering loops, and tactile scroll physics engineered for responsiveness.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
