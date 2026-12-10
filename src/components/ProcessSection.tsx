import { Cloud, Cpu, Layers, Terminal, ShieldCheck } from 'lucide-react';
import { studioData } from '../data/studioData';
import RevealHeading from './RevealHeading';

export default function ProcessSection() {
  const { brand } = studioData;
  const stepIcons = [Layers, Cpu, Terminal, Cloud];

  return (
    <section id="process" className="relative bg-[#0D0D11]/78 border-y border-[#1E1E24] py-24 sm:py-28 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Process Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="eyebrow justify-center mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626]" />
            <span>Our Process</span>
          </div>
          <RevealHeading
            primary="From architecture"
            secondary="to live edge."
            className="font-display font-bold text-[clamp(1.85rem,4vw,3rem)] leading-[1.08] tracking-[-0.03em]"
          />
          <p className="mt-4 text-sm text-[#8B8D98]">
            A disciplined four-stage engineering cadence uniting system reliability with spatial visual craft.
          </p>
        </div>

        {/* 4-Column Horizontal Process Timeline */}
        <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {/* Desktop Connector Line */}
          <div
            className="hidden lg:block absolute top-5 left-[12%] right-[12%] h-[1px] bg-gradient-to-r from-[#27272E] via-[#DC2626] to-[#27272E]"
            aria-hidden="true"
          />

          {brand.processSteps.map((step, idx) => {
            const Icon = stepIcons[idx] || Layers;
            return (
              <div key={step.step} className="relative flex flex-col items-start lg:items-center lg:text-center group">
                {/* Numbered Ring */}
                <div className="relative z-10 w-10 h-10 rounded-full bg-[#070709] border border-[#DC2626] flex items-center justify-center font-mono text-xs font-semibold text-white mb-6 shadow-[0_0_20px_rgba(220,38,38,0.25)]">
                  {step.step}
                </div>

                {/* Square Icon Box */}
                <div className="w-14 h-14 rounded border border-[#27272E] bg-[#070709] flex items-center justify-center mb-5 transition-colors duration-300 group-hover:bg-[#DC2626] group-hover:border-[#DC2626]">
                  <Icon className="w-6 h-6 text-zinc-200 group-hover:text-white transition-colors" />
                </div>

                <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#DC2626] mb-1">
                  {step.subtitle}
                </span>
                <h3 className="font-display text-lg font-bold text-white mb-2">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-[13px] text-[#8B8D98] leading-relaxed">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Why Crown Pierce 50/50 Split */}
        <div className="pt-16 border-t border-[#1E1E24] grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 text-left">
            <div className="eyebrow mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626]" />
              <span>Why {brand.name}</span>
            </div>
            <RevealHeading
              primary="Engineered for clarity,"
              secondary="built without fluff."
              className="font-display font-bold text-[clamp(1.65rem,3.2vw,2.4rem)] leading-[1.1] tracking-[-0.03em]"
            />
            <p className="mt-4 text-sm text-[#8B8D98] leading-relaxed">
              Every system is designed for real-world throughput: fast local/cloud model routing, accessible responsive UI, and measurable competition &amp; production outcomes.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-4 pt-6 border-t border-[#1E1E24]">
              {brand.stats.slice(0, 3).map((st) => (
                <div key={st.label}>
                  <div className="font-display text-2xl font-bold text-white tabular-nums">
                    {st.value}
                  </div>
                  <div className="text-[11px] text-[#8B8D98] mt-0.5">{st.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {brand.whyCards.map((card) => (
              <div key={card.title} className="arch-card p-6 text-left group">
                <div className="w-10 h-10 rounded border border-[#27272E] bg-[#070709] flex items-center justify-center mb-4 transition-colors duration-300 group-hover:bg-[#DC2626] group-hover:border-[#DC2626]">
                  <ShieldCheck className="w-4 h-4 text-zinc-200 group-hover:text-white transition-colors" />
                </div>
                <h4 className="font-display text-base font-bold text-white mb-1.5">
                  {card.title}
                </h4>
                <p className="text-xs text-[#8B8D98] leading-relaxed">{card.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
