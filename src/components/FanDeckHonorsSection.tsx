import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Pause, Play } from 'lucide-react';
import { achievementsList } from '../data/studioData';
import { PressButton, SectionReveal } from './animate/Primitives';

interface FanDeckHonorsSectionProps {
  onSelectCertificate: (cert: {
    title: string;
    image: string;
    result: string;
    description: string;
  }) => void;
}

export default function FanDeckHonorsSection({
  onSelectCertificate,
}: FanDeckHonorsSectionProps) {
  const COUNT = achievementsList.length;
  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const degRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const inView = useInView(sectionRef, { amount: 0.08 });
  const reduce = useReducedMotion();

  const [isPlaying, setIsPlaying] = useState(true);
  const [activeIdx, setActiveIdx] = useState(0);
  const [scrubberVal, setScrubberVal] = useState(0);
  const [galleryPaused, setGalleryPaused] = useState(false);

  const progressRef = useRef(0);
  const dirRef = useRef(1);
  const targetRef = useRef<number | null>(null);
  const isPlayingRef = useRef(isPlaying);
  const activeIdxRef = useRef(0);
  const inViewRef = useRef(inView);
  isPlayingRef.current = isPlaying;
  inViewRef.current = inView;

  // Rule A4: pauses off-screen, on hidden tab, and under reduced motion
  useEffect(() => {
    if (reduce) return;
    let raf = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      if (inViewRef.current && !document.hidden) {
        if (targetRef.current !== null) {
          const diff = targetRef.current - progressRef.current;
          if (Math.abs(diff) < 0.002) {
            progressRef.current = targetRef.current;
            targetRef.current = null;
          } else {
            progressRef.current += diff * 0.12;
          }
        } else if (isPlayingRef.current) {
          progressRef.current += dt * 0.055 * dirRef.current;
          if (progressRef.current >= 1) {
            progressRef.current = 1;
            dirRef.current = -1;
          } else if (progressRef.current <= 0) {
            progressRef.current = 0;
            dirRef.current = 1;
          }
        }

        const focusIdx = progressRef.current * (COUNT - 1);
        const nearest = Math.round(focusIdx);
        const spread = 0.72 + 0.28 * Math.sin(progressRef.current * Math.PI);

        for (let i = 0; i < COUNT; i++) {
          const el = cardRefs.current[i];
          if (!el) continue;

          const offset = i - focusIdx;
          const lift = Math.exp(-(offset * offset) / 2.0);
          const angle = offset * 7.2 * spread;
          const x = offset * 52 * spread;
          const y = Math.abs(offset) * 9 - lift * 44;
          const z = -Math.abs(offset) * 32 + lift * 90;
          const rotY = -offset * 5.8;
          const s = 0.8 + lift * 0.24;
          const opacity = Math.max(0.18, 0.45 + 0.55 * lift);

          el.style.transform = `translate(-50%, -50%) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotate(${angle.toFixed(1)}deg) rotateY(${rotY.toFixed(1)}deg) scale(${s.toFixed(3)})`;
          el.style.zIndex = String(Math.round(500 - Math.abs(offset) * 12));
          el.style.opacity = opacity.toFixed(3);

          const degEl = degRefs.current[i];
          if (degEl) degEl.textContent = `${Math.round(angle)}°`;
        }

        if (nearest !== activeIdxRef.current) {
          activeIdxRef.current = nearest;
          setActiveIdx(nearest);
        }
        setScrubberVal(Math.round(progressRef.current * 1000));
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [COUNT, reduce]);

  const activeHonor = achievementsList[activeIdx] || achievementsList[0];
  const rowA = achievementsList.slice(0, 7);
  const rowB = achievementsList.slice(7);

  const handleCardClick = (idx: number) => {
    const item = achievementsList[idx];
    if (idx === activeIdx) {
      onSelectCertificate({
        title: item.title,
        image: item.certificateRef,
        result: item.result,
        description: item.description,
      });
    } else {
      targetRef.current = idx / (COUNT - 1);
      setIsPlaying(false);
    }
  };

  return (
    <section
      id="honors"
      ref={sectionRef}
      className="relative bg-[#070604] text-[#FEF9E7] py-24 sm:py-28 border-t border-[#F5B942]/12 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <SectionReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#F5B942] mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F5B942]" />
              <span>Verified Credentials · 14 Certificates</span>
            </div>
            <h2 className="font-display font-medium text-[clamp(2.2rem,4.5vw,3.5rem)] leading-[1.06] tracking-[-0.03em]">
              Honors &amp;{' '}
              <span className="font-editorial italic font-normal text-gold-shimmer">
                Recognition
              </span>
            </h2>
          </div>

          <PressButton
            onClick={() =>
              onSelectCertificate({
                title: activeHonor.title,
                image: activeHonor.certificateRef,
                result: activeHonor.result,
                description: activeHonor.description,
              })
            }
            className="self-start md:self-auto px-5 py-2.5 rounded-full glass-pill-gold text-[13px] font-medium text-[#FEF3C7] inline-flex items-center gap-2 focus-visible:ring-2 focus-visible:ring-[#F5B942]"
          >
            <span>Inspect active certificate</span>
            <ArrowUpRight className="w-4 h-4 text-[#F5B942]" />
          </PressButton>
        </SectionReveal>

        {!reduce && (
          <div
            className="relative w-full h-[460px] sm:h-[520px] rounded-3xl border border-[#F5B942]/18 bg-[#0B0906] overflow-hidden gold-grain shadow-[0_32px_90px_-20px_rgba(0,0,0,0.9)]"
            style={{ perspective: '1300px' }}
          >
            <div className="absolute inset-0" style={{ transformStyle: 'preserve-3d' }}>
              {achievementsList.map((item, idx) => {
                const isFocal = idx === activeIdx;
                return (
                  <button
                    key={item.id}
                    ref={(el) => {
                      cardRefs.current[idx] = el;
                    }}
                    type="button"
                    onClick={() => handleCardClick(idx)}
                    className={`absolute top-[46%] left-1/2 w-[220px] sm:w-[270px] rounded-2xl overflow-hidden text-left transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FDE68A] ${
                      isFocal
                        ? 'border border-[#FDE68A]/85 bg-[#19130B] shadow-[0_0_48px_rgba(245,185,66,0.34)]'
                        : 'border border-[#F5B942]/22 bg-[#110E0A]'
                    }`}
                  >
                    <div className="px-3 py-2 bg-[#14100A] flex items-center justify-between border-b border-[#F5B942]/18 font-mono text-[10px] text-[#C9BDA7]">
                      <span className="text-[#FDE68A]">
                        C-{String(idx + 1).padStart(2, '0')}
                      </span>
                      <span
                        ref={(el) => {
                          degRefs.current[idx] = el;
                        }}
                        className="tabular-nums"
                      >
                        0°
                      </span>
                    </div>
                    <div className="relative h-[155px] sm:h-[185px] bg-[#070604] overflow-hidden">
                      <img
                        src={item.certificateRef}
                        alt={item.title}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                      <div
                        className="absolute inset-0"
                        style={{
                          background:
                            'linear-gradient(180deg, transparent 50%, rgba(7,6,4,0.92) 100%)',
                        }}
                      />
                      <span className="absolute bottom-2 left-3 px-2.5 py-0.5 rounded-full bg-[#070604]/85 border border-[#F5B942]/35 font-mono text-[9.5px] uppercase tracking-wider text-[#FDE68A]">
                        {item.badgeLabel}
                      </span>
                    </div>
                    <div className="p-3.5">
                      <div className="font-display text-[13px] font-semibold text-[#FEF9E7] line-clamp-1">
                        {item.title}
                      </div>
                      <div className="text-[11px] text-[#B8AA92] mt-0.5 line-clamp-1">
                        {item.result}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-[800] w-[calc(100%-2rem)] max-w-[500px] px-4 py-2.5 rounded-full glass-bronze flex items-center gap-3">
              <PressButton
                onClick={() => setIsPlaying((p) => !p)}
                className="text-[#FDE68A] hover:text-white flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider shrink-0"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span className="hidden sm:inline">{isPlaying ? 'Pause' : 'Play'}</span>
              </PressButton>
              <input
                type="range"
                min={0}
                max={1000}
                value={scrubberVal}
                onChange={(e) => {
                  setIsPlaying(false);
                  targetRef.current = null;
                  progressRef.current = Number(e.target.value) / 1000;
                }}
                className="stitch-scrubber flex-1"
                aria-label="Honors fan deck scrubber"
              />
              <span className="font-mono text-[11px] text-[#FDE68A] tabular-nums shrink-0">
                {String(activeIdx + 1).padStart(2, '0')} / {COUNT}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Dual-Row Edge-Faded Infinite Certificate Strip */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 flex items-center justify-between mt-16 mb-4">
        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9C8E75]">
          Complete Archive — Click any credential to expand
        </span>
        {!reduce && (
          <PressButton
            onClick={() => setGalleryPaused((p) => !p)}
            className="w-8 h-8 rounded-full glass-pill-gold flex items-center justify-center text-[#FDE68A]"
            aria-label={galleryPaused ? 'Resume archive' : 'Pause archive'}
          >
            {galleryPaused ? <Play className="w-3 h-3 ml-0.5" /> : <Pause className="w-3 h-3" />}
          </PressButton>
        )}
      </div>

      <div className="marquee-mask marquee-pause space-y-3.5 overflow-hidden">
        <div
          className="animate-gallery-left gap-3.5"
          style={{ animationPlayState: galleryPaused || !inView ? 'paused' : undefined }}
        >
          {[...rowA, ...rowA].map((item, idx) => (
            <button
              key={`ra-${item.id}-${idx}`}
              onClick={() =>
                onSelectCertificate({
                  title: item.title,
                  image: item.certificateRef,
                  result: item.result,
                  description: item.description,
                })
              }
              className="group relative w-[240px] h-[152px] shrink-0 rounded-xl overflow-hidden border border-[#F5B942]/18 bg-[#100D09] text-left hover:border-[#FDE68A]/55 transition-colors focus-visible:ring-2 focus-visible:ring-[#F5B942]"
            >
              <img
                src={item.certificateRef}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070604] via-[#070604]/70 to-transparent flex items-end p-3">
                <span className="text-[11px] font-medium text-[#FEF9E7] drop-shadow line-clamp-1">
                  {item.title}
                </span>
              </div>
            </button>
          ))}
        </div>

        <div
          className="animate-gallery-right gap-3.5"
          style={{ animationPlayState: galleryPaused || !inView ? 'paused' : undefined }}
        >
          {[...rowB, ...rowB].map((item, idx) => (
            <button
              key={`rb-${item.id}-${idx}`}
              onClick={() =>
                onSelectCertificate({
                  title: item.title,
                  image: item.certificateRef,
                  result: item.result,
                  description: item.description,
                })
              }
              className="group relative w-[240px] h-[152px] shrink-0 rounded-xl overflow-hidden border border-[#F5B942]/18 bg-[#100D09] text-left hover:border-[#FDE68A]/55 transition-colors focus-visible:ring-2 focus-visible:ring-[#F5B942]"
            >
              <img
                src={item.certificateRef}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070604] via-[#070604]/70 to-transparent flex items-end p-3">
                <span className="text-[11px] font-medium text-[#FEF9E7] drop-shadow line-clamp-1">
                  {item.title}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
