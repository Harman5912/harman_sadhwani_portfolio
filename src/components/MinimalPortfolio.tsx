import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from 'motion/react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Pause,
  Play,
  X,
} from 'lucide-react';
import { achievementsList, flagshipProjects, ProjectItem, studioData } from '../data/studioData';
import { blur, ease, motionTransition, scale, spring } from '../lib/animateTokens';
import { PressButton } from './animate/Primitives';

type ViewId = 'index' | 'work' | 'honors' | 'contact';
type IntroPhase = 'reel' | 'center' | 'settled';

const VIEWS: { id: ViewId; num: string; label: string }[] = [
  { id: 'index', num: '01', label: 'Index' },
  { id: 'work', num: '02', label: 'Work' },
  { id: 'honors', num: '03', label: 'Honors' },
  { id: 'contact', num: '04', label: 'Contact' },
];

const WORK_INTERVAL_MS = 3000;
const HONOR_INTERVAL_MS = 3000;
const REEL_FRAME_MS = 78;
const CENTER_REEL_FRAME_MS = 155;
const CENTER_HOLD_MS = 1150;
const SCROLL_COOLDOWN_MS = 720;

const COVER_IMAGES = [
  '/pot1.jpeg',
  '/pot2.jpeg',
  '/pot3.jpeg',
  '/pot4.jpeg',
  '/pot5.jpeg',
  '/pot6.jpeg',
  '/pot7.jpeg',
  '/pot8.jpeg',
  '/pot9.jpeg',
  '/pot10.jpeg',
  '/pot11.jpeg',
  '/pot12.jpeg',
  '/pot13.jpeg',
  '/pot14.jpg',
  '/pot15.jpg',
];

const SECOND_BURST_ORDER = [12, 13, 14, 2, 7, 10, 4, 9, 13, 14];

const COLLAGE_TILE_COUNT = 40; // Divides evenly across 4 (mobile), 5 (tablet), and 8 (desktop) columns

// Deterministic tile sequence avoiding immediate horizontal/vertical duplicates across 4, 5, and 8 col layouts
const COLLAGE_TILES = (() => {
  const result: { id: number; srcIdx: number; src: string; tone: number; delay: number }[] = [];
  const total = COVER_IMAGES.length;

  for (let i = 0; i < COLLAGE_TILE_COUNT; i++) {
    const forbidden = new Set<number>();
    for (const cols of [4, 5, 8]) {
      if (i % cols !== 0) forbidden.add(result[i - 1]?.srcIdx);
      if (i >= cols) forbidden.add(result[i - cols]?.srcIdx);
    }
    const row = Math.floor(i / 8);
    const col = i % 8;
    let candidate = (i * 7 + row * 4 + row * row * 2) % total;
    for (let step = 0; step < total; step++) {
      const next = (candidate + step) % total;
      if (!forbidden.has(next)) {
        candidate = next;
        break;
      }
    }
    result.push({
      id: i,
      srcIdx: candidate,
      src: COVER_IMAGES[candidate],
      tone: 0.42 + ((i * 7 + row * 3) % 5) * 0.055,
      delay: Math.min(0.45, (row + col) * 0.032),
    });
  }

  return result;
})();

const REEL_TOTAL_DURATION_MS = COVER_IMAGES.length * REEL_FRAME_MS + CENTER_HOLD_MS;

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 768px)').matches : true
  );
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  return isDesktop;
}

export default function MinimalPortfolio() {
  const { brand, contact } = studioData;
  const reduce = useReducedMotion();
  const isDesktop = useIsDesktop();

  const [view, setView] = useState<ViewId>('index');
  const [introPhase, setIntroPhase] = useState<IntroPhase>(() => (reduce ? 'settled' : 'reel'));
  const [assetsReady, setAssetsReady] = useState(false);
  const [reelMounted, setReelMounted] = useState(() => !reduce);
  const [reelFrameIdx, setReelFrameIdx] = useState(0);
  const [reelStep, setReelStep] = useState(0);
  const [expandedCollageIdx, setExpandedCollageIdx] = useState<number | null>(null);
  const [workIdx, setWorkIdx] = useState(0);
  const [workPaused, setWorkPaused] = useState(false);
  const [honorIdx, setHonorIdx] = useState(0);
  const [honorPaused, setHonorPaused] = useState(false);
  const [detailProject, setDetailProject] = useState<ProjectItem | null>(null);
  const [copied, setCopied] = useState(false);

  const scrollLockRef = useRef(false);
  const touchStartYRef = useRef<number | null>(null);

  const isSettled = introPhase === 'settled';
  const showNavChrome = isSettled || view !== 'index';
  const project = flagshipProjects[workIdx];
  const honor = achievementsList[honorIdx];

  // Immediately settle if reduced motion preference is enabled
  useEffect(() => {
    if (reduce) {
      setIntroPhase('settled');
      setReelMounted(false);
    }
  }, [reduce]);

  // Preload & pre-decode portrait + reel frames so the intro starts crisp with zero blank flashes
  useEffect(() => {
    if (reduce || assetsReady) return;
    let done = false;
    const finish = () => {
      if (!done) {
        done = true;
        setAssetsReady(true);
      }
    };
    const fallback = window.setTimeout(finish, 2600);
    const urls = [brand.portrait, ...COVER_IMAGES];
    Promise.all(
      urls.map(
        (src) =>
          new Promise<void>((resolve) => {
            const img = new Image();
            img.onload = () => {
              if (typeof img.decode === 'function') {
                img.decode().catch(() => undefined).finally(() => resolve());
              } else {
                resolve();
              }
            };
            img.onerror = () => resolve();
            img.src = src;
          })
      )
    ).then(finish);
    return () => {
      done = true;
      window.clearTimeout(fallback);
    };
  }, [assetsReady, brand.portrait, reduce]);

  // Unmount the full-bleed reel layers after fade-out to release GPU memory for the interactive collage
  useEffect(() => {
    if (!isSettled || !reelMounted) return;
    const t = window.setTimeout(() => setReelMounted(false), 900);
    return () => window.clearTimeout(t);
  }, [isSettled, reelMounted]);

  // Continuous cover-to-Index intro sequence: reel (pot1–pot15) -> center (portrait + name) -> settled (split + collage + nav upward)
  useEffect(() => {
    if (reduce || introPhase === 'settled' || !assetsReady) return;

    if (introPhase === 'reel') {
      let step = 0;
      setReelFrameIdx(0);
      setReelStep(0);
      const id = window.setInterval(() => {
        step += 1;
        if (step >= COVER_IMAGES.length) {
          window.clearInterval(id);
          setIntroPhase('center');
          return;
        }
        setReelFrameIdx(step);
        setReelStep(step);
      }, REEL_FRAME_MS);
      return () => window.clearInterval(id);
    }

    if (introPhase === 'center') {
      let burstIdx = 0;
      setReelFrameIdx(SECOND_BURST_ORDER[0]);
      setReelStep(COVER_IMAGES.length);
      const reelId = window.setInterval(() => {
        burstIdx += 1;
        const nextIdx = SECOND_BURST_ORDER[burstIdx % SECOND_BURST_ORDER.length];
        setReelFrameIdx(nextIdx);
        setReelStep(COVER_IMAGES.length + burstIdx);
      }, CENTER_REEL_FRAME_MS);

      const settleTimer = window.setTimeout(() => {
        window.clearInterval(reelId);
        setIntroPhase('settled');
      }, CENTER_HOLD_MS);

      return () => {
        window.clearInterval(reelId);
        window.clearTimeout(settleTimer);
      };
    }
  }, [assetsReady, introPhase, reduce]);

  const stepView = useCallback(
    (delta: number) => {
      if (!isSettled) return;
      setDetailProject(null);
      setExpandedCollageIdx(null);
      setView((curr) => {
        const idx = VIEWS.findIndex((v) => v.id === curr);
        const next = Math.max(0, Math.min(VIEWS.length - 1, idx + delta));
        return VIEWS[next].id;
      });
    },
    [isSettled]
  );

  const stepCollage = useCallback(
    (delta: number) =>
      setExpandedCollageIdx((i) =>
        i === null ? null : (i + delta + COVER_IMAGES.length) % COVER_IMAGES.length
      ),
    []
  );

  const stepWork = useCallback(
    (delta: number) =>
      setWorkIdx((i) => (i + delta + flagshipProjects.length) % flagshipProjects.length),
    []
  );

  const stepHonor = useCallback(
    (delta: number) =>
      setHonorIdx((i) => (i + delta + achievementsList.length) % achievementsList.length),
    []
  );

  // Smooth scroll-to-next-page (mouse wheel & trackpad with cooldown so one gesture = one page)
  useEffect(() => {
    const blocked = Boolean(detailProject) || expandedCollageIdx !== null || !isSettled;
    const onWheel = (e: WheelEvent) => {
      if (blocked) return;
      if (Math.abs(e.deltaY) < 24 || scrollLockRef.current) return;
      scrollLockRef.current = true;
      stepView(e.deltaY > 0 ? 1 : -1);
      window.setTimeout(() => {
        scrollLockRef.current = false;
      }, SCROLL_COOLDOWN_MS);
    };

    const onTouchStart = (e: TouchEvent) => {
      touchStartYRef.current = e.touches[0]?.clientY ?? null;
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (blocked || touchStartYRef.current === null || scrollLockRef.current) return;
      const endY = e.changedTouches[0]?.clientY ?? touchStartYRef.current;
      const diff = touchStartYRef.current - endY;
      touchStartYRef.current = null;
      if (Math.abs(diff) < 48) return;
      scrollLockRef.current = true;
      stepView(diff > 0 ? 1 : -1);
      window.setTimeout(() => {
        scrollLockRef.current = false;
      }, SCROLL_COOLDOWN_MS);
    };

    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend', onTouchEnd);
    };
  }, [detailProject, expandedCollageIdx, isSettled, stepView]);

  // Auto-browse loop in WORK (pauses on modal open, manual pause, hidden tab, or reduced motion)
  useEffect(() => {
    if (view !== 'work' || workPaused || detailProject || reduce) return;
    const id = window.setInterval(() => {
      if (!document.hidden) stepWork(1);
    }, WORK_INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [detailProject, reduce, stepWork, view, workIdx, workPaused]);

  // Auto-browse loop in HONORS
  useEffect(() => {
    if (view !== 'honors' || honorPaused || reduce) return;
    const id = window.setInterval(() => {
      if (!document.hidden) stepHonor(1);
    }, HONOR_INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [honorIdx, honorPaused, reduce, stepHonor, view]);

  // Keyboard shortcuts: Escape closes modals, arrows step media/collage, 1-4 switch views
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (expandedCollageIdx !== null) {
        if (e.key === 'Escape') setExpandedCollageIdx(null);
        if (e.key === 'ArrowRight') stepCollage(1);
        if (e.key === 'ArrowLeft') stepCollage(-1);
        return;
      }
      if (e.key === 'Escape' && detailProject) {
        setDetailProject(null);
        return;
      }
      if (detailProject || !isSettled) return;
      if (e.key === '1') switchView('index');
      if (e.key === '2') switchView('work');
      if (e.key === '3') switchView('honors');
      if (e.key === '4') switchView('contact');
      if (view === 'work') {
        if (e.key === 'ArrowRight') stepWork(1);
        if (e.key === 'ArrowLeft') stepWork(-1);
      } else if (view === 'honors') {
        if (e.key === 'ArrowRight') stepHonor(1);
        if (e.key === 'ArrowLeft') stepHonor(-1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [detailProject, expandedCollageIdx, isSettled, stepCollage, stepHonor, stepWork, view]);

  const handleCopy = () => {
    navigator.clipboard.writeText(contact.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const switchView = (next: ViewId) => {
    setDetailProject(null);
    setExpandedCollageIdx(null);
    setView(next);
  };

  const shutterTransition = {
    duration: 0.45,
    ease: ease.out,
  };

  // Smooth GPU-composited portrait and name targets for the continuous cover -> Index morph
  const portraitTop = isDesktop
    ? 'calc(50% - min(28vw, 390px) * 0.5805)'
    : 'calc(50% - min(60vw, 238px) * 0.5805)';

  const portraitTarget =
    introPhase === 'reel'
      ? { opacity: 0, x: '-50%', y: 0, scale: reduce ? 1 : 0.94 }
      : introPhase === 'center'
        ? { opacity: 1, x: '-50%', y: 0, scale: 1 }
        : isDesktop
          ? { opacity: 1, x: 'calc(-50% - min(21vw, 290px))', y: 0, scale: 1 }
          : { opacity: 1, x: '-50%', y: 0, scale: 1 };

  const nameTarget =
    introPhase === 'reel'
      ? { opacity: 0, x: '-50%', y: 'calc(-50% + 14px)', scale: reduce ? 1 : 0.92 }
      : introPhase === 'center'
        ? { opacity: 1, x: '-50%', y: '-50%', scale: 1 }
        : isDesktop
          ? { opacity: 1, x: 'calc(-50% + min(18vw, 255px))', y: '-50%', scale: 1 }
          : { opacity: 1, x: '-50%', y: 'calc(-50% + 19svh)', scale: 1 };

  const morphTransition = reduce
    ? { duration: 0 }
    : { duration: 0.95, ease: ease.inOut };

  return (
    <div className="relative h-[100svh] w-full overflow-hidden bg-[#000000] text-[#FFFFFF] select-none">
      {/* Screen-reader live region */}
      <span role="status" className="sr-only">
        {copied ? 'Email copied' : ''}
      </span>

      {/* Left Vertical Swiss Spine (Desktop) — rises upward once intro settles */}
      <motion.aside
        initial={false}
        animate={
          showNavChrome
            ? { opacity: 1, y: 0 }
            : { opacity: 0, y: reduce ? 0 : 28 }
        }
        transition={
          reduce
            ? { duration: 0 }
            : { duration: 0.55, delay: view === 'index' && isSettled ? 0.34 : 0, ease: ease.out }
        }
        className={`hidden md:flex fixed left-0 top-0 bottom-0 w-14 border-r border-white/12 flex-col items-center justify-between py-6 z-30 bg-[#000000]/92 backdrop-blur-md ${
          showNavChrome ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
      >
        <button
          type="button"
          onClick={() => switchView('index')}
          className="font-display text-[11px] font-bold tracking-[0.22em] text-white hover:opacity-70 transition-opacity focus-visible:outline focus-visible:outline-1 focus-visible:outline-white"
          aria-label="Go to Index"
        >
          HS
        </button>

        <div className="font-mono text-[9.5px] uppercase tracking-[0.28em] text-neutral-600 [writing-mode:vertical-rl] rotate-180">
          Harman Sadhwani · 2026
        </div>

        <div className="flex flex-col gap-2" aria-hidden="true">
          {VIEWS.map((v) => (
            <motion.span
              key={v.id}
              animate={{
                height: view === v.id ? 20 : 4,
                opacity: view === v.id ? 1 : 0.22,
              }}
              transition={spring.selection}
              className="w-[1.5px] bg-white block"
            />
          ))}
        </div>
      </motion.aside>

      {/* Razor-Sharp Top Hairline Header — rises upward into view after split settles */}
      <motion.header
        initial={false}
        animate={
          showNavChrome
            ? { opacity: 1, y: 0 }
            : { opacity: 0, y: reduce ? 0 : 28 }
        }
        transition={
          reduce
            ? { duration: 0 }
            : { duration: 0.55, delay: view === 'index' && isSettled ? 0.26 : 0, ease: ease.out }
        }
        className={`fixed top-0 left-0 md:left-14 right-0 h-14 border-b border-white/12 flex items-center justify-between px-3.5 sm:px-8 z-30 bg-[#000000]/90 backdrop-blur-md ${
          showNavChrome ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
      >
        <button
          type="button"
          onClick={() => switchView('index')}
          className="md:hidden mr-2 shrink-0 font-display text-[12px] font-bold tracking-[0.2em] text-white"
        >
          HS
        </button>

        <nav aria-label="Primary" className="flex items-center h-full min-w-0">
          {VIEWS.map((item) => {
            const active = view === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => switchView(item.id)}
                className={`relative h-full px-2.5 sm:px-5 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] sm:tracking-[0.18em] transition-colors flex items-center gap-2 whitespace-nowrap focus-visible:outline focus-visible:outline-1 focus-visible:outline-white ${
                  active ? 'text-[#000000]' : 'text-neutral-500 hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="swiss-nav-block"
                    transition={spring.selection}
                    className="absolute inset-0 bg-[#FFFFFF]"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10 hidden sm:inline opacity-60">
                  {item.num}
                </span>
                <span className="relative z-10 font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-5 shrink-0 font-mono text-[10px] sm:text-[10.5px] uppercase tracking-[0.14em] sm:tracking-[0.18em] text-neutral-400">
          <a
            href={brand.dossierUrl}
            download="Harman_Sadhwani_Resume.pdf"
            className="hidden sm:inline whitespace-nowrap hover:text-white transition-colors"
          >
            Resume
          </a>
          <a
            href={brand.portfolioUrl}
            download="Harman_Sadhwani_Portfolio_2026.pdf"
            className="whitespace-nowrap hover:text-white transition-colors"
          >
            PDF ↓
          </a>
        </div>
      </motion.header>

      {/* Single Active Exhibition Stage — Scroll Moves Between Pages */}
      <main className="relative h-full w-full overflow-hidden">
        <AnimatePresence mode="wait">
          {/* 01 INDEX — Full-Bleed Cover Montage Morphing Into Click-Through Repeating Collage */}
          {view === 'index' && (
            <motion.section
              key="view-index"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { duration: 0.35, ease: ease.out } }}
              exit={{ opacity: 0, transition: { duration: 0.2, ease: ease.out } }}
              className="relative h-full w-full overflow-hidden bg-[#000000]"
            >
              {/* Layer 1: Full-Bleed Interactive Repeating Collage (40 tiles of pot1–pot15) */}
              {introPhase !== 'reel' && (
                <motion.div
                  initial={false}
                  animate={{
                    opacity: isSettled ? 1 : 0,
                    scale: isSettled ? 1 : 1.04,
                  }}
                  transition={reduce ? { duration: 0 } : { duration: 0.9, ease: ease.out }}
                  className={`absolute inset-0 z-0 grid grid-cols-4 sm:grid-cols-5 lg:grid-cols-8 auto-rows-[minmax(0,1fr)] gap-[2px] bg-[#000000] p-[2px] ${
                    isSettled ? 'pointer-events-auto' : 'pointer-events-none'
                  }`}
                  aria-label="Photo collage archive"
                >
                  {COLLAGE_TILES.map((tile) => (
                    <motion.button
                      key={tile.id}
                      type="button"
                      tabIndex={isSettled ? 0 : -1}
                      onClick={() => setExpandedCollageIdx(tile.srcIdx)}
                      aria-label={`Expand archive photo ${String(tile.srcIdx + 1).padStart(2, '0')}`}
                      initial={false}
                      animate={{
                        opacity: isSettled ? 1 : 0,
                        scale: isSettled ? 1 : 0.96,
                      }}
                      transition={
                        reduce
                          ? { duration: 0 }
                          : { duration: 0.55, delay: isSettled ? tile.delay : 0, ease: ease.out }
                      }
                      className="group relative h-full w-full overflow-hidden bg-[#0a0a0a] cursor-zoom-in focus-visible:outline focus-visible:outline-1 focus-visible:outline-white focus-visible:z-10 hover:z-10"
                    >
                      <img
                        src={tile.src}
                        alt=""
                        decoding="async"
                        style={{ filter: `grayscale(1) contrast(1.16) brightness(${tile.tone})` }}
                        className="w-full h-full object-cover object-[center_18%] transition-[filter,transform] duration-500 [@media(hover:hover)_and_(pointer:fine)]:group-hover:!filter-none [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-[1.06]"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 border border-white/0 transition-colors duration-300 [@media(hover:hover)_and_(pointer:fine)]:group-hover:border-white/75"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute bottom-1.5 left-1.5 px-1.5 py-0.5 bg-black/75 font-mono text-[9px] tracking-[0.14em] text-white opacity-0 transition-opacity duration-300 [@media(hover:hover)_and_(pointer:fine)]:group-hover:opacity-100 tabular-nums"
                      >
                        {String(tile.srcIdx + 1).padStart(2, '0')}
                      </span>
                    </motion.button>
                  ))}
                </motion.div>
              )}

              {/* Soft radial vignette over collage (always click-through) */}
              <motion.div
                initial={false}
                animate={{ opacity: isSettled ? 1 : 0 }}
                transition={reduce ? { duration: 0 } : { duration: 0.9, ease: ease.out }}
                className="pointer-events-none absolute inset-0 z-[1]"
                style={{
                  background:
                    'radial-gradient(ellipse 80% 74% at 50% 50%, rgba(0,0,0,0.22) 0%, rgba(0,0,0,0.44) 72%, rgba(0,0,0,0.68) 100%)',
                }}
                aria-hidden="true"
              />

              {/* Layer 2: Cover Rapid Flashing Monochrome Reel (fades out cleanly & unmounts once settled) */}
              {!reduce && reelMounted && (
                <motion.div
                  initial={false}
                  animate={{
                    opacity: !assetsReady ? 0 : introPhase === 'reel' ? 1 : introPhase === 'center' ? 0.5 : 0,
                  }}
                  transition={{ duration: introPhase === 'reel' ? 0.2 : 0.78, ease: ease.out }}
                  className="pointer-events-none absolute inset-0 z-[2] overflow-hidden"
                  aria-hidden="true"
                >
                  {COVER_IMAGES.map((src, i) => {
                    const active = i === reelFrameIdx;
                    return (
                      <img
                        key={src}
                        src={src}
                        alt=""
                        loading="eager"
                        decoding="sync"
                        style={{
                          opacity: active ? (introPhase === 'reel' ? 0.74 : 0.44) : 0,
                          transform: active ? 'scale(1.02)' : 'scale(1.08)',
                          transition: active
                            ? 'opacity 60ms ease-out, transform 140ms ease-out'
                            : 'opacity 50ms ease-out',
                          backfaceVisibility: 'hidden',
                        }}
                        className="absolute inset-0 w-full h-full object-cover object-[center_18%] grayscale contrast-[1.18] brightness-[0.72]"
                      />
                    );
                  })}
                  <div
                    className="absolute inset-0 mono-grain"
                    style={{
                      background:
                        'radial-gradient(ellipse 68% 62% at 50% 50%, rgba(5,5,5,0.22) 0%, rgba(5,5,5,0.78) 72%, rgba(0,0,0,0.96) 100%)',
                    }}
                  />
                </motion.div>
              )}

              {/* Cover Architectural Corner Frame & Reel Counter (fades out once settled) */}
              {!reduce && reelMounted && (
                <motion.div
                  initial={false}
                  animate={{ opacity: isSettled ? 0 : 1 }}
                  transition={{ duration: 0.45, ease: ease.out }}
                  className="pointer-events-none absolute inset-0 z-[3]"
                  aria-hidden="true"
                >
                  <div className="preloader-hud-frame">
                    <span className="preloader-corner tl" />
                    <span className="preloader-corner tr" />
                    <span className="preloader-corner bl" />
                    <span className="preloader-corner br" />
                  </div>

                  <div className="preloader-hud-top">
                    <div className="preloader-monogram">
                      <span className="preloader-monogram-badge">HS</span>
                      <span>Portfolio · 2026</span>
                    </div>
                    <div className="preloader-counter tabular-nums">
                      <span className="preloader-counter-dot" />
                      <span>Frame </span>
                      <span className="preloader-counter-num">
                        {String(Math.min(COVER_IMAGES.length, reelFrameIdx + 1)).padStart(2, '0')}
                      </span>
                      <span className="preloader-counter-total"> / {COVER_IMAGES.length}</span>
                    </div>
                  </div>

                  <div className="preloader-progress">
                    <motion.div
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: assetsReady ? 1 : 0 }}
                      transition={{ duration: assetsReady ? REEL_TOTAL_DURATION_MS / 1000 : 0.2, ease: 'linear' }}
                      className="preloader-progress-fill"
                      style={{ transformOrigin: 'left center' }}
                    />
                  </div>
                </motion.div>
              )}

              {/* Layer 3: Morphing Safe-Zone Stage (EVERYTHING foreground is strictly click-through) */}
              <div className="pointer-events-none absolute inset-0 md:left-14 top-14 z-10 overflow-hidden">
                {/* Portrait: enters dead center after flashing burst, then glides LEFT (gaze leads right toward name) */}
                <motion.div
                  initial={false}
                  animate={portraitTarget}
                  transition={morphTransition}
                  style={{ left: '50%', top: portraitTop, bottom: 0, transformOrigin: '50% 100%' }}
                  className="pointer-events-none absolute flex justify-center items-end will-change-transform"
                >
                  <img
                    src={brand.portrait}
                    alt="Harman Sadhwani"
                    className="h-full w-auto max-w-none object-contain object-bottom grayscale contrast-[1.18] brightness-[0.94] drop-shadow-[0_22px_48px_rgba(0,0,0,0.85)]"
                  />
                </motion.div>

                {/* Name + Eyebrow: starts overlaid directly across center portrait, then glides RIGHT (always click-through) */}
                <motion.div
                  initial={false}
                  animate={nameTarget}
                  transition={morphTransition}
                  style={{ left: '50%', top: '50%' }}
                  className="pointer-events-none absolute text-center md:text-left whitespace-nowrap will-change-transform"
                >
                  <motion.div
                    aria-hidden="true"
                    initial={false}
                    animate={{ opacity: isSettled ? 1 : 0 }}
                    transition={reduce ? { duration: 0 } : { duration: 0.65, ease: ease.out }}
                    className="pointer-events-none absolute -inset-x-10 -inset-y-8 -z-10"
                    style={{
                      background:
                        'radial-gradient(ellipse 66% 62% at 48% 50%, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.34) 56%, rgba(0,0,0,0) 100%)',
                    }}
                  />
                  <motion.div
                    initial={false}
                    animate={{ opacity: introPhase === 'reel' ? 0 : 1 }}
                    transition={reduce ? { duration: 0 } : { duration: 0.45, ease: ease.out }}
                    className="mb-2 sm:mb-3 flex items-center justify-center md:justify-start gap-2.5 font-mono text-[10px] sm:text-[10.5px] uppercase tracking-[0.22em] text-neutral-300 drop-shadow-[0_2px_16px_rgba(0,0,0,0.95)]"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-white" />
                    <span>AI / Full-Stack · India</span>
                  </motion.div>

                  <h1 className="font-display font-medium text-[clamp(2.55rem,11vw,7.4rem)] md:text-[clamp(2.9rem,7.2vw,7.2rem)] leading-[0.86] tracking-[-0.05em] text-white drop-shadow-[0_14px_42px_rgba(0,0,0,0.95)]">
                    HARMAN
                    <span className="block font-editorial italic font-normal text-[1.12em] tracking-[-0.02em] text-mono-shimmer">
                      Sadhwani
                    </span>
                  </h1>

                  <motion.div
                    initial={false}
                    animate={{ opacity: introPhase === 'reel' ? 0 : 0.85 }}
                    transition={reduce ? { duration: 0 } : { duration: 0.5, delay: 0.12, ease: ease.out }}
                    className="mt-3 sm:mt-4 font-mono text-[9.5px] sm:text-[10.5px] uppercase tracking-[0.24em] text-neutral-300 drop-shadow-[0_2px_16px_rgba(0,0,0,0.95)]"
                  >
                    {isSettled ? 'Click any frame to expand' : 'Creative Systems · Agentic AI'}
                  </motion.div>
                </motion.div>

                {/* Minimal Bottom Action Strip — rises upward with the nav (only the two corner controls capture clicks) */}
                <motion.div
                  initial={false}
                  animate={isSettled ? { opacity: 1, y: 0 } : { opacity: 0, y: reduce ? 0 : 20 }}
                  transition={reduce ? { duration: 0 } : { duration: 0.55, delay: 0.36, ease: ease.out }}
                  className="pointer-events-none absolute bottom-5 sm:bottom-7 left-5 right-5 sm:left-8 sm:right-8 flex items-end justify-between gap-4"
                >
                  <button
                    type="button"
                    onClick={() => stepView(1)}
                    className={`${
                      isSettled ? 'pointer-events-auto' : 'pointer-events-none'
                    } inline-flex items-center gap-2 px-3 py-1.5 bg-black/72 backdrop-blur-md border border-white/18 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-300 hover:text-white hover:border-white/50 transition-colors`}
                  >
                    <span>Scroll</span>
                    <ArrowDown className="w-3 h-3" />
                  </button>
                  <PressButton
                    onClick={() => switchView('work')}
                    className={`${
                      isSettled ? 'pointer-events-auto' : 'pointer-events-none'
                    } group inline-flex items-center gap-3 px-4 py-1.5 bg-black/75 backdrop-blur-md border border-white/30 font-mono text-[10.5px] uppercase tracking-[0.22em] text-white hover:bg-white hover:text-black transition-colors`}
                  >
                    <span>Enter Work</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </PressButton>
                </motion.div>
              </div>
            </motion.section>
          )}

          {/* 02 WORK — Auto-Looping Exhibition Stage */}
          {view === 'work' && (
            <motion.section
              key="view-work"
              initial={{ opacity: 0, filter: blur.panel }}
              animate={{ opacity: 1, filter: 'blur(0px)', transition: { duration: 0.38, ease: ease.out } }}
              exit={{ opacity: 0, filter: blur.panel, transition: { duration: 0.2, ease: ease.out } }}
              className="h-full min-h-0 w-full pt-14 md:pl-14 grid grid-cols-1 lg:grid-cols-12"
            >
                <div className="lg:col-span-4 min-h-0 flex flex-col justify-between p-5 sm:p-7 lg:p-8 lg:border-r border-white/12 overflow-y-auto">
                  <div className="flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.22em] text-neutral-500 shrink-0">
                    <span>
                      Work — {String(workIdx + 1).padStart(2, '0')} / {String(flagshipProjects.length).padStart(2, '0')}
                    </span>
                    {!reduce && (
                      <button
                        type="button"
                        onClick={() => setWorkPaused((p) => !p)}
                        className="inline-flex items-center gap-1.5 text-neutral-400 hover:text-white transition-colors"
                        aria-label={workPaused ? 'Resume auto-browse' : 'Pause auto-browse'}
                      >
                        {workPaused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
                        <span>{workPaused ? 'Play' : 'Loop'}</span>
                      </button>
                    )}
                  </div>

                  <div className="my-3 lg:my-5 divide-y divide-white/10 border-y border-white/10 shrink-0">
                    {flagshipProjects.map((p, i) => {
                      const active = i === workIdx;
                      return (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => setWorkIdx(i)}
                          className="relative w-full py-2.5 sm:py-3.5 flex items-center justify-between text-left group focus-visible:outline focus-visible:outline-1 focus-visible:outline-white overflow-hidden"
                        >
                          {active && (
                            <motion.span
                              layoutId="work-rail"
                              transition={spring.selection}
                              className="absolute left-0 top-2 bottom-2 w-[2px] bg-white"
                            />
                          )}
                          <div className={`flex items-baseline gap-4 transition-transform duration-300 ${active ? 'translate-x-3' : 'group-hover:translate-x-1.5'}`}>
                            <span className="font-mono text-[10px] text-neutral-600 tabular-nums">
                              {String(i + 1).padStart(2, '0')}
                            </span>
                            <span
                              className={`font-display text-[19px] sm:text-[22px] tracking-[-0.025em] transition-colors ${
                                active ? 'text-white font-medium' : 'text-neutral-600 group-hover:text-neutral-300'
                              }`}
                            >
                              {p.name}
                            </span>
                          </div>
                          {active && <ArrowRight className="w-3.5 h-3.5 text-white shrink-0" />}

                          {/* Live auto-advance progress underline */}
                          {active && !workPaused && !detailProject && !reduce && (
                            <motion.span
                              key={`prog-${workIdx}`}
                              initial={{ scaleX: 0 }}
                              animate={{ scaleX: 1 }}
                              transition={{ duration: WORK_INTERVAL_MS / 1000, ease: 'linear' }}
                              className="absolute left-0 right-0 bottom-0 h-[1px] bg-white origin-left"
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.18em] text-neutral-500">
                    <button
                      type="button"
                      onClick={() => stepWork(-1)}
                      className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>Prev</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => stepWork(1)}
                      className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                    >
                      <span>Next</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-8 flex flex-col min-h-0">
                  <button
                    type="button"
                    onClick={() => setDetailProject(project)}
                    aria-label={`Open ${project.name} details`}
                    className="group relative flex-1 min-h-[200px] w-full bg-[#050505] p-3 sm:p-6 flex items-center justify-center overflow-hidden cursor-pointer focus-visible:outline focus-visible:outline-1 focus-visible:outline-white"
                  >
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={project.id}
                        initial={
                          reduce
                            ? { opacity: 0 }
                            : { opacity: 0.4, clipPath: 'inset(100% 0 0 0)' }
                        }
                        animate={{
                          opacity: 1,
                          clipPath: 'inset(0% 0 0 0)',
                          transition: shutterTransition,
                        }}
                        exit={
                          reduce
                            ? { opacity: 0, transition: { duration: 0.08 } }
                            : {
                                opacity: 0.2,
                                clipPath: 'inset(0 0 100% 0)',
                                transition: { duration: 0.1, ease: ease.out },
                              }
                        }
                        className="w-full h-full flex items-center justify-center"
                      >
                        {project.video ? (
                          <video
                            src={project.video}
                            poster={project.image}
                            autoPlay
                            loop
                            muted
                            playsInline
                            className="max-w-full max-h-full w-full h-full object-contain grayscale contrast-[1.08] transition-[filter,transform] duration-500 [@media(hover:hover)_and_(pointer:fine)]:group-hover:grayscale-0 [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-[1.02]"
                          />
                        ) : (
                          <img
                            src={project.image}
                            alt={project.name}
                            className="max-w-full max-h-full w-full h-full object-contain grayscale contrast-[1.08] transition-[filter,transform] duration-500 [@media(hover:hover)_and_(pointer:fine)]:group-hover:grayscale-0 [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-[1.02]"
                          />
                        )}
                      </motion.div>
                    </AnimatePresence>
                  </button>

                  <div className="h-16 shrink-0 border-t border-white/12 px-6 sm:px-8 flex items-center justify-between gap-4 bg-[#000000]">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={project.id}
                        initial={{ opacity: 0, filter: blur.icon, y: reduce ? 0 : 4 }}
                        animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
                        exit={{ opacity: 0, filter: blur.icon, transition: motionTransition.swap }}
                        transition={motionTransition.reveal}
                        className="min-w-0"
                      >
                        <span className="font-editorial italic text-[20px] text-white truncate block">
                          {project.tagline}
                        </span>
                      </motion.div>
                    </AnimatePresence>

                    <div className="flex items-center gap-6 font-mono text-[10.5px] uppercase tracking-[0.2em] shrink-0">
                      <button
                        type="button"
                        onClick={() => setDetailProject(project)}
                        className="text-neutral-400 hover:text-white transition-colors"
                      >
                        Details
                      </button>
                      {(project.demo || project.github) && (
                        <a
                          href={project.demo || project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-white inline-flex items-center gap-1 border-b border-white/40 hover:border-white pb-0.5 transition-colors"
                        >
                          <span>Open</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.section>
            )}

            {/* 03 HONORS — Interactive Certificate Collage + Single Active Showcase */}
            {view === 'honors' && (
              <motion.section
                key="view-honors"
                initial={{ opacity: 0, filter: blur.panel }}
                animate={{ opacity: 1, filter: 'blur(0px)', transition: { duration: 0.38, ease: ease.out } }}
                exit={{ opacity: 0, filter: blur.panel, transition: { duration: 0.2, ease: ease.out } }}
                className="h-full w-full pt-14 md:pl-14 grid grid-cols-1 lg:grid-cols-12 min-h-0"
              >
                {/* Left: All Certificates Collage (click any tile to display it & continue auto-loop) */}
                <div
                  className="order-2 lg:order-1 lg:col-span-6 h-[220px] sm:h-[260px] lg:h-full min-h-0 lg:border-r border-t lg:border-t-0 border-white/12 bg-[#000000] p-[2px] overflow-hidden"
                  aria-label="Certificates collage"
                >
                  <div className="h-full w-full grid grid-cols-5 lg:grid-cols-3 lg:grid-rows-5 gap-[2px] auto-rows-[minmax(0,1fr)]">
                    {achievementsList.map((cert, i) => {
                      const active = i === honorIdx;
                      return (
                        <button
                          key={cert.id}
                          type="button"
                          onClick={() => setHonorIdx(i)}
                          aria-label={`View certificate ${String(i + 1).padStart(2, '0')}: ${cert.title}`}
                          aria-pressed={active}
                          className="group relative h-full w-full overflow-hidden bg-[#0a0a0a] cursor-pointer focus-visible:outline focus-visible:outline-1 focus-visible:outline-white focus-visible:z-10 hover:z-10"
                        >
                          <img
                            src={cert.certificateRef}
                            alt={cert.title}
                            loading="eager"
                            className={`w-full h-full object-cover transition-[filter,transform,opacity] duration-500 ${
                              active
                                ? 'grayscale-0 contrast-[1.06] brightness-100 scale-[1.02]'
                                : 'grayscale contrast-[1.12] brightness-[0.46] [@media(hover:hover)_and_(pointer:fine)]:group-hover:grayscale-0 [@media(hover:hover)_and_(pointer:fine)]:group-hover:brightness-90 [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-[1.04]'
                            }`}
                          />
                          <span
                            aria-hidden="true"
                            className={`pointer-events-none absolute inset-0 border transition-colors duration-300 ${
                              active
                                ? 'border-white'
                                : 'border-white/0 [@media(hover:hover)_and_(pointer:fine)]:group-hover:border-white/60'
                            }`}
                          />
                          <span
                            aria-hidden="true"
                            className={`pointer-events-none absolute bottom-1.5 left-1.5 px-1.5 py-0.5 font-mono text-[9px] tracking-[0.14em] tabular-nums transition-opacity duration-300 ${
                              active
                                ? 'bg-white text-black opacity-100'
                                : 'bg-black/75 text-white opacity-0 [@media(hover:hover)_and_(pointer:fine)]:group-hover:opacity-100'
                            }`}
                          >
                            {String(i + 1).padStart(2, '0')}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Right: Single Active Certificate + Odometer & Controls */}
                <div className="order-1 lg:order-2 lg:col-span-6 flex flex-col justify-between p-5 sm:p-8 lg:p-10 bg-[#060606] min-h-0 flex-1">
                  <div className="flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.22em] text-neutral-500 shrink-0">
                    <span>Evidence</span>
                    <div className="flex items-center gap-5">
                      {!reduce && (
                        <button
                          type="button"
                          onClick={() => setHonorPaused((p) => !p)}
                          className="inline-flex items-center gap-1.5 text-neutral-400 hover:text-white transition-colors"
                          aria-label={honorPaused ? 'Resume auto-browse' : 'Pause auto-browse'}
                        >
                          {honorPaused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
                          <span>{honorPaused ? 'Play' : 'Loop'}</span>
                        </button>
                      )}
                      <a
                        href={honor.certificateRef}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white hover:opacity-75 transition-opacity inline-flex items-center gap-1"
                      >
                        <span>Full</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                    </div>
                  </div>

                  {/* Featured Single Certificate Plate */}
                  <div className="relative flex-1 min-h-0 my-4 sm:my-6 flex items-center justify-center">
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={honor.id}
                        src={honor.certificateRef}
                        alt={honor.title}
                        initial={
                          reduce
                            ? { opacity: 0 }
                            : { opacity: 0.3, clipPath: 'inset(0 100% 0 0)' }
                        }
                        animate={{
                          opacity: 1,
                          clipPath: 'inset(0 0% 0 0)',
                          transition: shutterTransition,
                        }}
                        exit={
                          reduce
                            ? { opacity: 0, transition: { duration: 0.08 } }
                            : {
                                opacity: 0.2,
                                clipPath: 'inset(0 0 0 100%)',
                                transition: { duration: 0.1, ease: ease.out },
                              }
                        }
                        className="max-w-full max-h-full object-contain grayscale contrast-[1.08]"
                      />
                    </AnimatePresence>
                  </div>

                  {/* Bottom Odometer, Progress Line, Title & Prev/Next */}
                  <div className="shrink-0">
                    <div className="flex items-end justify-between gap-4">
                      <div className="min-w-0">
                        <div className="flex items-baseline gap-2 overflow-hidden">
                          <AnimatePresence mode="wait">
                            <motion.span
                              key={honorIdx}
                              initial={{ opacity: 0, y: reduce ? 0 : 18, filter: blur.icon }}
                              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                              exit={{ opacity: 0, y: reduce ? 0 : -18, filter: blur.icon, transition: motionTransition.swap }}
                              transition={spring.slide}
                              className="font-display font-light text-[clamp(2.8rem,5.5vw,4.6rem)] leading-none tracking-[-0.05em] text-white tabular-nums"
                            >
                              {String(honorIdx + 1).padStart(2, '0')}
                            </motion.span>
                          </AnimatePresence>
                          <span className="font-mono text-[13px] text-neutral-600 tabular-nums">
                            / {achievementsList.length}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-5 font-mono text-[10.5px] uppercase tracking-[0.18em] text-neutral-400 shrink-0 pb-1">
                        <button
                          type="button"
                          onClick={() => stepHonor(-1)}
                          className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                        >
                          <ArrowLeft className="w-3.5 h-3.5" />
                          <span>Prev</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => stepHonor(1)}
                          className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                        >
                          <span>Next</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Live auto-browse progress line */}
                    <div className="mt-3 h-[1px] w-full bg-white/12 overflow-hidden">
                      {!honorPaused && !reduce && (
                        <motion.div
                          key={`hprog-${honorIdx}`}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: HONOR_INTERVAL_MS / 1000, ease: 'linear' }}
                          className="h-full w-full bg-white origin-left"
                        />
                      )}
                    </div>

                    <AnimatePresence mode="wait">
                      <motion.div
                        key={honor.id}
                        initial={{ opacity: 0, filter: blur.icon, y: reduce ? 0 : 6 }}
                        animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
                        exit={{ opacity: 0, filter: blur.icon, transition: motionTransition.swap }}
                        transition={motionTransition.reveal}
                        className="mt-3.5 min-w-0"
                      >
                        <h2 className="font-display text-[17px] sm:text-[20px] font-medium tracking-[-0.02em] text-white leading-snug truncate">
                          {honor.title}
                        </h2>
                        <p className="font-editorial italic text-[17px] text-neutral-400 truncate">
                          {honor.result}
                        </p>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </motion.section>
            )}

            {/* 04 CONTACT — Prominent Front-and-Center Contacts over Clickable Resume & Portfolio PDF Backgrounds */}
            {view === 'contact' && (
              <motion.section
                key="view-contact"
                initial={{ opacity: 0, filter: blur.panel }}
                animate={{ opacity: 1, filter: 'blur(0px)', transition: { duration: 0.4, ease: ease.out } }}
                exit={{ opacity: 0, filter: blur.panel, transition: { duration: 0.2, ease: ease.out } }}
                className="relative h-full w-full pt-14 md:pl-14 overflow-hidden flex items-center justify-center"
              >
                {/* Dual Full-Bleed Clickable Document Backgrounds: Resume (Left) & Portfolio PDF (Right) */}
                <div className="absolute inset-0 grid grid-cols-1 md:grid-cols-2">
                  <a
                    href={brand.dossierUrl}
                    download="Harman_Sadhwani_Resume.pdf"
                    aria-label="Download Resume PDF"
                    className="group relative h-full w-full overflow-hidden border-b md:border-b-0 md:border-r border-white/12 cursor-pointer"
                  >
                    <img
                      src="/resume-preview.png"
                      alt=""
                      className="w-full h-full object-cover object-top grayscale contrast-125 opacity-[0.18] transition-[opacity,transform] duration-500 [@media(hover:hover)_and_(pointer:fine)]:group-hover:opacity-[0.36] [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-[1.02]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/70 pointer-events-none" />
                    <span className="hidden md:inline-flex absolute bottom-5 left-6 items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-400 group-hover:text-white transition-colors">
                      <Download className="w-3 h-3" />
                      <span>Resume PDF</span>
                    </span>
                  </a>

                  <a
                    href={brand.portfolioUrl}
                    download="Harman_Sadhwani_Portfolio_2026.pdf"
                    aria-label="Download Portfolio PDF"
                    className="group relative h-full w-full overflow-hidden cursor-pointer"
                  >
                    <img
                      src="/portfolio-preview.png"
                      alt=""
                      className="w-full h-full object-cover object-top grayscale contrast-125 opacity-[0.22] transition-[opacity,transform] duration-500 [@media(hover:hover)_and_(pointer:fine)]:group-hover:opacity-[0.42] [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-[1.02]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/70 pointer-events-none" />
                    <span className="hidden md:inline-flex absolute bottom-5 right-6 items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-400 group-hover:text-white transition-colors">
                      <Download className="w-3 h-3" />
                      <span>Portfolio PDF</span>
                    </span>
                  </a>
                </div>

                {/* Bold Front-and-Center Headline + Stand-Out Contacts */}
                <div className="relative z-10 pointer-events-none px-6 sm:px-10 max-w-4xl w-full flex flex-col items-center text-center">
                  <h2 className="font-editorial italic text-[clamp(3.6rem,11vw,8.6rem)] leading-[0.88] tracking-[-0.02em] text-white drop-shadow-[0_12px_40px_rgba(0,0,0,0.9)]">
                    Let’s talk.
                  </h2>

                  {/* Prominent Direct Contact Strip (front & center, NOT buried below) */}
                  <div className="pointer-events-auto mt-10 w-full max-w-2xl space-y-5">
                    <div className="flex flex-wrap items-center justify-center gap-4">
                      <a
                        href={`mailto:${contact.email}`}
                        className="font-display text-[clamp(1.15rem,2.8vw,1.85rem)] font-medium tracking-[-0.02em] text-white border-b-2 border-white pb-0.5 hover:opacity-80 transition-opacity"
                      >
                        {contact.email}
                      </a>
                      <PressButton
                        onClick={handleCopy}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-white/35 bg-black/75 backdrop-blur-md font-mono text-[10px] uppercase tracking-[0.18em] text-white hover:bg-white hover:text-black transition-colors"
                      >
                        <AnimatePresence mode="popLayout" initial={false}>
                          <motion.span
                            key={copied ? 'ok' : 'cp'}
                            initial={{ opacity: 0, scale: reduce ? 1 : scale.icon, filter: blur.icon }}
                            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                            exit={{ opacity: 0, scale: reduce ? 1 : scale.icon, filter: blur.icon, transition: motionTransition.swap }}
                            transition={motionTransition.swap}
                            className="flex"
                          >
                            {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                          </motion.span>
                        </AnimatePresence>
                        <span>{copied ? 'Copied' : 'Copy'}</span>
                      </PressButton>
                    </div>

                    <div className="font-display text-[clamp(1rem,2vw,1.35rem)] font-medium tracking-wide text-white">
                      <a
                        href={contact.whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:opacity-75 transition-opacity"
                      >
                        {contact.whatsappNumber}
                      </a>
                    </div>

                    <div className="pt-2 flex flex-wrap items-center justify-center gap-6 sm:gap-8 font-mono text-[11.5px] uppercase tracking-[0.2em] text-white">
                      <a href={contact.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 border-b border-white/35 hover:border-white pb-0.5 transition-colors">
                        <span>GitHub</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                      <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 border-b border-white/35 hover:border-white pb-0.5 transition-colors">
                        <span>LinkedIn</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                      <a href={contact.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 border-b border-white/35 hover:border-white pb-0.5 transition-colors">
                        <span>Instagram</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                    </div>

                    {/* Explicit click hints to download either backdrop PDF */}
                    <div className="pt-5 flex flex-wrap items-center justify-center gap-3">
                      <a
                        href={brand.dossierUrl}
                        download="Harman_Sadhwani_Resume.pdf"
                        className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-black font-mono text-[10.5px] font-semibold uppercase tracking-[0.18em] hover:bg-neutral-200 transition-colors"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Resume PDF</span>
                      </a>
                      <a
                        href={brand.portfolioUrl}
                        download="Harman_Sadhwani_Portfolio_2026.pdf"
                        className="inline-flex items-center gap-2 px-5 py-2.5 border border-white/45 bg-black/70 backdrop-blur-md text-white font-mono text-[10.5px] font-semibold uppercase tracking-[0.18em] hover:bg-white hover:text-black transition-colors"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Portfolio PDF</span>
                      </a>
                    </div>
                  </div>
                </div>
              </motion.section>
            )}
          </AnimatePresence>
        </main>

      {/* Full-Color Archive Collage Lightbox (opens when any collage tile is clicked) */}
      <AnimatePresence>
        {expandedCollageIdx !== null && (
          <motion.div
            key="collage-lightbox-backdrop"
            initial={{ backgroundColor: 'rgba(0,0,0,0)', backdropFilter: 'blur(0px)' }}
            animate={{ backgroundColor: 'rgba(0,0,0,0.92)', backdropFilter: 'blur(16px)' }}
            exit={{ backgroundColor: 'rgba(0,0,0,0)', backdropFilter: 'blur(0px)' }}
            transition={motionTransition.overlay}
            onClick={() => setExpandedCollageIdx(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`Archive photo ${String(expandedCollageIdx + 1).padStart(2, '0')} of ${COVER_IMAGES.length}`}
            className="fixed inset-0 z-50 flex flex-col items-center justify-between p-5 sm:p-8"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.22em] text-neutral-300"
            >
              <span className="tabular-nums">
                Frame {String(expandedCollageIdx + 1).padStart(2, '0')} / {String(COVER_IMAGES.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={() => setExpandedCollageIdx(null)}
                aria-label="Close expanded photo"
                className="inline-flex items-center gap-2 px-3 py-1.5 border border-white/25 bg-black/60 text-white hover:bg-white hover:text-black transition-colors focus-visible:outline focus-visible:outline-1 focus-visible:outline-white"
              >
                <span>Close</span>
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="relative flex-1 min-h-0 w-full flex items-center justify-center py-6">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  stepCollage(-1);
                }}
                aria-label="Previous archive photo"
                className="absolute left-0 sm:left-2 z-10 inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 border border-white/25 bg-black/65 backdrop-blur-md text-white hover:bg-white hover:text-black transition-colors focus-visible:outline focus-visible:outline-1 focus-visible:outline-white"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>

              <AnimatePresence mode="wait">
                <motion.img
                  key={expandedCollageIdx}
                  src={COVER_IMAGES[expandedCollageIdx]}
                  alt={`Archive portrait ${String(expandedCollageIdx + 1).padStart(2, '0')}`}
                  onClick={(e) => e.stopPropagation()}
                  initial={{
                    opacity: 0,
                    scale: reduce ? 1 : 0.94,
                    filter: blur.surface,
                  }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    filter: 'blur(0px)',
                    transition: {
                      opacity: motionTransition.dialogFade,
                      filter: motionTransition.dialogFade,
                      scale: spring.dialog,
                    },
                  }}
                  exit={{
                    opacity: 0,
                    scale: reduce ? 1 : 0.96,
                    filter: blur.surface,
                    transition: motionTransition.dismiss,
                  }}
                  className="max-h-full max-w-[calc(100%-5.5rem)] sm:max-w-[calc(100%-8rem)] object-contain border border-white/20 shadow-[0_32px_100px_rgba(0,0,0,0.9)]"
                />
              </AnimatePresence>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  stepCollage(1);
                }}
                aria-label="Next archive photo"
                className="absolute right-0 sm:right-2 z-10 inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 border border-white/25 bg-black/65 backdrop-blur-md text-white hover:bg-white hover:text-black transition-colors focus-visible:outline focus-visible:outline-1 focus-visible:outline-white"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div
              onClick={(e) => e.stopPropagation()}
              className="flex items-center gap-1.5 overflow-x-auto max-w-full py-1"
              aria-label="Archive thumbnails"
            >
              {COVER_IMAGES.map((src, i) => {
                const active = i === expandedCollageIdx;
                return (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setExpandedCollageIdx(i)}
                    aria-label={`View photo ${String(i + 1).padStart(2, '0')}`}
                    className={`w-9 h-9 sm:w-10 sm:h-10 shrink-0 overflow-hidden border transition-opacity ${
                      active ? 'border-white opacity-100' : 'border-white/15 opacity-45 hover:opacity-85'
                    }`}
                  >
                    <img
                      src={src}
                      alt=""
                      className={`w-full h-full object-cover object-[center_18%] ${
                        active ? '' : 'grayscale'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sharp Minimal Project Detail Sheet (appears only on demand) */}
      <AnimatePresence>
        {detailProject && (
          <motion.div
            key="detail-backdrop"
            initial={{ backgroundColor: 'rgba(0,0,0,0)', backdropFilter: 'blur(0px)' }}
            animate={{ backgroundColor: 'rgba(0,0,0,0.88)', backdropFilter: 'blur(12px)' }}
            exit={{ backgroundColor: 'rgba(0,0,0,0)', backdropFilter: 'blur(0px)' }}
            transition={motionTransition.overlay}
            onClick={() => setDetailProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-6"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={detailProject.name}
              onClick={(e) => e.stopPropagation()}
              initial={{
                opacity: 0,
                filter: blur.surface,
                transform: reduce ? 'none' : `perspective(500px) rotateX(-16deg) scale(${scale.dialog})`,
              }}
              animate={{
                opacity: 1,
                filter: 'blur(0px)',
                transform: 'perspective(500px) rotateX(0deg) scale(1)',
                transition: {
                  opacity: motionTransition.dialogFade,
                  filter: motionTransition.dialogFade,
                  transform: spring.dialog,
                },
              }}
              exit={{
                opacity: 0,
                filter: blur.surface,
                transform: reduce ? 'none' : `perspective(500px) rotateX(-10deg) scale(${scale.dialog})`,
                transition: motionTransition.dismiss,
              }}
              className="relative w-full max-w-xl bg-[#050505] border border-white/20 p-8 sm:p-10 text-left"
            >
              <button
                type="button"
                onClick={() => setDetailProject(null)}
                aria-label="Close details"
                className="absolute top-6 right-6 p-1 text-neutral-500 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-500 mb-3">
                {detailProject.category} · {detailProject.year}
              </div>
              <h3 className="font-display text-[30px] sm:text-[36px] font-medium tracking-[-0.03em] text-white leading-tight">
                {detailProject.name}
              </h3>
              <p className="font-editorial italic text-[20px] text-neutral-400 mt-1">
                {detailProject.tagline}
              </p>

              <p className="mt-6 text-[14.5px] leading-[1.7] text-neutral-300">
                {detailProject.description}
              </p>

              <div className="mt-6 pt-5 border-t border-white/12 font-mono text-[10.5px] uppercase tracking-[0.14em] text-neutral-500">
                {detailProject.technologies.join('  ·  ')}
              </div>

              <div className="mt-8 flex items-center gap-6 font-mono text-[11px] uppercase tracking-[0.18em]">
                {detailProject.demo && (
                  <a
                    href={detailProject.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-white border-b border-white pb-0.5"
                  >
                    <span>Live</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
                {detailProject.github && (
                  <a
                    href={detailProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-neutral-400 hover:text-white transition-colors"
                  >
                    <span>Source</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
