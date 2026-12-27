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

const VIEWS: { id: ViewId; num: string; label: string }[] = [
  { id: 'index', num: '01', label: 'Index' },
  { id: 'work', num: '02', label: 'Work' },
  { id: 'honors', num: '03', label: 'Honors' },
  { id: 'contact', num: '04', label: 'Contact' },
];

const WORK_INTERVAL_MS = 3000;
const HONOR_INTERVAL_MS = 3000;
const INDEX_FLASH_MS = 160;
const SCROLL_COOLDOWN_MS = 720;

const INDEX_FLASH_IMAGES = [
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

export default function MinimalPortfolio() {
  const { brand, contact } = studioData;
  const reduce = useReducedMotion();

  const [view, setView] = useState<ViewId>('index');
  const [indexFlashIdx, setIndexFlashIdx] = useState(0);
  const [workIdx, setWorkIdx] = useState(0);
  const [workPaused, setWorkPaused] = useState(false);
  const [honorIdx, setHonorIdx] = useState(0);
  const [honorPaused, setHonorPaused] = useState(false);
  const [detailProject, setDetailProject] = useState<ProjectItem | null>(null);
  const [copied, setCopied] = useState(false);

  const scrollLockRef = useRef(false);
  const touchStartYRef = useRef<number | null>(null);

  const project = flagshipProjects[workIdx];
  const honor = achievementsList[honorIdx];

  const stepView = useCallback((delta: number) => {
    setDetailProject(null);
    setView((curr) => {
      const idx = VIEWS.findIndex((v) => v.id === curr);
      const next = Math.max(0, Math.min(VIEWS.length - 1, idx + delta));
      return VIEWS[next].id;
    });
  }, []);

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
    const onWheel = (e: WheelEvent) => {
      if (detailProject) return;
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
      if (detailProject || touchStartYRef.current === null || scrollLockRef.current) return;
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
  }, [detailProject, stepView]);

  // Continuous cover-style flashing monochrome reel behind INDEX
  useEffect(() => {
    if (view !== 'index' || reduce) return;
    const id = window.setInterval(() => {
      if (!document.hidden) {
        setIndexFlashIdx((i) => (i + 1) % INDEX_FLASH_IMAGES.length);
      }
    }, INDEX_FLASH_MS);
    return () => window.clearInterval(id);
  }, [reduce, view]);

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

  // Keyboard shortcuts: 1-4 switch views, arrows step media, Escape closes sheet
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && detailProject) {
        setDetailProject(null);
        return;
      }
      if (detailProject) return;
      if (e.key === '1') setView('index');
      if (e.key === '2') setView('work');
      if (e.key === '3') setView('honors');
      if (e.key === '4') setView('contact');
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
  }, [detailProject, stepHonor, stepWork, view]);

  const handleCopy = () => {
    navigator.clipboard.writeText(contact.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const switchView = (next: ViewId) => {
    setDetailProject(null);
    setView(next);
  };

  const shutterTransition = {
    duration: 0.45,
    ease: ease.out,
  };

  return (
    <div className="relative h-[100svh] w-full overflow-hidden bg-[#000000] text-[#FFFFFF] flex select-none">
      {/* Screen-reader live region */}
      <span role="status" className="sr-only">
        {copied ? 'Email copied' : ''}
      </span>

      {/* Left Vertical Swiss Spine (Desktop) */}
      <aside className="hidden md:flex w-14 shrink-0 border-r border-white/12 flex-col items-center justify-between py-6 z-20 bg-[#000000]">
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
      </aside>

      {/* Main Architectural Frame */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Razor-Sharp Top Hairline Header */}
        <header className="h-14 shrink-0 border-b border-white/12 flex items-center justify-between px-5 sm:px-8 z-20 bg-[#000000]">
          <button
            type="button"
            onClick={() => switchView('index')}
            className="md:hidden font-display text-[12px] font-bold tracking-[0.2em] text-white"
          >
            HS
          </button>

          <nav aria-label="Primary" className="flex items-center h-full">
            {VIEWS.map((item) => {
              const active = view === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => switchView(item.id)}
                  className={`relative h-full px-3 sm:px-5 font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.18em] transition-colors flex items-center gap-2 focus-visible:outline focus-visible:outline-1 focus-visible:outline-white ${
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

          <div className="flex items-center gap-5 font-mono text-[10.5px] uppercase tracking-[0.18em] text-neutral-400">
            <a
              href={brand.dossierUrl}
              download="Harman_Sadhwani_Resume.pdf"
              className="hidden sm:inline hover:text-white transition-colors"
            >
              Resume
            </a>
            <a
              href={brand.portfolioUrl}
              download="Harman_Sadhwani_Portfolio_2026.pdf"
              className="hover:text-white transition-colors"
            >
              PDF ↓
            </a>
          </div>
        </header>

        {/* Single Active Exhibition Stage — Scroll Moves Between Pages */}
        <main className="relative flex-1 min-h-0 overflow-hidden">
          <AnimatePresence mode="wait">
            {/* 01 INDEX — Brutalist Asymmetric Split Poster */}
            {view === 'index' && (
              <motion.section
                key="view-index"
                initial={{ opacity: 0, filter: blur.panel }}
                animate={{ opacity: 1, filter: 'blur(0px)', transition: { duration: 0.4, ease: ease.out } }}
                exit={{ opacity: 0, filter: blur.panel, transition: { duration: 0.2, ease: ease.out } }}
                className="h-full w-full grid grid-cols-1 lg:grid-cols-12"
              >
                <div className="relative lg:col-span-8 flex flex-col justify-between p-6 sm:p-10 lg:p-14 lg:border-r border-white/12 overflow-hidden">
                  {/* Cover-style rapid stacked monochrome photo reel behind HARMAN Sadhwani */}
                  <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
                    {!reduce &&
                      INDEX_FLASH_IMAGES.map((src, i) => {
                        const active = i === indexFlashIdx;
                        return (
                          <motion.img
                            key={src}
                            src={src}
                            alt=""
                            loading="eager"
                            decoding="sync"
                            initial={false}
                            animate={
                              active
                                ? {
                                    opacity: 0.62,
                                    scale: 1.03,
                                    x: '0%',
                                    transition: { duration: 0.14, ease: ease.out },
                                  }
                                : {
                                    opacity: 0,
                                    scale: 1.18,
                                    x: i % 2 === 0 ? '-2.5%' : '2.5%',
                                    transition: { duration: 0.08, ease: ease.out },
                                  }
                            }
                            className="absolute inset-0 w-full h-full object-cover object-[center_18%] grayscale contrast-[1.16] brightness-[0.76] will-change-transform"
                          />
                        );
                      })}
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          'radial-gradient(ellipse 72% 68% at 38% 50%, rgba(0,0,0,0.18) 0%, rgba(0,0,0,0.58) 72%, rgba(0,0,0,0.88) 100%)',
                      }}
                    />
                  </div>

                  <div className="hero-reveal relative z-10 flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.22em] text-neutral-400">
                    <span>AI / Full-Stack</span>
                    <span>India · Remote</span>
                  </div>

                  <div className="relative z-10 my-auto py-6 sm:py-8">
                    <img
                      src={brand.portrait}
                      alt="Harman Sadhwani"
                      className="hero-reveal lg:hidden w-16 h-16 rounded-full object-cover object-top grayscale contrast-125 border border-white/30 mb-6"
                    />
                    <h1 className="hero-reveal font-display font-medium text-[clamp(3.3rem,11.5vw,9.5rem)] leading-[0.86] tracking-[-0.05em] text-white drop-shadow-[0_12px_40px_rgba(0,0,0,0.88)]">
                      HARMAN
                      <span className="block font-editorial italic font-normal text-[1.12em] tracking-[-0.02em] text-mono-shimmer">
                        Sadhwani
                      </span>
                    </h1>
                  </div>

                  <div className="hero-reveal relative z-10 flex items-end justify-between gap-6">
                    <button
                      type="button"
                      onClick={() => stepView(1)}
                      className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.2em] text-neutral-500 hover:text-white transition-colors"
                    >
                      <span>Scroll</span>
                      <ArrowDown className="w-3 h-3" />
                    </button>
                    <PressButton
                      onClick={() => switchView('work')}
                      className="group inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-white border-b border-white/40 hover:border-white pb-1 transition-colors"
                    >
                      <span>Enter Work</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                    </PressButton>
                  </div>
                </div>

                <div className="hidden lg:block lg:col-span-4 relative bg-[#080808] overflow-hidden">
                  <motion.div
                    initial={reduce ? undefined : { clipPath: 'inset(100% 0 0 0)' }}
                    animate={{ clipPath: 'inset(0% 0 0 0)' }}
                    transition={{ duration: 0.9, ease: ease.out, delay: 0.1 }}
                    className="w-full h-full"
                  >
                    <img
                      src={brand.portrait}
                      alt="Harman Sadhwani"
                      className="w-full h-full object-cover object-top grayscale contrast-[1.18] brightness-[0.88]"
                    />
                  </motion.div>
                  <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-white/75 mix-blend-difference">
                    <span>Portrait</span>
                    <span>01</span>
                  </div>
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
                className="h-full min-h-0 w-full grid grid-cols-1 lg:grid-cols-12"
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

            {/* 03 HONORS — Auto-Looping Odometer + Unframed Plate */}
            {view === 'honors' && (
              <motion.section
                key="view-honors"
                initial={{ opacity: 0, filter: blur.panel }}
                animate={{ opacity: 1, filter: 'blur(0px)', transition: { duration: 0.38, ease: ease.out } }}
                exit={{ opacity: 0, filter: blur.panel, transition: { duration: 0.2, ease: ease.out } }}
                className="h-full w-full grid grid-cols-1 lg:grid-cols-12"
              >
                <div className="lg:col-span-4 flex flex-col justify-between p-6 sm:p-10 lg:border-r border-white/12">
                  <div className="flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.22em] text-neutral-500">
                    <span>Evidence</span>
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
                  </div>

                  <div className="my-auto py-6">
                    <div className="flex items-baseline gap-2 overflow-hidden">
                      <AnimatePresence mode="wait">
                        <motion.span
                          key={honorIdx}
                          initial={{ opacity: 0, y: reduce ? 0 : 22, filter: blur.icon }}
                          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                          exit={{ opacity: 0, y: reduce ? 0 : -22, filter: blur.icon, transition: motionTransition.swap }}
                          transition={spring.slide}
                          className="font-display font-light text-[clamp(4.5rem,9vw,7.5rem)] leading-none tracking-[-0.05em] text-white tabular-nums"
                        >
                          {String(honorIdx + 1).padStart(2, '0')}
                        </motion.span>
                      </AnimatePresence>
                      <span className="font-mono text-[14px] text-neutral-600 tabular-nums">
                        / {achievementsList.length}
                      </span>
                    </div>

                    {/* Live auto-browse progress line */}
                    <div className="mt-4 h-[1px] w-full bg-white/12 overflow-hidden">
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
                        initial={{ opacity: 0, filter: blur.icon, y: reduce ? 0 : 8 }}
                        animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
                        exit={{ opacity: 0, filter: blur.icon, transition: motionTransition.swap }}
                        transition={motionTransition.reveal}
                        className="mt-6"
                      >
                        <h2 className="font-display text-[20px] sm:text-[24px] font-medium tracking-[-0.02em] text-white leading-snug">
                          {honor.title}
                        </h2>
                        <p className="font-editorial italic text-[19px] text-neutral-400 mt-1.5">
                          {honor.result}
                        </p>
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  <div className="flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.18em]">
                    <div className="flex items-center gap-5 text-neutral-400">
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

                <div className="lg:col-span-8 p-6 sm:p-12 lg:p-16 flex items-center justify-center bg-[#060606] min-h-0">
                  <div className="relative w-full h-full max-w-3xl flex items-center justify-center">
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
                className="relative h-full w-full overflow-hidden flex items-center justify-center"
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
      </div>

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
