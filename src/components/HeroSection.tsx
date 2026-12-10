import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { studioData } from '../data/studioData';
import HeroShaderCanvas from './canvas/HeroShaderCanvas';

interface HeroSectionProps {
  onExploreWorks: () => void;
  onConnect: () => void;
}

export default function HeroSection({ onExploreWorks, onConnect }: HeroSectionProps) {
  const { brand } = studioData;

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] w-full flex flex-col justify-center bg-[#070709]/45 pt-24 pb-12 px-4 sm:px-8 overflow-hidden"
    >
      {/* Layer 1: Ambient Drift Halos */}
      <div
        className="absolute top-16 -left-32 w-[28rem] h-[28rem] rounded-full bg-[#DC2626]/[0.08] blur-3xl pointer-events-none animate-drift-slow"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-10 right-10 w-[26rem] h-[26rem] rounded-full bg-white/[0.04] blur-3xl pointer-events-none animate-drift-slow"
        aria-hidden="true"
      />

      {/* Layer 2: WebGL Architectural Chrome & Crimson Light Lines */}
      <HeroShaderCanvas />

      {/* Layer 3: Contrast Radial Vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 55% at 45% 48%, rgba(7,7,9,0.55), rgba(7,7,9,0.88) 80%)',
        }}
        aria-hidden="true"
      />

      {/* Foreground Content Grid */}
      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left 7 Cols: Editorial Thesis */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          {/* Status Pill */}
          <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded bg-[#0D0D11] border border-[#1E1E24] mb-7">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#DC2626] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#DC2626]" />
            </span>
            <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-zinc-300">
              {brand.status}
            </span>
          </div>

          {/* Crisp Tight Two-Tone Headline */}
          <h1 className="font-display font-bold text-[clamp(2.35rem,5.2vw,4.6rem)] leading-[1.03] tracking-[-0.035em] text-[#F4F4F5] max-w-2xl">
            <span>{brand.headlinePrimary}</span>{' '}
            <span className="text-chrome-metallic opacity-85">{brand.headlineSecondary}</span>
          </h1>

          {/* Subtitle */}
          <p className="mt-5 max-w-xl text-sm sm:text-base text-[#8B8D98] leading-relaxed">
            {brand.bio}
          </p>

          {/* Dual Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              onClick={onConnect}
              className="btn-crimson px-6 py-3 text-xs sm:text-sm font-semibold inline-flex items-center gap-2"
            >
              <span>Initiate Brief</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={onExploreWorks}
              className="btn-chrome px-6 py-3 text-xs sm:text-sm font-semibold inline-flex items-center gap-2"
            >
              <span>Explore Works</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          {/* Inline Disciplines Check Row */}
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-zinc-400">
            {['Agentic AI Systems', 'Real-Time 3D WebGL', 'Full-Stack Engineering'].map((item) => (
              <span key={item} className="inline-flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-[#DC2626]" />
                <span>{item}</span>
              </span>
            ))}
          </div>

          {/* 4-Column Tabular KPI Strip */}
          <div className="mt-12 pt-7 border-t border-[#1E1E24] w-full grid grid-cols-2 sm:grid-cols-4 gap-6">
            {brand.stats.map((st) => (
              <div key={st.label}>
                <div className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white tabular-nums">
                  {st.value}
                </div>
                <div className="text-[11px] text-[#8B8D98] mt-0.5">{st.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right 5 Cols: Seamless Studio Portrait Monolith */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div className="relative w-full max-w-[400px] aspect-[4/5] rounded bg-[#000000] border border-[#27272E] overflow-hidden shadow-[0_32px_80px_rgba(0,0,0,0.9)] group">
            {/* Subtle Crimson Edge Backlight */}
            <div
              className="absolute inset-0 pointer-events-none opacity-65"
              style={{
                background:
                  'radial-gradient(circle at 55% 65%, rgba(220, 38, 38, 0.22) 0%, transparent 60%)',
              }}
              aria-hidden="true"
            />

            <img
              src={brand.portrait}
              alt="Principal Systems Architect"
              className="relative z-10 w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
            />

            {/* Seamless Obsidian Edge Integration */}
            <div
              className="absolute inset-0 z-20 pointer-events-none"
              style={{
                background:
                  'linear-gradient(180deg, rgba(7,7,9,0.12) 0%, transparent 22%, transparent 68%, rgba(7,7,9,0.95) 100%)',
              }}
            />

            {/* Top Hairline Chrome Highlight */}
            <div className="absolute top-0 left-0 right-0 h-[1px] z-30 bg-gradient-to-r from-transparent via-white/40 to-transparent" />

            {/* Bottom Precision Caption */}
            <div className="absolute bottom-4 left-4 right-4 z-30 flex items-end justify-between">
              <div>
                <span className="block font-mono text-[10px] tracking-[0.18em] uppercase text-[#DC2626]">
                  ● {brand.name}
                </span>
                <span className="block text-xs font-medium text-zinc-200 mt-0.5">
                  Systems Architecture &amp; AI Division
                </span>
              </div>
              <span className="px-2 py-0.5 rounded bg-[#070709]/90 border border-[#27272E] font-mono text-[10px] text-zinc-400">
                2026
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Layer 4: Bottom Seamless Fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#070709] to-transparent pointer-events-none"
        aria-hidden="true"
      />
    </section>
  );
}
