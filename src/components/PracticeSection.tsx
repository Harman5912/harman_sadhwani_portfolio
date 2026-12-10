import React from 'react';
import { ArrowRight, Award, Box, Cpu, Layers } from 'lucide-react';
import { studioData } from '../data/studioData';
import RevealHeading from './RevealHeading';

interface PracticeSectionProps {
  onJumpToStack: () => void;
}

function handleZeroGTiltMove(e: React.MouseEvent<HTMLDivElement>) {
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  const x = (e.clientX - rect.left) / rect.width - 0.5;
  const y = (e.clientY - rect.top) / rect.height - 0.5;
  el.style.transform = `perspective(900px) rotateX(${(-y * 8).toFixed(2)}deg) rotateY(${(x * 8).toFixed(2)}deg) translateY(-4px)`;
}

function handleZeroGTiltLeave(e: React.MouseEvent<HTMLDivElement>) {
  e.currentTarget.style.transform = '';
}

export default function PracticeSection({ onJumpToStack }: PracticeSectionProps) {
  const { brand, milestonesMarquee } = studioData;
  const icons = [Box, Cpu, Layers, Award];

  return (
    <>
      {/* Edge-Masked Milestone Strip */}
      <div className="relative z-10 border-y border-[#1E1E24] bg-[#070709]/85 backdrop-blur-sm py-6 overflow-hidden">
        <p className="text-center font-mono text-[10px] tracking-[0.22em] uppercase text-zinc-500 mb-4 px-4">
          Systems Shipped &amp; Competitive Recognition
        </p>
        <div className="marquee-mask marquee-pause overflow-hidden">
          <div className="animate-marquee-left flex items-center gap-12 whitespace-nowrap">
            {[...milestonesMarquee, ...milestonesMarquee].map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="font-display text-sm font-semibold tracking-[0.18em] uppercase text-zinc-400 hover:text-white transition-colors flex items-center gap-3"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626]" />
                <span>{item}</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Core Capabilities Section */}
      <section
        id="practice"
        className="relative bg-[#0D0D11]/82 grid-pattern py-24 sm:py-28 px-4 sm:px-8"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <div className="eyebrow mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626]" />
                <span>What We Engineer</span>
              </div>
              <RevealHeading
                primary="Four core disciplines,"
                secondary="built to ship."
                className="font-display font-bold text-[clamp(1.85rem,4vw,3rem)] leading-[1.08] tracking-[-0.03em]"
              />
              <p className="mt-4 text-sm text-[#8B8D98] leading-relaxed max-w-xl">
                {brand.secondaryBio}
              </p>
            </div>
          </div>

          {/* 4-Column Zero-Gravity Magnetic Tilt Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {brand.pillars.map((pillar, idx) => {
              const Icon = icons[idx] || Box;
              return (
                <div
                  key={pillar.code}
                  onMouseMove={handleZeroGTiltMove}
                  onMouseLeave={handleZeroGTiltLeave}
                  className={`group arch-card p-7 flex flex-col justify-between text-left ${
                    idx % 2 === 0 ? 'zero-g-a' : 'zero-g-b'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-12 h-12 rounded border border-[#27272E] bg-[#070709] flex items-center justify-center transition-colors duration-300 group-hover:bg-[#DC2626] group-hover:border-[#DC2626]">
                        <Icon className="w-5 h-5 text-zinc-200 transition-colors duration-300 group-hover:text-white" />
                      </div>
                      <span className="font-mono text-xs text-zinc-600">{pillar.code}</span>
                    </div>

                    <h3 className="font-display text-lg font-bold text-white mb-2.5">
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-[#8B8D98] leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>

                  <button
                    onClick={onJumpToStack}
                    className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-zinc-300 group-hover:text-white transition-colors"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626]" />
                    <span>Inspect stack</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
