import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowDownRight, ArrowUpRight, Pause, Play } from 'lucide-react';
import { studioData } from '../data/studioData';
import AccretionHeroCanvas from './canvas/AccretionHeroCanvas';

interface HeroSectionProps {
  onExploreWorks: () => void;
  onConnect: () => void;
}

export default function HeroSection({ onExploreWorks, onConnect }: HeroSectionProps) {
  const { brand } = studioData;
  const [paused, setPaused] = useState(false);
  const [tiltDeg, setTiltDeg] = useState(16);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-reveal',
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.0,
          stagger: 0.09,
          ease: 'power4.out',
          delay: 0.1,
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-[100svh] w-full flex items-center justify-center pt-24 pb-20 px-4 sm:px-8 overflow-hidden bg-[#070604]"
    >
      {/* Stitch Relativistic Accretion Disk (Molten Gold) */}
      <AccretionHeroCanvas paused={paused} tiltDeg={tiltDeg} />

      {/* Subtle Vignette for Crisp Typography Legibility */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 75% 70% at 50% 48%, rgba(7,6,4,0.18) 0%, rgba(7,6,4,0.72) 78%, rgba(7,6,4,0.96) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Portfolio Foreground Layout */}
      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left 7 Cols: Monumental Personal Portfolio Identity */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          <div className="hero-reveal inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full glass-pill-gold mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F5B942] shadow-[0_0_8px_#F5B942]" />
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#FEF3C7]">
              Portfolio · 2026 Edition
            </span>
          </div>

          <h1 className="hero-reveal font-display font-medium text-[clamp(3.1rem,7vw,5.8rem)] leading-[0.98] tracking-[-0.04em] text-[#FEF9E7]">
            <span className="block">Harman</span>
            <span className="block font-editorial italic font-normal text-[1.12em] tracking-[-0.01em] text-gold-shimmer">
              Sadhwani
            </span>
          </h1>

          <p className="hero-reveal mt-5 font-mono text-[12px] sm:text-[13px] uppercase tracking-[0.2em] text-[#D4B97A]">
            {brand.tagline}
          </p>

          <p className="hero-reveal mt-4 max-w-xl text-[15px] sm:text-[16px] leading-[1.65] text-[#C9BDA7]">
            {brand.bio}
          </p>

          <div className="hero-reveal mt-8 flex flex-wrap items-center gap-3.5">
            <button
              onClick={onExploreWorks}
              className="btn-gold px-7 py-3.5 text-[13.5px] inline-flex items-center gap-2"
            >
              <span>Enter Spiral Works</span>
              <ArrowDownRight className="w-4 h-4" />
            </button>

            <button
              onClick={onConnect}
              className="glass-pill-gold rounded-full px-6 py-3.5 text-[13.5px] font-medium text-[#FEF9E7] inline-flex items-center gap-2"
            >
              <span>Start a brief</span>
              <ArrowUpRight className="w-4 h-4 text-[#F5B942]" />
            </button>
          </div>

          {/* Crisp Portfolio Metrics */}
          <div className="hero-reveal mt-12 pt-7 border-t border-[#F5B942]/18 w-full grid grid-cols-2 sm:grid-cols-4 gap-6">
            {brand.stats.map((st) => (
              <div key={st.label}>
                <div className="font-display text-[26px] sm:text-[30px] font-medium tracking-[-0.03em] text-gold-static tabular-nums">
                  {st.value}
                </div>
                <div className="text-[11.5px] text-[#B8AA92] mt-0.5">{st.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right 5 Cols: Floating Obsidian & Gold Studio Portrait Frame */}
        <div className="hero-reveal lg:col-span-5 flex justify-center lg:justify-end">
          <div className="relative w-full max-w-[380px] aspect-[4/5] rounded-2xl overflow-hidden border border-[#F5B942]/30 bg-[#0C0906] shadow-[0_32px_100px_-16px_rgba(0,0,0,0.92),0_0_60px_-20px_rgba(245,185,66,0.28)] group">
            <img
              src={brand.portrait}
              alt="Harman Sadhwani"
              className="w-full h-full object-cover object-top transition-transform duration-1000 group-hover:scale-[1.03]"
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'linear-gradient(180deg, rgba(7,6,4,0.12) 0%, transparent 40%, rgba(7,6,4,0.92) 100%)',
              }}
            />
            <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#FDE68A]/70 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#F5B942]">
                  ● Harman Sadhwani
                </span>
                <span className="block font-display text-[15px] font-semibold text-[#FEF9E7] mt-0.5">
                  AI &amp; 3D Systems Architect
                </span>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-[#070604]/80 border border-[#F5B942]/30 font-mono text-[10px] text-[#FDE68A]">
                IN · REMOTE
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Stitch-Style Minimal Accretion HUD Control */}
      <div className="absolute bottom-5 right-5 z-20 hidden sm:flex items-center gap-3 px-4 py-2 rounded-full glass-bronze">
        <button
          onClick={() => setPaused((p) => !p)}
          className="text-[#FDE68A] hover:text-white flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider"
          aria-label={paused ? 'Play accretion disk' : 'Pause accretion disk'}
        >
          {paused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
          <span>{paused ? 'Play' : 'Pause'}</span>
        </button>
        <span className="h-3 w-[1px] bg-[#F5B942]/25" />
        <label className="flex items-center gap-2 text-[10.5px] font-mono text-[#B8AA92]">
          <span>Tilt</span>
          <input
            type="range"
            min={6}
            max={34}
            value={tiltDeg}
            onChange={(e) => setTiltDeg(Number(e.target.value))}
            className="stitch-scrubber w-20"
            aria-label="Accretion disk tilt"
          />
          <span className="text-[#FDE68A] w-7 tabular-nums">{tiltDeg}°</span>
        </label>
      </div>

      {/* Bottom Fade */}
      <div
        className="absolute inset-x-0 bottom-0 h-20 pointer-events-none"
        style={{ background: 'linear-gradient(0deg, #070604 0%, transparent 100%)' }}
        aria-hidden="true"
      />
    </section>
  );
}
