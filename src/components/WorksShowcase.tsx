import { ArrowUpRight, Github } from 'lucide-react';
import {
  additionalProjects,
  flagshipProjects,
  moreOnGitHub,
  ProjectItem,
} from '../data/studioData';
import { scale, spring } from '../lib/animateTokens';
import { motion, useReducedMotion } from 'motion/react';
import { PressButton, SectionReveal, SpotlightSurface } from './animate/Primitives';

interface WorksShowcaseProps {
  onSelectProject: (project: ProjectItem) => void;
}

// Brand-new alternating editorial case study layout + clean archive ledger
export default function WorksShowcase({ onSelectProject }: WorksShowcaseProps) {
  const reduce = useReducedMotion();

  return (
    <section
      id="works"
      className="relative bg-[#050505] text-white py-24 sm:py-32 px-4 sm:px-8 border-t border-white/14"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Heading */}
        <SectionReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 pb-8 border-b border-white/14">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-white mb-3">
              01 — Featured Work
            </div>
            <h2 className="font-display font-medium text-[clamp(2.4rem,5vw,4rem)] leading-[1.02] tracking-[-0.035em]">
              Selected{' '}
              <span className="font-editorial italic font-normal text-mono-shimmer">
                Case Studies
              </span>
            </h2>
          </div>
          <p className="text-[14.5px] text-neutral-400 max-w-sm leading-relaxed">
            Six flagship AI products shipped from idea to production — voice assistants, coding agents, BI tools, and SaaS platforms.
          </p>
        </SectionReveal>

        {/* Alternating Full-Width Editorial Case Study Rows */}
        <div className="space-y-16 sm:space-y-24">
          {flagshipProjects.map((project, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <SectionReveal key={project.id} delay={0.04}>
                <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  {/* Large Media Stage */}
                  <div className={`lg:col-span-7 ${reversed ? 'lg:order-2' : 'lg:order-1'}`}>
                    <SpotlightSurface
                      asButton
                      onClick={() => onSelectProject(project)}
                      ariaLabel={`Inspect ${project.name}`}
                      className="group block w-full rounded-2xl overflow-hidden border border-white/20 bg-[#0D0D0D] shadow-[0_28px_80px_-24px_rgba(0,0,0,0.85)] focus-visible:ring-2 focus-visible:ring-white"
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#050505]">
                        {project.video ? (
                          <video
                            src={project.video}
                            poster={project.image}
                            autoPlay
                            loop
                            muted
                            playsInline
                            className="w-full h-full object-cover grayscale contrast-[1.08] transition-[transform,filter] duration-500 [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-[1.04] [@media(hover:hover)_and_(pointer:fine)]:group-hover:grayscale-0"
                          />
                        ) : (
                          <img
                            src={project.image}
                            alt={project.name}
                            loading="lazy"
                            className="w-full h-full object-cover grayscale contrast-[1.1] transition-[transform,filter] duration-500 [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-[1.04] [@media(hover:hover)_and_(pointer:fine)]:group-hover:grayscale-0"
                          />
                        )}
                      </div>
                    </SpotlightSurface>
                  </div>

                  {/* Editorial Info Column */}
                  <div className={`lg:col-span-5 ${reversed ? 'lg:order-1' : 'lg:order-2'}`}>
                    <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-300 mb-4">
                      <span className="text-white font-semibold">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="w-6 h-[1px] bg-white/35" />
                      <span>{project.category}</span>
                      <span className="ml-auto text-neutral-500 tabular-nums">{project.year}</span>
                    </div>

                    <h3 className="font-display text-[clamp(1.75rem,3vw,2.35rem)] font-medium tracking-[-0.03em] text-white leading-[1.1]">
                      {project.name}
                    </h3>
                    <div className="mt-1.5 font-editorial italic text-[20px] text-white/90">
                      {project.tagline}
                    </div>

                    <p className="mt-4 text-[14.5px] leading-[1.68] text-neutral-400">
                      {project.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 rounded-full bg-[#101010] border border-white/18 font-mono text-[10.5px] text-neutral-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-7 flex flex-wrap items-center gap-3">
                      <PressButton
                        onClick={() => onSelectProject(project)}
                        className="btn-mono px-5 py-2.5 text-[13px] inline-flex items-center gap-1.5"
                      >
                        <span>Case study</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </PressButton>

                      {project.github && (
                        <motion.a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileTap={reduce ? undefined : { transform: `scale(${scale.press})` }}
                          transition={spring.press}
                          className="glass-pill-mono rounded-full px-4 py-2.5 text-[12.5px] font-medium text-neutral-200 inline-flex items-center gap-1.5"
                        >
                          <Github className="w-3.5 h-3.5 text-white" />
                          <span>Repo</span>
                        </motion.a>
                      )}
                    </div>
                  </div>
                </article>
              </SectionReveal>
            );
          })}
        </div>

        {/* Clean Hairline Archive Ledger for Additional Builds */}
        <SectionReveal className="mt-28 pt-14 border-t border-white/14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-white mb-2">
                Archive &amp; Competitions
              </div>
              <h3 className="font-display text-[26px] sm:text-[30px] font-medium tracking-[-0.025em] text-white">
                Hackathons &amp; Research Builds
              </h3>
            </div>
            <span className="font-mono text-[11px] text-neutral-500">
              {additionalProjects.length} Entries · Click any row
            </span>
          </div>

          <div className="divide-y divide-white/12 border-y border-white/12">
            {additionalProjects.map((item) => (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => onSelectProject(item)}
                whileTap={reduce ? undefined : { transform: `scale(${scale.choice})` }}
                whileHover={reduce ? undefined : { x: 4 }}
                transition={spring.highlight}
                className="group w-full py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-lg px-2 hover:bg-white/[0.03] transition-colors"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <span className="font-mono text-[11px] text-neutral-500 tabular-nums shrink-0">
                    {item.year}
                  </span>
                  <div className="min-w-0">
                    <div className="font-display text-[17px] font-medium text-white group-hover:text-white transition-colors truncate">
                      {item.name}
                    </div>
                    <div className="text-[12.5px] text-neutral-500 truncate">
                      {item.tagline}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="px-3 py-1 rounded-full bg-[#101010] border border-white/16 font-mono text-[10px] uppercase tracking-wider text-neutral-300">
                    {item.category}
                  </span>
                  <span className="circle-arrow-btn !w-8 !h-8">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </motion.button>
            ))}
          </div>

          {/* More on GitHub */}
          <div className="mt-10 flex flex-wrap items-center gap-2.5">
            <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-neutral-500 mr-2">
              More on GitHub
            </span>
            {moreOnGitHub.map((repo) => (
              <motion.a
                key={repo.name}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                whileTap={reduce ? undefined : { transform: `scale(${scale.press})` }}
                transition={spring.press}
                className="px-3.5 py-1.5 rounded-full glass-pill-mono font-mono text-[11.5px] text-neutral-200 inline-flex items-center gap-1.5"
              >
                <span>{repo.name}</span>
                <ArrowUpRight className="w-3 h-3 text-white" />
              </motion.a>
            ))}
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
