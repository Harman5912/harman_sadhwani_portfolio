import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { achievementsList } from '../data/studioData';
import { blur, motionTransition, scale, spring } from '../lib/animateTokens';
import { SectionReveal, SpotlightSurface } from './animate/Primitives';

interface HonorsGalleryProps {
  onSelectCertificate: (cert: {
    title: string;
    image: string;
    result: string;
    description: string;
  }) => void;
}

const HONOR_FILTERS = ['All', 'Award', 'Hackathon', 'Conference', 'Open Source'] as const;
type HonorFilter = (typeof HONOR_FILTERS)[number];

// Brand-new clean museum-wall certificate gallery with Animate UI reflow filtering
export default function HonorsGallery({ onSelectCertificate }: HonorsGalleryProps) {
  const [filter, setFilter] = useState<HonorFilter>('All');
  const reduce = useReducedMotion();

  const items = useMemo(() => {
    if (filter === 'All') return achievementsList;
    return achievementsList.filter((a) => a.category === filter);
  }, [filter]);

  return (
    <section
      id="honors"
      className="relative bg-[#050505] text-white py-24 sm:py-32 px-4 sm:px-8 border-t border-white/14"
    >
      <div className="max-w-6xl mx-auto">
        <SectionReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-8 border-b border-white/14">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-white mb-3">
              03 — Evidence &amp; Recognition
            </div>
            <h2 className="font-display font-medium text-[clamp(2.4rem,5vw,4rem)] leading-[1.02] tracking-[-0.035em]">
              Honors &amp;{' '}
              <span className="font-editorial italic font-normal text-mono-shimmer">
                Credentials
              </span>
            </h2>
          </div>

          {/* Animate UI Gliding Filter Pills */}
          <div className="flex flex-wrap gap-1.5">
            {HONOR_FILTERS.map((opt) => {
              const active = filter === opt;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setFilter(opt)}
                  className={`relative px-3.5 py-1.5 rounded-full text-[12px] font-medium transition-colors focus-visible:ring-2 focus-visible:ring-white ${
                    active
                      ? 'text-[#050505] font-semibold'
                      : 'text-neutral-300 border border-white/18 hover:border-white/45'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="honor-filter-pill"
                      transition={spring.selection}
                      className="absolute inset-0 rounded-full bg-white"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{opt}</span>
                </button>
              );
            })}
          </div>
        </SectionReveal>

        {/* Reflowing Framed Museum Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {items.map((item) => (
              <motion.div
                key={item.id}
                layout="position"
                initial={{ opacity: 0, scale: reduce ? 1 : scale.action, filter: blur.icon }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                exit={{
                  opacity: 0,
                  scale: reduce ? 1 : scale.action,
                  filter: blur.icon,
                  transition: motionTransition.popOut,
                }}
                transition={spring.reflow}
              >
                <SpotlightSurface
                  asButton
                  onClick={() =>
                    onSelectCertificate({
                      title: item.title,
                      image: item.certificateRef,
                      result: item.result,
                      description: item.description,
                    })
                  }
                  ariaLabel={`Inspect certificate: ${item.title}`}
                  className="group w-full rounded-2xl overflow-hidden border border-white/18 bg-[#0D0D0D] text-left hover:border-white/50 transition-colors flex flex-col h-full focus-visible:ring-2 focus-visible:ring-white"
                >
                  <div className="relative aspect-[16/10] w-full bg-[#050505] overflow-hidden border-b border-white/12">
                    <img
                      src={item.certificateRef}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover grayscale contrast-[1.08] transition-[transform,filter] duration-500 [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-[1.05] [@media(hover:hover)_and_(pointer:fine)]:group-hover:grayscale-0"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="px-2.5 py-0.5 rounded-full bg-white/12 border border-white/28 font-mono text-[9.5px] uppercase tracking-wider text-white">
                          {item.badgeLabel}
                        </span>
                        <span className="font-mono text-[10px] text-neutral-500">
                          {item.category}
                        </span>
                      </div>
                      <h3 className="font-display text-[15.5px] font-semibold text-white leading-snug line-clamp-2">
                        {item.title}
                      </h3>
                      <p className="text-[12.5px] text-neutral-500 mt-1 line-clamp-1">
                        {item.result}
                      </p>
                    </div>
                    <div className="flex items-center justify-between pt-3 border-t border-white/10 text-[11.5px] text-neutral-300 font-medium">
                      <span>View certificate</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-white" />
                    </div>
                  </div>
                </SpotlightSurface>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
