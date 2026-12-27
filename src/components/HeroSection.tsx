import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowDownRight, ArrowUpRight, Sparkles } from 'lucide-react';
import { studioData } from '../data/studioData';
import { blur, motionTransition } from '../lib/animateTokens';
import { CountingStat, PressButton, TiltFrame } from './animate/Primitives';

interface HeroSectionProps {
  onExploreWorks: () => void;
  onConnect: () => void;
}

const ROTATING_FOCUS = [
  'Agentic AI Systems',
  'Full-Stack Products',
  'Real-Time 3D WebGL',
  'Autonomous Dev Tools',
];

// Brand-new monumental centered editorial hero — completely distinct from previous layout
export default function HeroSection({ onExploreWorks, onConnect }: HeroSectionProps) {
  const { brand } = studioData;
  const reduce = useReducedMotion();
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const t = window.setInterval(() => setIdx((i) => (i + 1) % ROTATING_FOCUS.length), 2800);
    return () => window.clearInterval(t);
  }, [reduce]);

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] w-full flex flex-col justify-between pt-28 pb-10 px-4 sm:px-8 bg-[#050505] overflow-hidden"
    >
      {/* Subtle architectural grid & warm atmospheric zenith glow */}
      <div
        className="absolute inset-0 pointer-events-none opacity-45"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.045) 1px, transparent 1px)',
          backgroundSize: '84px 84px',
        }}
        aria-hidden="true"
      />
      <div
        className="absolute top-[-160px] left-1/2 -translate-x-1/2 w-[920px] h-[540px] rounded-full blur-[150px] pointer-events-none opacity-28"
        style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0.08) 45%, transparent 72%)' }}
        aria-hidden="true"
      />

      {/* Center Monumental Typography & Compact Profile Strip */}
      <div className="relative z-10 max-w-6xl mx-auto w-full my-auto flex flex-col items-center text-center pt-6 pb-10">
        {/* Status Pill with Rotating Focus */}
        <div className="hero-reveal inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#0E0E0E]/90 border border-white/24 mb-8">
          <Sparkles className="w-3.5 h-3.5 text-white" />
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-400">
            Building
          </span>
          <span className="inline-grid items-center font-mono text-[11px] uppercase tracking-[0.18em]">
            {ROTATING_FOCUS.map((f) => (
              <span key={f} className="col-start-1 row-start-1 invisible pointer-events-none">
                {f}
              </span>
            ))}
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={ROTATING_FOCUS[idx]}
                initial={{ opacity: 0, filter: blur.icon, y: reduce ? 0 : 6 }}
                animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
                exit={{ opacity: 0, filter: blur.icon, y: reduce ? 0 : -6, transition: motionTransition.swap }}
                transition={motionTransition.reveal}
                className="col-start-1 row-start-1 text-white"
              >
                {ROTATING_FOCUS[idx]}
              </motion.span>
            </AnimatePresence>
          </span>
        </div>

        {/* Full-Width Display Name */}
        <h1 className="hero-reveal font-display font-medium text-[clamp(3.6rem,11vw,8.8rem)] leading-[0.9] tracking-[-0.045em] text-white">
          <span className="block">Harman</span>
          <span className="block font-editorial italic font-normal text-[1.08em] tracking-[-0.015em] text-mono-shimmer">
            Sadhwani
          </span>
        </h1>

        {/* Clean Centered Editorial Bio */}
        <p className="hero-reveal mt-7 max-w-xl text-[15.5px] sm:text-[17px] leading-[1.65] text-neutral-300">
          I turn practical problems into working AI agents, developer tools, and full-stack products. BCA scholar, hackathon builder &amp; open-source contributor.
        </p>

        {/* Horizontal Interactive Profile Pill + Actions */}
        <div className="hero-reveal mt-9 flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <TiltFrame maxTilt={8}>
            <div className="inline-flex items-center gap-3 pl-1.5 pr-5 py-1.5 rounded-full bg-[#101010]/92 border border-white/28 shadow-[0_14px_40px_rgba(0,0,0,0.55)]">
              <img
                src={brand.portrait}
                alt="Harman Sadhwani"
                className="w-10 h-10 rounded-full object-cover object-top border border-white/50"
              />
              <div className="text-left">
                <div className="font-display text-[13px] font-semibold text-white leading-tight">
                  AI/ML Full-Stack Developer
                </div>
                <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-300">
                  India · Global Remote
                </div>
              </div>
            </div>
          </TiltFrame>

          <div className="flex items-center gap-2.5">
            <PressButton
              onClick={onExploreWorks}
              className="btn-mono px-6 py-3.5 text-[13.5px] inline-flex items-center gap-2"
            >
              <span>View Work</span>
              <ArrowDownRight className="w-4 h-4" />
            </PressButton>
            <PressButton
              onClick={onConnect}
              className="glass-pill-mono rounded-full px-6 py-3.5 text-[13.5px] font-medium text-white inline-flex items-center gap-2"
            >
              <span>Let’s talk</span>
              <ArrowUpRight className="w-4 h-4 text-white" />
            </PressButton>
          </div>
        </div>
      </div>

      {/* Bottom Hairline-Ruled 4-Column Stat Bar */}
      <div className="hero-reveal relative z-10 max-w-6xl mx-auto w-full pt-7 border-t border-white/18 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-white/16">
        {brand.stats.map((st, i) => (
          <div
            key={st.label}
            className={`${i === 0 ? 'lg:pr-8' : 'lg:px-8'} ${i === 3 ? 'lg:pl-8 lg:pr-0' : ''} text-center lg:text-left`}
          >
            <div className="font-display text-[30px] sm:text-[36px] font-medium tracking-[-0.035em] text-white leading-none">
              <CountingStat value={st.value} />
            </div>
            <div className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-neutral-500 mt-2">
              {st.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
