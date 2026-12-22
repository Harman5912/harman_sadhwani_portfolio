import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Gauge, Pause, Play } from 'lucide-react';
import {
  additionalProjects,
  flagshipProjects,
  moreOnGitHub,
  ProjectItem,
} from '../data/studioData';
import { handleSpotlightLeave, handleSpotlightMove } from '../hooks/useSpotlight';

interface SpiralWorksSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

// Directly adapted from Stitch project: Spiral Descent Animation -> SpiralFrames.html
// Populated with all real Harman Sadhwani Flagship & Competition builds
export default function SpiralWorksSection({ onSelectProject }: SpiralWorksSectionProps) {
  const spiralProjects = useMemo(
    () => [...flagshipProjects, ...additionalProjects],
    []
  );

  const stageRef = useRef<HTMLDivElement>(null);
  const backSvgRef = useRef<SVGSVGElement>(null);
  const frontSvgRef = useRef<SVGSVGElement>(null);
  const frameRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const angleLabelRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const [isPlaying, setIsPlaying] = useState(true);
  const [speedIdx, setSpeedIdx] = useState(1);
  const [activeIdx, setActiveIdx] = useState(0);
  const [scrubberVal, setScrubberVal] = useState(0);

  const speeds = [0.5, 1, 2];
  const progressRef = useRef(0);
  const targetProgressRef = useRef<number | null>(null);
  const isPlayingRef = useRef(isPlaying);
  const speedRef = useRef(speeds[speedIdx]);
  const activeIdxRef = useRef(0);

  isPlayingRef.current = isPlaying;
  speedRef.current = speeds[speedIdx];

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const FRAME_COUNT = spiralProjects.length;
    const VERTICAL_STEP = 74;
    const TOTAL_HEIGHT = FRAME_COUNT * VERTICAL_STEP;
    const REVOLUTIONS = 2;
    const ANGLE_STEP = (Math.PI * 2 * REVOLUTIONS) / FRAME_COUNT;

    let raf = 0;
    let last = performance.now();

    const wrapSigned = (val: number, span: number) => {
      let r = ((val % span) + span) % span;
      if (r > span / 2) r -= span;
      return r;
    };

    const renderHelix = (w: number, h: number, camY: number, camAngle: number, radiusX: number, radiusZ: number) => {
      const cx = w / 2;
      const cy = h / 2;
      const backPathParts: string[] = [];
      const frontPathParts: string[] = [];

      const steps = 110;
      let prevBack = false;
      let prevFront = false;

      for (let s = 0; s <= steps; s++) {
        const yOff = -h * 0.62 + (s / steps) * (h * 1.24);
        const worldY = camY + yOff;
        const a = (worldY / TOTAL_HEIGHT) * (Math.PI * 2 * REVOLUTIONS) - camAngle;
        const x = Math.cos(a) * radiusX;
        const z = Math.sin(a) * radiusZ;
        const persp = 860 / (860 - z);
        const px = cx + x * persp;
        const py = cy + yOff * persp;

        if (z < 0) {
          backPathParts.push(`${prevBack ? 'L' : 'M'}${px.toFixed(1)},${py.toFixed(1)}`);
          prevBack = true;
          prevFront = false;
        } else {
          frontPathParts.push(`${prevFront ? 'L' : 'M'}${px.toFixed(1)},${py.toFixed(1)}`);
          prevFront = true;
          prevBack = false;
        }
      }

      if (backSvgRef.current) {
        backSvgRef.current.innerHTML = `<path d="${backPathParts.join(' ')}" fill="none" stroke="rgba(245,185,66,0.16)" stroke-width="1.2" />`;
      }
      if (frontSvgRef.current) {
        frontSvgRef.current.innerHTML = `<path d="${frontPathParts.join(' ')}" fill="none" stroke="rgba(253,230,138,0.34)" stroke-width="1.4" />`;
      }
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      if (targetProgressRef.current !== null) {
        const diff = wrapSigned(targetProgressRef.current - progressRef.current, 1);
        if (Math.abs(diff) < 0.0015) {
          progressRef.current = ((targetProgressRef.current % 1) + 1) % 1;
          targetProgressRef.current = null;
        } else {
          progressRef.current = (((progressRef.current + diff * 0.1) % 1) + 1) % 1;
        }
      } else if (isPlayingRef.current && !prefersReduced) {
        progressRef.current = (progressRef.current + dt * 0.045 * speedRef.current) % 1;
      }

      const stage = stageRef.current;
      if (stage) {
        const w = stage.clientWidth;
        const h = stage.clientHeight;
        const isMobile = w < 640;
        const radiusX = isMobile ? Math.min(132, w * 0.34) : Math.min(280, w * 0.3);
        const radiusZ = isMobile ? 96 : 165;

        const camY = progressRef.current * TOTAL_HEIGHT;
        const camAngle = progressRef.current * Math.PI * 2 * REVOLUTIONS;

        renderHelix(w, h, camY, camAngle, radiusX, radiusZ);

        let bestIdx = 0;
        let bestDist = Infinity;

        for (let i = 0; i < FRAME_COUNT; i++) {
          const el = frameRefs.current[i];
          if (!el) continue;

          const worldY = i * VERTICAL_STEP;
          const relY = wrapSigned(worldY - camY, TOTAL_HEIGHT);
          const angle = i * ANGLE_STEP - camAngle;

          const x = Math.cos(angle) * radiusX;
          const z = Math.sin(angle) * radiusZ;
          const persp = 860 / (860 - z);
          const sx = x * persp;
          const sy = relY * persp;

          const normZ = (z + radiusZ) / (2 * radiusZ);
          const verticalFade = Math.max(0, 1 - Math.abs(relY) / (h * 0.62));
          const scale = (0.64 + 0.42 * normZ) * (0.78 + 0.22 * verticalFade);
          const opacity = Math.max(0.08, (0.24 + 0.76 * normZ) * verticalFade);
          const rotY = -Math.sin(angle) * 20;

          el.style.transform = `translate(-50%, -50%) translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) rotateY(${rotY.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
          el.style.opacity = opacity.toFixed(3);
          el.style.zIndex = String(Math.round(500 + z));

          const deg = (((Math.round((angle * 180) / Math.PI) % 360) + 360) % 360);
          const aEl = angleLabelRefs.current[i];
          if (aEl) aEl.textContent = `${deg}°`;

          const distScore = Math.abs(relY) + (1 - normZ) * 90;
          if (distScore < bestDist) {
            bestDist = distScore;
            bestIdx = i;
          }
        }

        if (bestIdx !== activeIdxRef.current) {
          activeIdxRef.current = bestIdx;
          setActiveIdx(bestIdx);
        }
        setScrubberVal(Math.round(progressRef.current * 1000));
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [spiralProjects]);

  const activeProject = spiralProjects[activeIdx] || spiralProjects[0];

  const handleFrameClick = (idx: number, project: ProjectItem) => {
    if (idx === activeIdx) {
      onSelectProject(project);
    } else {
      targetProgressRef.current = idx / spiralProjects.length;
      setIsPlaying(false);
    }
  };

  return (
    <section
      id="works"
      className="relative bg-[#070604] text-[#FEF9E7] py-24 sm:py-28 overflow-hidden border-t border-[#F5B942]/12"
    >
      {/* Golden Ambient Center Glow */}
      <div
        className="absolute top-28 left-1/2 -translate-x-1/2 w-[680px] h-[480px] rounded-full blur-[140px] pointer-events-none opacity-20"
        style={{ background: 'radial-gradient(circle, #F5B942 0%, transparent 68%)' }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#F5B942] mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F5B942]" />
              <span>Spiral Descent Archive · Stitch Engine</span>
            </div>
            <h2 className="font-display font-medium text-[clamp(2.2rem,4.6vw,3.6rem)] leading-[1.04] tracking-[-0.03em]">
              Selected{' '}
              <span className="font-editorial italic font-normal text-gold-shimmer">
                Works
              </span>
            </h2>
          </div>

          <p className="text-[14px] text-[#B8AA92] max-w-md leading-relaxed">
            Orbit through every flagship &amp; competition system on the helical spine. Click any frame to focus it, or open the focal frame for live video &amp; architecture.
          </p>
        </div>

        {/* Live 3D Spiral Descent Stage (from Stitch SpiralFrames.html) */}
        <div
          ref={stageRef}
          className="relative w-full h-[540px] sm:h-[600px] rounded-3xl border border-[#F5B942]/18 bg-[#0B0906]/90 overflow-hidden gold-grain shadow-[0_32px_90px_-20px_rgba(0,0,0,0.9)]"
          style={{ perspective: '1200px' }}
        >
          {/* Central Spine Line */}
          <div
            className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[1px] bg-gradient-to-b from-transparent via-[#F5B942]/30 to-transparent pointer-events-none"
            aria-hidden="true"
          />

          {/* Back Helix Rail SVG */}
          <svg
            ref={backSvgRef}
            className="absolute inset-0 w-full h-full pointer-events-none z-0"
          />

          {/* Spiraling Project Frames */}
          <div className="absolute inset-0" style={{ transformStyle: 'preserve-3d' }}>
            {spiralProjects.map((proj, idx) => {
              const isFocal = idx === activeIdx;
              return (
                <button
                  key={proj.id}
                  ref={(el) => {
                    frameRefs.current[idx] = el;
                  }}
                  type="button"
                  onClick={() => handleFrameClick(idx, proj)}
                  className={`absolute top-1/2 left-1/2 w-[176px] sm:w-[228px] rounded-xl overflow-hidden text-left transition-colors duration-300 focus:outline-none ${
                    isFocal
                      ? 'border border-[#FDE68A]/75 bg-[#16120B] shadow-[0_0_40px_rgba(245,185,66,0.28)]'
                      : 'border border-[#F5B942]/20 bg-[#100D09]/92 hover:border-[#F5B942]/50'
                  }`}
                >
                  <div className="px-2.5 py-1.5 flex items-center justify-between border-b border-[#F5B942]/12 font-mono text-[9.5px] text-[#C9BDA7]">
                    <span className="text-[#FDE68A]">
                      F-{String(idx + 1).padStart(2, '0')}
                    </span>
                    <span
                      ref={(el) => {
                        angleLabelRefs.current[idx] = el;
                      }}
                      className="tabular-nums"
                    >
                      0°
                    </span>
                  </div>
                  <div className="relative h-[86px] sm:h-[104px] bg-[#070604] overflow-hidden">
                    <img
                      src={proj.image}
                      alt={proj.name}
                      className="w-full h-full object-cover opacity-85"
                      loading="lazy"
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(180deg, transparent 35%, rgba(7,6,4,0.92) 100%)',
                      }}
                    />
                    <span className="absolute bottom-1.5 left-2.5 font-mono text-[9px] uppercase tracking-wider text-[#FDE68A]">
                      {proj.category}
                    </span>
                  </div>
                  <div className="px-2.5 py-2 flex items-center justify-between gap-2">
                    <span className="font-display text-[12px] font-semibold text-[#FEF9E7] truncate">
                      {proj.name}
                    </span>
                    <ArrowUpRight className="w-3 h-3 text-[#F5B942] shrink-0" />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Front Helix Rail SVG */}
          <svg
            ref={frontSvgRef}
            className="absolute inset-0 w-full h-full pointer-events-none z-[700]"
          />

          {/* Top-Left Live Focal Readout */}
          <div className="absolute top-4 left-4 z-[800] px-3.5 py-2 rounded-xl glass-bronze flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-[#F5B942] shadow-[0_0_8px_#F5B942]" />
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#B8AA92]">
                Frame {String(activeIdx + 1).padStart(2, '0')} / {spiralProjects.length}
              </div>
              <div className="font-display text-[13px] font-semibold text-[#FEF9E7]">
                {activeProject.name}
              </div>
            </div>
          </div>

          {/* Bottom Interactive Controls HUD (Stitch pattern) */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-[800] w-[calc(100%-2rem)] max-w-[540px] px-4 py-2.5 rounded-full glass-bronze flex items-center gap-3 sm:gap-4">
            <button
              onClick={() => setIsPlaying((p) => !p)}
              className="text-[#FDE68A] hover:text-white flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider shrink-0"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{isPlaying ? 'Pause' : 'Play'}</span>
            </button>

            <input
              type="range"
              min={0}
              max={1000}
              value={scrubberVal}
              onChange={(e) => {
                setIsPlaying(false);
                targetProgressRef.current = null;
                progressRef.current = Number(e.target.value) / 1000;
              }}
              className="stitch-scrubber flex-1"
              aria-label="Spiral scrub timeline"
            />

            <button
              onClick={() => setSpeedIdx((s) => (s + 1) % speeds.length)}
              className="inline-flex items-center gap-1 font-mono text-[11px] text-[#D4B97A] hover:text-white shrink-0 tabular-nums"
              title="Cycle spiral speed"
            >
              <Gauge className="w-3.5 h-3.5" />
              <span>{speeds[speedIdx]}×</span>
            </button>

            <button
              onClick={() => onSelectProject(activeProject)}
              className="px-3.5 py-1 rounded-full bg-[#F5B942] text-[#070604] text-[11px] font-semibold shrink-0 hover:bg-[#FDE68A] transition-colors"
            >
              Open
            </button>
          </div>
        </div>

        {/* 06 Featured AI Products Grid (3 Video Reels + 3 Obsidian-Gold Product Cards) */}
        <div className="mt-14">
          <div className="flex items-center justify-between mb-6">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B8AA92]">
              06 Featured AI Products — Click any card to inspect architecture
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {flagshipProjects.map((project) => (
              <button
                key={project.id}
                onClick={() => onSelectProject(project)}
                onMouseMove={handleSpotlightMove}
                onMouseLeave={handleSpotlightLeave}
                className="spotlight-card group rounded-2xl overflow-hidden border border-[#F5B942]/18 bg-[#100D09] text-left hover:border-[#FDE68A]/50 transition-colors flex flex-col h-full"
              >
                {project.video ? (
                  <div className="relative aspect-[16/10] w-full shrink-0 bg-[#070604] overflow-hidden">
                    <video
                      src={project.video}
                      poster={project.image}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background:
                          'linear-gradient(180deg, transparent 58%, rgba(7,6,4,0.82) 100%)',
                      }}
                    />
                  </div>
                ) : (
                  <div className="relative aspect-[16/10] w-full shrink-0 bg-[#070604] overflow-hidden border-b border-[#F5B942]/12">
                    <img
                      src={project.image}
                      alt={project.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                )}
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="font-mono text-[9.5px] uppercase tracking-wider text-[#FDE68A] px-2.5 py-0.5 rounded-full bg-[#F5B942]/10 border border-[#F5B942]/28">
                        {project.status}
                      </span>
                      <span className="font-mono text-[10px] text-[#9C8E75] tabular-nums">
                        {project.year}
                      </span>
                    </div>
                    <h3 className="font-display text-[17px] font-semibold text-[#FEF9E7]">
                      {project.name}
                    </h3>
                    <p className="text-[12.5px] text-[#A89A82] mt-1 line-clamp-2">
                      {project.description}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-[#F5B942]/10">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#D4B97A] truncate pr-2">
                      {project.technologies.slice(0, 2).join(' · ')}
                    </span>
                    <span className="circle-arrow-btn !w-8 !h-8 shrink-0">
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* More on GitHub pill strip from Portfolio PDF page 2 */}
          <div className="mt-8 pt-6 border-t border-[#F5B942]/12 flex flex-wrap items-center gap-3">
            <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#9C8E75] mr-2">
              More on GitHub
            </span>
            {moreOnGitHub.map((repo) => (
              <a
                key={repo.name}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-1.5 rounded-full glass-pill-gold font-mono text-[11.5px] text-[#FEF3C7] inline-flex items-center gap-1.5"
              >
                <span>{repo.name}</span>
                <ArrowUpRight className="w-3 h-3 text-[#F5B942]" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
