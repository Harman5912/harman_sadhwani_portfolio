import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Infinity as InfinityIcon,
  LayoutGrid,
  Maximize2,
  ShieldCheck,
} from 'lucide-react';
import {
  achievementGroups,
  achievementsList,
  type AchievementGroup,
  type AchievementItem,
} from '../data/studioData';
import RevealHeading from './RevealHeading';

interface HonorsSectionProps {
  onSelectCertificate: (cert: {
    title: string;
    image: string;
    result: string;
    description: string;
  }) => void;
}

export default function HonorsSection({ onSelectCertificate }: HonorsSectionProps) {
  const [galleryMode, setGalleryMode] = useState<'infinite' | 'grid'>('infinite');
  const [ringAngle, setRingAngle] = useState(0);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [activeGroup, setActiveGroup] = useState<AchievementGroup | 'All'>('All');

  const angleRef = useRef(0);
  const rafRef = useRef<number | null>(null);

  const count = achievementsList.length;
  const stepDeg = 360 / count;
  const radius = Math.round(72 / Math.tan(Math.PI / count) + 28);

  useEffect(() => {
    if (hoveredIdx !== null) return;
    const tick = () => {
      angleRef.current = (angleRef.current - 0.22 + 360) % 360;
      setRingAngle(angleRef.current);
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [hoveredIdx]);

  const frontIndex = Math.round((((-ringAngle % 360) + 360) % 360) / stepDeg) % count;
  const activeIndex = hoveredIdx ?? frontIndex;
  const spotlight = achievementsList[activeIndex] || achievementsList[0];

  const stepRing = useCallback(
    (dir: number) => {
      angleRef.current = (angleRef.current - stepDeg * dir + 360) % 360;
      setRingAngle(angleRef.current);
      setHoveredIdx(null);
    },
    [stepDeg]
  );

  const openCertificate = (item: AchievementItem) => {
    onSelectCertificate({
      title: item.title,
      image: item.certificateRef,
      result: item.result,
      description: item.description,
    });
  };

  const laneOne = achievementsList.slice(0, 7);
  const laneTwo = achievementsList.slice(7, 14);
  const filteredItems =
    activeGroup === 'All'
      ? achievementsList
      : achievementsList.filter((a) => a.group === activeGroup);

  return (
    <section
      id="honors"
      className="relative bg-[#0D0D11]/85 grid-pattern border-y border-[#1E1E24] py-24 sm:py-28 px-4 sm:px-8 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header + Mode Switcher */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="eyebrow mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626]" />
              <span>Infinite Zero-Gravity Gallery</span>
            </div>
            <RevealHeading
              primary="Verified honors,"
              secondary="in weightless orbit."
              className="font-display font-bold text-[clamp(1.85rem,4vw,3rem)] leading-[1.08] tracking-[-0.03em]"
            />
          </div>

          <div className="inline-flex rounded border border-[#1E1E24] bg-[#070709] p-1 self-start">
            <button
              onClick={() => setGalleryMode('infinite')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded text-xs font-medium transition-colors ${
                galleryMode === 'infinite'
                  ? 'bg-[#DC2626] text-white'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <InfinityIcon className="w-3.5 h-3.5" />
              <span>Infinite Gallery</span>
            </button>
            <button
              onClick={() => setGalleryMode('grid')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded text-xs font-medium transition-colors ${
                galleryMode === 'grid'
                  ? 'bg-[#DC2626] text-white'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Filter Grid</span>
            </button>
          </div>
        </div>

        {/* 1. 3D Orbital Cylinder + Focused Plate */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-14">
          <div
            className="lg:col-span-7 relative h-[330px] sm:h-[370px] flex items-center justify-center overflow-hidden arch-card p-3"
            style={{ perspective: 1200 }}
          >
            <div
              className="relative w-[134px] h-[174px] sm:w-[154px] sm:h-[200px]"
              style={{
                transformStyle: 'preserve-3d',
                transform: `translateZ(-${radius}px) rotateY(${ringAngle}deg)`,
                transition:
                  hoveredIdx !== null ? 'transform 0.55s cubic-bezier(0.16, 1, 0.3, 1)' : 'none',
              }}
            >
              {achievementsList.map((item, idx) => {
                const theta = idx * stepDeg;
                const isFocused = idx === activeIndex;
                return (
                  <div
                    key={item.id}
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onMouseLeave={() => setHoveredIdx(null)}
                    onClick={() => openCertificate(item)}
                    className="absolute inset-0 cursor-pointer"
                    style={{
                      transformStyle: 'preserve-3d',
                      transform: `rotateY(${theta}deg) translateZ(${radius}px)`,
                      backfaceVisibility: 'visible',
                      zIndex: isFocused ? 50 : 10,
                    }}
                  >
                    <div
                      className={`w-full h-full rounded overflow-hidden p-2 flex flex-col justify-between transition-all duration-300 ${
                        isFocused
                          ? 'border border-[#DC2626] bg-[#0B0B0F] shadow-[0_0_32px_rgba(220,38,38,0.45)] scale-110'
                          : 'border border-[#27272E] bg-[#070709]/92 opacity-75 hover:opacity-100'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[8px] font-mono pb-1 border-b border-[#1E1E24]">
                        <span className="text-zinc-100 font-semibold truncate">{item.badgeLabel}</span>
                        <span className="text-[#DC2626]">VERIFIED</span>
                      </div>
                      <div className="relative flex-1 my-1 rounded overflow-hidden bg-black flex items-center justify-center">
                        <img
                          src={item.certificateRef}
                          alt={item.title}
                          loading="lazy"
                          className="max-h-full max-w-full object-contain"
                        />
                      </div>
                      <div className="text-[8px] font-mono text-zinc-400 truncate pt-1 border-t border-[#1E1E24]">
                        {item.title}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between pointer-events-none">
              <button
                onClick={() => stepRing(-1)}
                className="pointer-events-auto p-2 rounded border border-[#27272E] bg-[#070709]/90 text-zinc-200 hover:border-[#DC2626] transition-colors"
                aria-label="Previous credential"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <div className="px-3 py-1 rounded border border-[#1E1E24] bg-[#070709]/90 font-mono text-[10px] text-zinc-200 tabular-nums">
                {String(activeIndex + 1).padStart(2, '0')} / {count}
              </div>
              <button
                onClick={() => stepRing(1)}
                className="pointer-events-auto p-2 rounded border border-[#27272E] bg-[#070709]/90 text-zinc-200 hover:border-[#DC2626] transition-colors"
                aria-label="Next credential"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Focused Credential Plate */}
          <div className="lg:col-span-5 arch-card p-6 sm:p-8 flex flex-col justify-between min-h-[330px] sm:min-h-[370px] text-left">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="font-mono text-[10px] text-[#DC2626] uppercase tracking-wider bg-[#DC2626]/10 px-2.5 py-1 rounded border border-[#DC2626]/30">
                  {spotlight.dateOrContext}
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-zinc-400 uppercase">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#DC2626]" />
                  <span>Verified</span>
                </span>
              </div>

              <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500 mb-1.5">
                {spotlight.group}
              </span>

              <h3 className="font-display text-xl sm:text-2xl font-bold text-white leading-snug mb-2">
                {spotlight.title}
              </h3>

              <p className="font-mono text-xs font-semibold text-zinc-200 mb-3">
                {spotlight.result}
              </p>

              <p className="text-xs sm:text-sm text-[#8B8D98] leading-relaxed">
                {spotlight.description}
              </p>
            </div>

            <button
              onClick={() => openCertificate(spotlight)}
              className="mt-6 self-start btn-chrome px-5 py-2.5 text-xs font-semibold inline-flex items-center gap-2"
            >
              <span>Inspect Credential</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* 2. INFINITE ZERO-GRAVITY GALLERY OR FILTERED ARCHIVE */}
        {galleryMode === 'infinite' ? (
          <div className="space-y-6 py-2">
            {/* Lane 1: Drifting Left with Asynchronous Zero-G Float */}
            <div className="marquee-mask marquee-pause overflow-hidden py-4">
              <div className="animate-gallery-left flex items-center gap-5">
                {[...laneOne, ...laneOne].map((item, i) => (
                  <button
                    key={`l1-${item.id}-${i}`}
                    onClick={() => openCertificate(item)}
                    className={`group shrink-0 w-[260px] sm:w-[290px] arch-card overflow-hidden text-left transition-transform duration-300 hover:scale-[1.04] hover:border-[#DC2626]/70 ${
                      i % 2 === 0 ? 'zero-g-a' : 'zero-g-b'
                    }`}
                  >
                    <div className="relative aspect-[4/3] bg-black flex items-center justify-center p-2 border-b border-[#1E1E24]">
                      <img
                        src={item.certificateRef}
                        alt={item.title}
                        loading="lazy"
                        className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-[#070709]/90 border border-[#27272E] font-mono text-[9px] text-zinc-200">
                        {item.badgeLabel}
                      </span>
                      <span className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <Maximize2 className="w-4 h-4 text-white" />
                      </span>
                    </div>
                    <div className="p-3.5">
                      <p className="font-display text-xs font-bold text-white leading-snug line-clamp-1">
                        {item.title}
                      </p>
                      <p className="font-mono text-[10px] text-[#EF4444] truncate mt-1">
                        {item.result}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Lane 2: Counter-Drifting Right with Zero-G Float */}
            <div className="marquee-mask marquee-pause overflow-hidden py-4">
              <div className="animate-gallery-right flex items-center gap-5">
                {[...laneTwo, ...laneTwo].map((item, i) => (
                  <button
                    key={`l2-${item.id}-${i}`}
                    onClick={() => openCertificate(item)}
                    className={`group shrink-0 w-[260px] sm:w-[290px] arch-card overflow-hidden text-left transition-transform duration-300 hover:scale-[1.04] hover:border-[#DC2626]/70 ${
                      i % 2 === 0 ? 'zero-g-b' : 'zero-g-a'
                    }`}
                  >
                    <div className="relative aspect-[4/3] bg-black flex items-center justify-center p-2 border-b border-[#1E1E24]">
                      <img
                        src={item.certificateRef}
                        alt={item.title}
                        loading="lazy"
                        className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-[#070709]/90 border border-[#27272E] font-mono text-[9px] text-zinc-200">
                        {item.badgeLabel}
                      </span>
                      <span className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <Maximize2 className="w-4 h-4 text-white" />
                      </span>
                    </div>
                    <div className="p-3.5">
                      <p className="font-display text-xs font-bold text-white leading-snug line-clamp-1">
                        {item.title}
                      </p>
                      <p className="font-mono text-[10px] text-[#EF4444] truncate mt-1">
                        {item.result}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <>
            <div className="flex flex-wrap items-center gap-2 mb-6">
              <button
                onClick={() => setActiveGroup('All')}
                className={`px-3.5 py-2 rounded font-mono text-[11px] uppercase tracking-wider transition-all ${
                  activeGroup === 'All'
                    ? 'bg-[#DC2626] text-white font-semibold'
                    : 'bg-[#070709] border border-[#1E1E24] text-zinc-400 hover:text-white'
                }`}
              >
                All · {count}
              </button>
              {achievementGroups.map((group) => {
                const gCount = achievementsList.filter((a) => a.group === group).length;
                const isActive = activeGroup === group;
                return (
                  <button
                    key={group}
                    onClick={() => setActiveGroup(group)}
                    className={`px-3.5 py-2 rounded font-mono text-[11px] uppercase tracking-wider transition-all ${
                      isActive
                        ? 'bg-[#DC2626] text-white font-semibold'
                        : 'bg-[#070709] border border-[#1E1E24] text-zinc-400 hover:text-white'
                    }`}
                  >
                    {group} · {gCount}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {filteredItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => openCertificate(item)}
                  className="group arch-card overflow-hidden text-left flex flex-col"
                >
                  <div className="relative aspect-[4/3] w-full bg-black flex items-center justify-center p-2 border-b border-[#1E1E24]">
                    <img
                      src={item.certificateRef}
                      alt={item.title}
                      loading="lazy"
                      className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-[#070709]/90 border border-[#27272E] font-mono text-[9px] text-zinc-200">
                      {item.badgeLabel}
                    </span>
                  </div>
                  <div className="p-3.5 flex-1 flex flex-col justify-between">
                    <p className="font-display text-xs font-bold text-white leading-snug line-clamp-2">
                      {item.title}
                    </p>
                    <div className="mt-2 pt-2 border-t border-[#1E1E24]">
                      <p className="font-mono text-[10px] text-[#EF4444] truncate">{item.result}</p>
                      <p className="font-mono text-[9px] text-zinc-500 truncate mt-0.5">
                        {item.dateOrContext}
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
