import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from 'motion/react';
import { Pause, Play } from 'lucide-react';
import { skillsCategories } from '../data/studioData';
import { blur, motionTransition, shift, spring } from '../lib/animateTokens';
import { PressButton, SectionReveal, useCanHover } from './animate/Primitives';

export default function GyroscopeStackSection() {
  const orbitSkills = useMemo(() => {
    return skillsCategories.flatMap((c) => c.skills).slice(0, 15);
  }, []);

  const rings = useMemo(
    () => [
      { radius: 118, count: 4, tiltX: 0.48, tiltZ: -0.34, speed: 1 },
      { radius: 178, count: 5, tiltX: -0.52, tiltZ: 0.4, speed: -0.78 },
      { radius: 238, count: 6, tiltX: 0.24, tiltZ: 0.62, speed: 0.56 },
    ],
    []
  );

  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const ringsSvgRef = useRef<SVGSVGElement>(null);
  const nodeRefs = useRef<(HTMLDivElement | null)[]>([]);

  const inView = useInView(sectionRef, { amount: 0.08 });
  const reduce = useReducedMotion();
  const canHover = useCanHover();

  const [isPlaying, setIsPlaying] = useState(true);
  const [activeNodeIdx, setActiveNodeIdx] = useState(0);
  const [scrubberVal, setScrubberVal] = useState(0);
  const [selectedCat, setSelectedCat] = useState(skillsCategories[0].id);

  const progressRef = useRef(0);
  const isPlayingRef = useRef(isPlaying);
  const activeNodeRef = useRef(0);
  const inViewRef = useRef(inView);
  isPlayingRef.current = isPlaying;
  inViewRef.current = inView;

  // Rule A4: pauses off-screen, on hidden tab, and under reduced motion
  useEffect(() => {
    if (reduce) return;
    let raf = 0;
    let last = performance.now();

    const rotate3D = (x: number, y: number, z: number, rx: number, rz: number) => {
      const y1 = y * Math.cos(rx) - z * Math.sin(rx);
      const z1 = y * Math.sin(rx) + z * Math.cos(rx);
      const x2 = x * Math.cos(rz) - y1 * Math.sin(rz);
      const y2 = x * Math.sin(rz) + y1 * Math.cos(rz);
      return { x: x2, y: y2, z: z1 };
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      if (inViewRef.current && !document.hidden) {
        if (isPlayingRef.current) {
          progressRef.current = (progressRef.current + dt * 0.06) % 1;
        }

        const stage = stageRef.current;
        if (stage) {
          const w = stage.clientWidth;
          const h = stage.clientHeight;
          const cx = w / 2;
          const cy = h * 0.49;
          const rScale = Math.min(1, Math.max(0.58, w / 660));
          const baseSpin = progressRef.current * Math.PI * 2;

          let svgHtml = '';
          rings.forEach((ring, rIdx) => {
            const rx = ring.tiltX + Math.sin(baseSpin) * 0.16;
            const rz = ring.tiltZ + Math.cos(baseSpin) * 0.14;
            const r = ring.radius * rScale;
            let d = '';
            for (let s = 0; s <= 64; s++) {
              const a = (s / 64) * Math.PI * 2;
              const p = rotate3D(Math.cos(a) * r, 0, Math.sin(a) * r, rx, rz);
              const persp = 760 / (760 - p.z);
              d += `${s === 0 ? 'M' : 'L'}${(cx + p.x * persp).toFixed(1)},${(cy + p.y * persp).toFixed(1)} `;
            }
            svgHtml += `<path d="${d} Z" stroke="rgba(245,185,66,${0.18 + rIdx * 0.08})" stroke-width="1.2" fill="none" />`;
          });
          if (ringsSvgRef.current) {
            ringsSvgRef.current.innerHTML = svgHtml;
          }

          let globalIdx = 0;
          let bestIdx = 0;
          let bestZ = -Infinity;

          rings.forEach((ring) => {
            const rx = ring.tiltX + Math.sin(baseSpin) * 0.16;
            const rz = ring.tiltZ + Math.cos(baseSpin) * 0.14;
            const r = ring.radius * rScale;

            for (let i = 0; i < ring.count; i++) {
              const el = nodeRefs.current[globalIdx];
              if (el) {
                const angle = (i / ring.count) * Math.PI * 2 + baseSpin * ring.speed;
                const p = rotate3D(Math.cos(angle) * r, 0, Math.sin(angle) * r, rx, rz);
                const persp = 760 / (760 - p.z);
                const sx = p.x * persp;
                const sy = p.y * persp;
                const s = 0.68 + 0.42 * ((p.z + 240) / 480);
                const opacity = 0.18 + 0.82 * Math.pow((p.z + 240) / 480, 1.35);

                el.style.transform = `translate(-50%, -50%) translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) scale(${s.toFixed(3)})`;
                el.style.opacity = opacity.toFixed(3);
                el.style.zIndex = String(Math.round(500 + p.z));

                if (p.z > bestZ) {
                  bestZ = p.z;
                  bestIdx = globalIdx;
                }
              }
              globalIdx++;
            }
          });

          if (bestIdx !== activeNodeRef.current) {
            activeNodeRef.current = bestIdx;
            setActiveNodeIdx(bestIdx);
          }
          setScrubberVal(Math.round(progressRef.current * 1000));
        }
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduce, rings]);

  const activeSkill = orbitSkills[activeNodeIdx] || orbitSkills[0];
  const currentCat = skillsCategories.find((c) => c.id === selectedCat) || skillsCategories[0];

  return (
    <section
      id="stack"
      ref={sectionRef}
      className="relative bg-[#0B0906] text-[#FEF9E7] py-24 sm:py-28 px-4 sm:px-8 border-t border-[#F5B942]/12 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left 7 Cols: Live 3D Orbital Gyroscope */}
        <SectionReveal className="lg:col-span-7">
          <div
            ref={stageRef}
            className="relative w-full h-[460px] sm:h-[520px] rounded-3xl border border-[#F5B942]/18 bg-[#070604] overflow-hidden gold-grain shadow-[0_32px_90px_-20px_rgba(0,0,0,0.88)]"
          >
            <div
              className="absolute top-[49%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full blur-2xl pointer-events-none"
              style={{
                background: 'radial-gradient(circle, rgba(245,185,66,0.45) 0%, transparent 72%)',
              }}
              aria-hidden="true"
            />
            <div className="absolute top-[49%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full border border-[#FDE68A]/50 bg-[#14100A] flex items-center justify-center z-10 pointer-events-none">
              <span className="w-2.5 h-2.5 rotate-45 bg-[#F5B942] shadow-[0_0_14px_#F5B942]" />
            </div>

            <svg
              ref={ringsSvgRef}
              className="absolute inset-0 w-full h-full pointer-events-none"
            />

            {!reduce ? (
              orbitSkills.map((skill, idx) => {
                const isFocal = idx === activeNodeIdx;
                const shortName = skill.name
                  .replace(' (Model Context Protocol)', '')
                  .replace('React & React Three Fiber', 'React & R3F')
                  .replace('Desktop & Browser Automation', 'OS Automation')
                  .replace('Tailwind CSS & Modern Styling', 'Tailwind CSS')
                  .replace('LLM APIs & Cloud Models', 'LLM APIs')
                  .replace('Three.js & WebGL', 'Three.js')
                  .replace('GSAP & ScrollTrigger', 'GSAP');
                return (
                  <div
                    key={skill.name}
                    ref={(el) => {
                      nodeRefs.current[idx] = el;
                    }}
                    onPointerEnter={
                      canHover
                        ? () => {
                            setActiveNodeIdx(idx);
                            activeNodeRef.current = idx;
                          }
                        : undefined
                    }
                    className={`absolute top-[49%] left-1/2 px-3 py-1.5 rounded-xl border transition-colors cursor-default select-none whitespace-nowrap ${
                      isFocal
                        ? 'bg-[#1B140B] border-[#FDE68A] shadow-[0_0_28px_rgba(245,185,66,0.45)]'
                        : 'bg-[#0F0C08] border-[#F5B942]/28'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[9.5px] font-bold text-[#F5B942]">
                        {skill.iconTag}
                      </span>
                      <span className="font-display text-[11.5px] font-semibold text-[#FEF9E7]">
                        {shortName}
                      </span>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="absolute inset-0 p-8 flex flex-wrap items-center justify-center gap-2.5 content-center">
                {orbitSkills.map((skill) => (
                  <div
                    key={skill.name}
                    className="px-3 py-1.5 rounded-xl border bg-[#0F0C08] border-[#F5B942]/28 text-[12px] text-[#FEF9E7]"
                  >
                    {skill.name}
                  </div>
                ))}
              </div>
            )}

            {!reduce && (
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-[800] w-[calc(100%-2rem)] max-w-[380px] px-4 py-2 rounded-full glass-bronze flex items-center gap-3">
                <PressButton
                  onClick={() => setIsPlaying((p) => !p)}
                  className="text-[#FDE68A] hover:text-white flex items-center gap-1.5 text-[10.5px] font-mono uppercase tracking-wider shrink-0"
                >
                  {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                  <span>{isPlaying ? 'Pause' : 'Play'}</span>
                </PressButton>
                <input
                  type="range"
                  min={0}
                  max={1000}
                  value={scrubberVal}
                  onChange={(e) => {
                    setIsPlaying(false);
                    progressRef.current = Number(e.target.value) / 1000;
                  }}
                  className="stitch-scrubber flex-1"
                  aria-label="Orbit rotation scrubber"
                />
                <span className="font-mono text-[10.5px] text-[#FDE68A] tabular-nums w-9 text-right">
                  {Math.round((scrubberVal / 1000) * 360)}°
                </span>
              </div>
            )}
          </div>
        </SectionReveal>

        {/* Right 5 Cols: Active Focal Skill Readout + Animate UI Gliding Tabs */}
        <SectionReveal delay={0.08} className="lg:col-span-5">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#F5B942] mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F5B942]" />
            <span>Orbital Gyroscope · Capabilities</span>
          </div>
          <h2 className="font-display font-medium text-[clamp(2rem,3.8vw,3rem)] leading-[1.06] tracking-[-0.03em]">
            Engineering{' '}
            <span className="font-editorial italic font-normal text-gold-shimmer">
              Arsenal
            </span>
          </h2>

          {/* Active Orbit Node Card (blur-swapped text per Rule B9) */}
          <div className="mt-6 p-5 rounded-2xl border border-[#F5B942]/30 bg-[#120F0A]">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={activeSkill.name}
                initial={{ opacity: 0, filter: blur.icon }}
                animate={{ opacity: 1, filter: 'blur(0px)' }}
                exit={{ opacity: 0, filter: blur.icon, transition: motionTransition.swap }}
                transition={motionTransition.swap}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#F5B942]">
                    Focal Orbit · {activeSkill.iconTag}
                  </span>
                  <span className="font-mono text-[12px] text-[#FDE68A] tabular-nums">
                    {activeSkill.level}%
                  </span>
                </div>
                <div className="font-display text-[20px] font-semibold text-[#FEF9E7]">
                  {activeSkill.name}
                </div>
                <p className="text-[13px] text-[#B8AA92] mt-1 leading-relaxed">
                  {activeSkill.context}
                </p>
              </motion.div>
            </AnimatePresence>
            {/* Clipped progress bar sliding via translateX (Rule B9: never distorts radius) */}
            <div className="mt-3.5 h-1 w-full rounded-full bg-[#F5B942]/15 overflow-hidden">
              <motion.div
                className="h-full w-full rounded-full bg-gradient-to-r from-[#D97706] via-[#F5B942] to-[#FEF3C7]"
                animate={{ x: `${activeSkill.level - 100}%` }}
                transition={spring.progress}
              />
            </div>
          </div>

          {/* Animate UI Gliding Tab Pills */}
          <div
            role="tablist"
            aria-label="Skill categories"
            className="mt-6 flex flex-wrap gap-1.5"
          >
            {skillsCategories.map((cat) => {
              const active = cat.id === selectedCat;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCat(cat.id)}
                  className={`relative px-3.5 py-1.5 rounded-full text-[12px] font-medium transition-colors focus-visible:ring-2 focus-visible:ring-[#F5B942] ${
                    active
                      ? 'text-[#070604] font-semibold'
                      : 'bg-[#15110C] text-[#B8AA92] border border-[#F5B942]/20 hover:border-[#F5B942]/50'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="stack-tab-pill"
                      transition={spring.selection}
                      className="absolute inset-0 rounded-full bg-[#F5B942]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{cat.title.split('&')[0].trim()}</span>
                </button>
              );
            })}
          </div>

          {/* Directional Sliding Panel Swap (shift.tabs + blur.panel) */}
          <div className="mt-4 min-h-[146px] overflow-hidden">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={currentCat.id}
                initial={{
                  opacity: 0,
                  filter: blur.panel,
                  x: reduce ? 0 : shift.tabs,
                }}
                animate={{
                  opacity: 1,
                  filter: 'blur(0px)',
                  x: 0,
                  transition: motionTransition.panelIn,
                }}
                exit={{
                  opacity: 0,
                  filter: blur.panel,
                  x: reduce ? 0 : -shift.tabs,
                  transition: motionTransition.panelOut,
                }}
                className="grid grid-cols-2 gap-2.5"
              >
                {currentCat.skills.map((sk) => (
                  <div
                    key={sk.name}
                    className="px-3.5 py-2.5 rounded-xl border border-[#F5B942]/12 bg-[#0E0B08] flex items-center justify-between gap-2"
                  >
                    <span className="text-[12.5px] text-[#FEF3C7] truncate">{sk.name}</span>
                    <span className="font-mono text-[10.5px] text-[#D4B97A] tabular-nums shrink-0">
                      {sk.level}%
                    </span>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
