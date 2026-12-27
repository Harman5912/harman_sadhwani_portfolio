import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Briefcase, GraduationCap } from 'lucide-react';
import { skillsCategories, studioData } from '../data/studioData';
import { blur, motionTransition, shift, spring } from '../lib/animateTokens';
import { SectionReveal } from './animate/Primitives';

// Brand-new editorial 2-column Capabilities, Experience & Process section
export default function CapabilitiesTimeline() {
  const [selectedCat, setSelectedCat] = useState(skillsCategories[0].id);
  const reduce = useReducedMotion();
  const currentCat = skillsCategories.find((c) => c.id === selectedCat) || skillsCategories[0];

  return (
    <section
      id="stack"
      className="relative bg-[#0A0A0A] text-white py-24 sm:py-32 px-4 sm:px-8 border-t border-white/14"
    >
      <div className="max-w-6xl mx-auto">
        <SectionReveal className="mb-14 pb-8 border-b border-white/14">
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-white mb-3">
            02 — Background &amp; Capabilities
          </div>
          <h2 className="font-display font-medium text-[clamp(2.4rem,5vw,4rem)] leading-[1.02] tracking-[-0.035em]">
            Toolkit &amp;{' '}
            <span className="font-editorial italic font-normal text-mono-shimmer">
              Experience
            </span>
          </h2>
        </SectionReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left 5 Cols: Education, Experience & 4-Step Process */}
          <SectionReveal className="lg:col-span-5 space-y-5">
            <div className="p-6 rounded-2xl border border-white/18 bg-[#101010]">
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-white">
                  Education
                </span>
                <span className="w-8 h-8 rounded-full bg-white/12 border border-white/25 flex items-center justify-center text-white">
                  <GraduationCap className="w-4 h-4" />
                </span>
              </div>
              <h3 className="font-display text-[19px] font-semibold text-white">
                {studioData.education.degree}
              </h3>
              <p className="text-[13.5px] text-neutral-400 mt-1.5 leading-relaxed">
                {studioData.education.institution}
              </p>
            </div>

            {studioData.experience.map((exp) => (
              <div
                key={exp.id}
                className="p-6 rounded-2xl border border-white/18 bg-[#101010]"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-white">
                    Experience
                  </span>
                  <span className="w-8 h-8 rounded-full bg-white/12 border border-white/25 flex items-center justify-center text-white">
                    <Briefcase className="w-4 h-4" />
                  </span>
                </div>
                <h3 className="font-display text-[19px] font-semibold text-white">
                  {exp.role}
                </h3>
                <p className="font-mono text-[11px] text-neutral-300 mt-1">
                  {exp.organization} · {exp.duration}
                </p>
                <p className="text-[13.5px] text-neutral-400 mt-3 leading-relaxed">
                  {exp.highlights[0]}
                </p>
              </div>
            ))}

            {/* 4-Stage Process Grid (from PDF page 3) */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              {[
                { num: '01', label: 'Understand', desc: 'Clarify the need' },
                { num: '02', label: 'Plan', desc: 'Choose the right architecture' },
                { num: '03', label: 'Build', desc: 'Create & integrate' },
                { num: '04', label: 'Refine', desc: 'Test, debug, polish' },
              ].map((step) => (
                <div
                  key={step.num}
                  className="p-4 rounded-2xl border border-white/14 bg-[#0A0A0A]"
                >
                  <div className="font-mono text-[11px] text-white font-semibold">
                    {step.num}
                  </div>
                  <div className="font-display text-[15px] font-semibold text-white mt-1">
                    {step.label}
                  </div>
                  <div className="text-[12px] text-neutral-500 mt-0.5">{step.desc}</div>
                </div>
              ))}
            </div>
          </SectionReveal>

          {/* Right 7 Cols: Animate UI Gliding Tabs + Clipped Progress Bars */}
          <SectionReveal delay={0.08} className="lg:col-span-7">
            <div
              role="tablist"
              aria-label="Skill categories"
              className="flex flex-wrap gap-2 mb-6 p-1.5 rounded-2xl bg-[#101010] border border-white/18"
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
                    className={`relative px-4 py-2 rounded-xl text-[13px] font-medium transition-colors focus-visible:ring-2 focus-visible:ring-white ${
                      active ? 'text-[#050505] font-semibold' : 'text-neutral-300 hover:text-white'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="cap-tab-pill"
                        transition={spring.selection}
                        className="absolute inset-0 rounded-xl bg-gradient-to-r from-white via-neutral-200 to-white"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{cat.title.split('&')[0].trim()}</span>
                  </button>
                );
              })}
            </div>

            <div className="min-h-[380px] overflow-hidden">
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
                  className="space-y-3"
                >
                  <p className="text-[13.5px] text-neutral-500 mb-4">{currentCat.subtitle}</p>
                  {currentCat.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="p-4 sm:p-5 rounded-2xl border border-white/14 bg-[#101010]/90"
                    >
                      <div className="flex items-center justify-between gap-4 mb-1.5">
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="px-2 py-0.5 rounded bg-white/12 border border-white/24 font-mono text-[10px] font-semibold text-white shrink-0">
                            {skill.iconTag}
                          </span>
                          <span className="font-display text-[15.5px] font-semibold text-white truncate">
                            {skill.name}
                          </span>
                        </div>
                        <span className="font-mono text-[12px] text-neutral-300 tabular-nums shrink-0">
                          {skill.level}%
                        </span>
                      </div>
                      <p className="text-[12.5px] text-neutral-500 mb-3">{skill.context}</p>
                      {/* Clipped translateX bar (Animate UI Rule B9: never distorts radius) */}
                      <div className="h-1.5 w-full rounded-full bg-white/12 overflow-hidden">
                        <motion.div
                          className="h-full w-full rounded-full bg-gradient-to-r from-neutral-500 via-neutral-200 to-white"
                          initial={{ x: reduce ? `${skill.level - 100}%` : '-100%' }}
                          animate={{ x: `${skill.level - 100}%` }}
                          transition={spring.progress}
                        />
                      </div>
                    </div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
