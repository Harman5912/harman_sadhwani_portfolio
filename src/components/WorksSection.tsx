import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
  Grid,
  Orbit,
} from 'lucide-react';
import { additionalProjects, flagshipProjects, ProjectItem } from '../data/studioData';
import RevealHeading from './RevealHeading';

interface WorksSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export default function WorksSection({ onSelectProject }: WorksSectionProps) {
  const allProjects = useMemo(() => [...flagshipProjects, ...additionalProjects], []);
  const [viewMode, setViewMode] = useState<'spiral' | 'grid'>('spiral');
  const [spiralIndex, setSpiralIndex] = useState(0);
  const [archiveOpen, setArchiveOpen] = useState(false);

  const dragStartX = useRef<number | null>(null);

  const total = allProjects.length;
  const activeProject = allProjects[spiralIndex];

  const stepSpiral = (delta: number) => {
    setSpiralIndex((prev) => (prev + delta + total) % total);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    const dx = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (Math.abs(dx) > 48) {
      stepSpiral(dx < 0 ? 1 : -1);
    }
  };

  // Compute wrapped shortest offset in [-total/2, total/2] for continuous 3D action spiral
  const getSpiralOffset = (idx: number) => {
    let diff = idx - spiralIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <section id="works" className="relative bg-[#070709]/80 py-24 sm:py-28 px-4 sm:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Split Header with View Mode Switcher */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="eyebrow mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626]" />
              <span>Selected Work // 3D Action Spiral</span>
            </div>
            <RevealHeading
              primary="Flagship systems,"
              secondary="in orbital motion."
              className="font-display font-bold text-[clamp(1.85rem,4vw,3rem)] leading-[1.08] tracking-[-0.03em]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded border border-[#1E1E24] bg-[#0D0D11] p-1">
              <button
                onClick={() => setViewMode('spiral')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded text-xs font-medium transition-colors ${
                  viewMode === 'spiral'
                    ? 'bg-[#DC2626] text-white'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <Orbit className="w-3.5 h-3.5" />
                <span>Action Spiral</span>
              </button>
              <button
                onClick={() => setViewMode('grid')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded text-xs font-medium transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-[#DC2626] text-white'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <Grid className="w-3.5 h-3.5" />
                <span>Grid View</span>
              </button>
            </div>

            <button
              onClick={() => setArchiveOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 btn-outline-chrome text-xs font-medium"
            >
              <span>All Prototypes ({additionalProjects.length})</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#DC2626]" />
            </button>
          </div>
        </div>

        {/* 1. 3D ACTION SPIRAL STAGE */}
        {viewMode === 'spiral' ? (
          <div className="relative">
            {/* Helical 3D Viewport */}
            <div
              onPointerDown={handlePointerDown}
              onPointerUp={handlePointerUp}
              className="relative h-[490px] sm:h-[520px] w-full flex items-center justify-center select-none cursor-grab active:cursor-grabbing"
              style={{ perspective: 1450 }}
            >
              {/* Subtle Helical Orbital Guide Rings */}
              <div
                className="absolute w-[620px] h-[620px] rounded-full border border-[#DC2626]/20 pointer-events-none"
                style={{ transform: 'rotateX(76deg)' }}
                aria-hidden="true"
              />
              <div
                className="absolute w-[440px] h-[440px] rounded-full border border-white/10 pointer-events-none"
                style={{ transform: 'rotateX(76deg)' }}
                aria-hidden="true"
              />

              <div
                className="relative w-full h-full flex items-center justify-center"
                style={{ transformStyle: 'preserve-3d' }}
              >
                {allProjects.map((project, idx) => {
                  const offset = getSpiralOffset(idx);
                  const absOffset = Math.abs(offset);
                  if (absOffset > 3) return null;

                  const angleRad = offset * 0.68;
                  const tx = Math.sin(angleRad) * 390;
                  const tz = (Math.cos(angleRad) - 1) * 380;
                  const ty = offset * 38;
                  const rotY = -offset * 24;
                  const scale = offset === 0 ? 1 : Math.max(0.68, 1 - absOffset * 0.14);
                  const opacity = offset === 0 ? 1 : Math.max(0.28, 1 - absOffset * 0.28);
                  const isCenter = offset === 0;

                  return (
                    <article
                      key={project.id}
                      onClick={() => {
                        if (isCenter) {
                          onSelectProject(project);
                        } else {
                          setSpiralIndex(idx);
                        }
                      }}
                      className={`absolute w-[88vw] max-w-[430px] arch-card overflow-hidden cursor-pointer text-left transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        isCenter
                          ? 'border-[#DC2626]/70 shadow-[0_32px_90px_rgba(0,0,0,0.9),0_0_45px_rgba(220,38,38,0.22)]'
                          : 'border-[#1E1E24] hover:border-zinc-500'
                      }`}
                      style={{
                        transform: `translate3d(${tx}px, ${ty}px, ${tz}px) rotateY(${rotY}deg) scale(${scale})`,
                        opacity,
                        zIndex: 30 - absOffset * 5,
                      }}
                    >
                      <div className="relative aspect-[16/10] bg-black overflow-hidden border-b border-[#1E1E24]">
                        {project.video && isCenter ? (
                          <video
                            src={project.video}
                            poster={project.image}
                            autoPlay
                            loop
                            muted
                            playsInline
                            onLoadedMetadata={(e) => {
                              e.currentTarget.muted = true;
                              e.currentTarget.volume = 0;
                            }}
                            onVolumeChange={(e) => {
                              if (!e.currentTarget.muted || e.currentTarget.volume !== 0) {
                                e.currentTarget.muted = true;
                                e.currentTarget.volume = 0;
                              }
                            }}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <img
                            src={project.image}
                            alt={project.name}
                            className="w-full h-full object-cover"
                          />
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-[#070709]/85 via-transparent to-transparent pointer-events-none" />
                        <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded bg-[#070709]/90 border border-[#27272E] font-mono text-[10px] uppercase tracking-wider text-zinc-200">
                          {String(idx + 1).padStart(2, '0')} · {project.category}
                        </span>
                        <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded bg-[#070709]/90 border border-[#DC2626]/40 font-mono text-[10px] uppercase text-[#EF4444]">
                          {project.status}
                        </span>
                      </div>

                      <div className="p-5 sm:p-6">
                        <span className="font-mono text-[10px] font-semibold tracking-[0.14em] uppercase text-[#DC2626] block mb-1.5">
                          {project.outcome}
                        </span>
                        <h3 className="font-display text-lg sm:text-xl font-bold text-white mb-1.5">
                          {project.name}
                        </h3>
                        <p className="text-xs text-[#8B8D98] leading-relaxed line-clamp-2 mb-4">
                          {project.description}
                        </p>

                        <div className="flex flex-wrap gap-1.5 mb-4">
                          {project.technologies.slice(0, 4).map((t) => (
                            <span
                              key={t}
                              className="px-2 py-0.5 rounded bg-[#141419] border border-[#1E1E24] font-mono text-[10px] text-zinc-300"
                            >
                              {t}
                            </span>
                          ))}
                        </div>

                        {isCenter && (
                          <div className="pt-3 border-t border-[#1E1E24] flex items-center justify-between">
                            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-white">
                              <span>Open 3D specs</span>
                              <ArrowRight className="w-3.5 h-3.5 text-[#DC2626]" />
                            </span>
                            <div
                              className="flex items-center gap-2"
                              onClick={(e) => e.stopPropagation()}
                            >
                              {project.demo && (
                                <a
                                  href={project.demo}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  aria-label="Live Deployment"
                                  className="p-1.5 rounded border border-[#27272E] text-zinc-300 hover:text-white hover:border-[#DC2626]"
                                >
                                  <ExternalLink className="w-3.5 h-3.5" />
                                </a>
                              )}
                              {project.github && (
                                <a
                                  href={project.github}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  aria-label="Releases"
                                  className="p-1.5 rounded border border-[#27272E] text-zinc-300 hover:text-white hover:border-zinc-500"
                                >
                                  <Github className="w-3.5 h-3.5" />
                                </a>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>

            {/* Spiral Stepper & Telemetry Bar */}
            <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-4 pt-5 border-t border-[#1E1E24]">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => stepSpiral(-1)}
                  className="p-2.5 rounded border border-[#27272E] bg-[#0D0D11] text-zinc-200 hover:border-[#DC2626] transition-colors"
                  aria-label="Previous spiral project"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="font-mono text-xs text-zinc-300 tabular-nums px-2">
                  {String(spiralIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                </span>
                <button
                  onClick={() => stepSpiral(1)}
                  className="p-2.5 rounded border border-[#27272E] bg-[#0D0D11] text-zinc-200 hover:border-[#DC2626] transition-colors"
                  aria-label="Next spiral project"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <span className="hidden md:inline font-mono text-[11px] text-zinc-500 ml-2">
                  Drag, click adjacent nodes, or use arrows to orbit the spiral
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-1.5">
                {allProjects.map((p, idx) => (
                  <button
                    key={p.id}
                    onClick={() => setSpiralIndex(idx)}
                    title={p.name}
                    className={`h-1.5 rounded-full transition-all ${
                      idx === spiralIndex
                        ? 'w-7 bg-[#DC2626]'
                        : 'w-2 bg-[#27272E] hover:bg-zinc-500'
                    }`}
                    aria-label={`Select ${p.name}`}
                  />
                ))}
              </div>

              <button
                onClick={() => onSelectProject(activeProject)}
                className="btn-chrome px-5 py-2 text-xs font-semibold inline-flex items-center gap-2"
              >
                <span>Inspect {activeProject.name}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ) : (
          /* 2. CLEAN 3-COLUMN GRID VIEW */
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {flagshipProjects.map((project) => (
              <article
                key={project.id}
                className="group arch-card overflow-hidden flex flex-col text-left"
              >
                <div
                  onClick={() => onSelectProject(project)}
                  className="relative aspect-[4/3] bg-black overflow-hidden cursor-pointer border-b border-[#1E1E24]"
                >
                  {project.video ? (
                    <video
                      src={project.video}
                      poster={project.image}
                      autoPlay
                      loop
                      muted
                      playsInline
                      onLoadedMetadata={(e) => {
                        e.currentTarget.muted = true;
                        e.currentTarget.volume = 0;
                      }}
                      onVolumeChange={(e) => {
                        if (!e.currentTarget.muted || e.currentTarget.volume !== 0) {
                          e.currentTarget.muted = true;
                          e.currentTarget.volume = 0;
                        }
                      }}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <img
                      src={project.image}
                      alt={project.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070709]/80 via-transparent to-transparent pointer-events-none" />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#070709]/90 border border-[#27272E] font-mono text-[10px] uppercase text-zinc-200">
                    {project.category}
                  </span>
                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded bg-[#070709]/90 border border-[#DC2626]/40 font-mono text-[10px] uppercase text-[#EF4444]">
                    {project.status}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <span className="font-mono text-[10px] font-semibold tracking-[0.14em] uppercase text-[#DC2626] mb-2">
                    {project.outcome}
                  </span>
                  <h3
                    onClick={() => onSelectProject(project)}
                    className="font-display text-xl font-bold text-white mb-2 cursor-pointer"
                  >
                    {project.name}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[#8B8D98] leading-relaxed line-clamp-3 mb-5">
                    {project.description}
                  </p>
                  <div className="mt-auto flex flex-wrap gap-1.5 mb-5">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded bg-[#141419] border border-[#1E1E24] font-mono text-[10px] text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="pt-4 border-t border-[#1E1E24] flex items-center justify-between">
                    <button
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-white hover:text-[#EF4444]"
                    >
                      <span>Inspect architecture</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <div className="flex items-center gap-2">
                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 rounded border border-[#27272E] text-zinc-300 hover:text-white hover:border-[#DC2626]"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 rounded border border-[#27272E] text-zinc-300 hover:text-white hover:border-zinc-500"
                        >
                          <Github className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Additional Prototypes Archive Modal */}
      {archiveOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl"
          onClick={() => setArchiveOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl max-h-[86vh] rounded bg-[#0B0B0F] border border-[#27272E] p-6 sm:p-8 flex flex-col text-left overflow-hidden shadow-2xl"
          >
            <div className="flex items-center justify-between pb-5 border-b border-[#1E1E24]">
              <div>
                <div className="eyebrow mb-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626]" />
                  <span>Prototypes &amp; Research Archive</span>
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                  Hackathons, Conferences &amp; Applied Systems
                </h3>
              </div>
              <button
                onClick={() => setArchiveOpen(false)}
                className="w-8 h-8 rounded border border-[#27272E] flex items-center justify-center text-zinc-400 hover:text-white hover:border-zinc-500 transition-colors"
                aria-label="Close archive"
              >
                ✕
              </button>
            </div>

            <div className="overflow-y-auto pt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {additionalProjects.map((p) => (
                <button
                  key={p.id}
                  onClick={() => {
                    setArchiveOpen(false);
                    onSelectProject(p);
                  }}
                  className="arch-card p-4 text-left flex flex-col group"
                >
                  <div className="aspect-video w-full overflow-hidden rounded border border-[#1E1E24] mb-3 bg-black">
                    <img
                      src={p.image}
                      alt={p.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <span className="font-mono text-[10px] text-[#DC2626] uppercase tracking-wider mb-1">
                    {p.outcome}
                  </span>
                  <h4 className="font-display text-sm font-bold text-white mb-1.5 leading-snug">
                    {p.name}
                  </h4>
                  <p className="text-xs text-[#8B8D98] line-clamp-2">{p.description}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
