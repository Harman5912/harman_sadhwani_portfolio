import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { studioData } from '../data/studioData';
import { blur, motionTransition, scale, spring } from '../lib/animateTokens';
import { PressButton, useCanHover } from './animate/Primitives';

export interface NavSection {
  id: string;
  label: string;
}

interface NavbarProps {
  sections: NavSection[];
  activeId: string;
  onNavigate: (id: string) => void;
}

// Brand-new floating centered glass dock inspired by editorial luxury portfolios
export default function Navbar({ sections, activeId, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const reduce = useReducedMotion();
  const canHover = useCanHover();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleClick = (id: string) => {
    onNavigate(id);
    setMobileOpen(false);
  };

  return (
    <header className="fixed top-4 sm:top-5 inset-x-0 z-50 px-4 sm:px-8 pointer-events-none">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        {/* Left Compact HS Emblem Pill */}
        <PressButton
          onClick={() => handleClick('hero')}
          aria-label="Harman Sadhwani Home"
          className="pointer-events-auto inline-flex items-center gap-2.5 pl-1.5 pr-4 py-1.5 rounded-full bg-[#0E0E0E]/82 backdrop-blur-xl border border-white/20 shadow-[0_12px_32px_rgba(0,0,0,0.45)] focus-visible:ring-2 focus-visible:ring-white"
        >
          <span className="w-7 h-7 rounded-full bg-gradient-to-br from-white via-neutral-300 to-neutral-500 flex items-center justify-center font-display text-[11px] font-bold text-[#050505]">
            HS
          </span>
          <span className="hidden sm:inline font-display text-[12px] font-semibold tracking-[0.16em] uppercase text-white">
            Harman
          </span>
        </PressButton>

        {/* Center Floating Pill Dock with Animate UI Gliding Highlight */}
        <nav
          aria-label="Primary"
          onPointerLeave={() => setHoveredId(null)}
          className={`pointer-events-auto hidden md:flex items-center gap-0.5 p-1 rounded-full backdrop-blur-2xl border transition-[background-color,border-color,box-shadow] duration-300 ${
            scrolled
              ? 'bg-[#0E0E0E]/90 border-white/28 shadow-[0_16px_44px_rgba(0,0,0,0.65)]'
              : 'bg-[#0E0E0E]/65 border-white/16 shadow-[0_8px_24px_rgba(0,0,0,0.35)]'
          }`}
        >
          {sections.map((item) => {
            const isActive = activeId === item.id;
            const isHovered = canHover && hoveredId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleClick(item.id)}
                onPointerEnter={canHover ? () => setHoveredId(item.id) : undefined}
                onFocus={() => setHoveredId(item.id)}
                onBlur={() => setHoveredId(null)}
                className={`relative px-4 py-1.5 rounded-full text-[13px] font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                  isActive ? 'text-[#050505]' : 'text-neutral-300 hover:text-white'
                }`}
              >
                {isHovered && !isActive && (
                  <motion.span
                    layoutId="dock-hover-pill"
                    transition={spring.highlight}
                    className="absolute inset-0 rounded-full bg-white/12"
                    aria-hidden="true"
                  />
                )}
                {isActive && (
                  <motion.span
                    layoutId="dock-active-pill"
                    transition={spring.selection}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-white via-neutral-200 to-white shadow-[0_0_18px_rgba(255,255,255,0.28)]"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Compact Docs + Menu Pill */}
        <div className="pointer-events-auto flex items-center gap-1.5 p-1 rounded-full bg-[#0E0E0E]/82 backdrop-blur-xl border border-white/20 shadow-[0_12px_32px_rgba(0,0,0,0.45)]">
          <motion.a
            href={studioData.brand.dossierUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileTap={reduce ? undefined : { transform: `scale(${scale.press})` }}
            transition={spring.press}
            className="hidden sm:inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-[12px] font-medium text-neutral-200 hover:bg-white/12 transition-colors"
          >
            <span>Resume</span>
            <ArrowUpRight className="w-3 h-3 text-white" />
          </motion.a>
          <motion.a
            href={studioData.brand.portfolioUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileTap={reduce ? undefined : { transform: `scale(${scale.press})` }}
            transition={spring.press}
            className="hidden sm:inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-[12px] font-medium text-[#050505] bg-white hover:bg-[#FDE68A] transition-colors"
          >
            <span>Portfolio PDF</span>
            <ArrowUpRight className="w-3 h-3" />
          </motion.a>

          <PressButton
            onClick={() => setMobileOpen((p) => !p)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="md:hidden p-2 rounded-full text-neutral-200 hover:bg-white/12"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={mobileOpen ? 'close' : 'menu'}
                initial={{ opacity: 0, scale: reduce ? 1 : scale.icon, filter: blur.icon }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                exit={{ opacity: 0, scale: reduce ? 1 : scale.icon, filter: blur.icon, transition: motionTransition.swap }}
                transition={motionTransition.swap}
                className="flex"
              >
                {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </motion.span>
            </AnimatePresence>
          </PressButton>
        </div>
      </div>

      {/* Mobile Floating Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: reduce ? 0 : -10, filter: blur.surface }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)', transition: motionTransition.menu }}
            exit={{ opacity: 0, y: reduce ? 0 : -8, filter: blur.surface, transition: motionTransition.dismiss }}
            className="pointer-events-auto md:hidden mt-3 max-w-sm ml-auto rounded-2xl bg-[#0E0E0E]/96 backdrop-blur-2xl border border-white/24 p-3 space-y-1 shadow-[0_24px_60px_rgba(0,0,0,0.8)]"
          >
            {sections.map((item) => (
              <button
                key={item.id}
                onClick={() => handleClick(item.id)}
                className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  activeId === item.id
                    ? 'bg-white text-[#050505] font-semibold'
                    : 'text-neutral-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="pt-2 mt-2 border-t border-white/14 grid grid-cols-2 gap-2">
              <a
                href={studioData.brand.dossierUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-center py-2 rounded-xl border border-white/24 text-xs font-medium text-neutral-200"
              >
                Resume ↗
              </a>
              <a
                href={studioData.brand.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-center py-2 rounded-xl bg-white text-xs font-semibold text-[#050505]"
              >
                Portfolio PDF ↗
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
