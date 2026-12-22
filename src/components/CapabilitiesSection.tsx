import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { skillsCategories, studioData } from '../data/studioData';
import RevealHeading from './RevealHeading';

gsap.registerPlugin(ScrollTrigger);

export default function CapabilitiesSection() {
  const [activeCat, setActiveCat] = useState(skillsCategories[0].id);
  const statsRef = useRef<HTMLDivElement>(null);

  const selectedCategory =
    skillsCategories.find((c) => c.id === activeCat) ?? skillsCategories[0];

  useEffect(() => {
    const el = statsRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const counters = el.querySelectorAll<HTMLElement>('[data-count-target]');
    const ctx = gsap.context(() => {
      counters.forEach((counter) => {
        const target = parseFloat(counter.dataset.countTarget || '0');
        const suffix = counter.dataset.countSuffix || '';
        const pad = counter.dataset.countPad === 'true';
        const obj = { val: 0 };

        gsap.to(obj, {
          val: target,
          duration: 1.4,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 84%',
            once: true,
          },
          onUpdate: () => {
            const rounded = Math.round(obj.val);
            counter.textContent = `${pad && rounded < 10 ? '0' : ''}${rounded}${suffix}`;
          },
        });
      });
    }, statsRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="capabilities"
      data-theme="light"
      className="relative bg-white text-[#14141D] pb-28 sm:pb-32 px-4 sm:px-8"
    >
      <div className="max-w-7xl mx-auto">
        {/* Stack Matrix */}
        <div className="pt-16 border-t border-[#14141D]/[0.08]">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#5265FF] mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-[#5265FF]" />
                <span>Technical Stack</span>
              </div>
              <RevealHeading
                primary="Precision across"
                secondary="every layer of the stack."
                italic
                theme="light"
                className="font-display font-medium text-[clamp(2rem,3.8vw,3rem)] leading-[1.08] tracking-[-0.03em]"
              />
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {skillsCategories.map((cat) => {
                const isActive = cat.id === activeCat;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCat(cat.id)}
                    className={`px-4 py-2 rounded-full text-[13px] font-medium transition-all duration-300 ${
                      isActive
                        ? 'bg-[#14141D] text-white shadow-sm'
                        : 'bg-[#F4F3EF] text-[#5C5C68] hover:text-[#14141D] hover:bg-[#EAE9E4]'
                    }`}
                  >
                    {cat.title.split('&')[0].trim()}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {selectedCategory.skills.map((skill) => (
              <div
                key={skill.name}
                className="p-5 rounded-2xl bg-[#F4F3EF]/85 border border-[#14141D]/[0.06] hover:border-[#5265FF]/35 transition-colors"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-[10.5px] font-semibold tracking-wider uppercase px-2 py-0.5 rounded bg-white text-[#5265FF] border border-[#14141D]/[0.06]">
                    {skill.iconTag}
                  </span>
                  <span className="font-mono text-[12px] text-[#5C5C68] tabular-nums">
                    {skill.level}%
                  </span>
                </div>
                <div className="font-display text-[16px] font-semibold text-[#14141D]">
                  {skill.name}
                </div>
                <p className="mt-1.5 text-[13px] text-[#5C5C68] leading-relaxed">
                  {skill.context}
                </p>
                <div className="mt-4 h-1 w-full rounded-full bg-[#14141D]/[0.08] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#5265FF] transition-all duration-700"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mercury-Style Open Editorial Pull-Quote (Zero Box) */}
        <div className="mt-28 sm:mt-36 max-w-4xl mx-auto text-center">
          <blockquote className="font-editorial text-[clamp(2rem,4.4vw,3.4rem)] leading-[1.16] tracking-[-0.015em] text-[#14141D]">
            “Great systems don’t shout for attention — they move with quiet, effortless{' '}
            <span className="italic text-[#5265FF]">precision</span>.”
          </blockquote>
          <div className="mt-6 text-[13px] font-medium text-[#5C5C68]">
            {studioData.brand.name} · {studioData.education.degree}
          </div>
        </div>

        {/* 4-Column Hairline-Divided Monumental Stat Strip with Count-Up */}
        <div
          ref={statsRef}
          className="mt-20 pt-14 border-t border-[#14141D]/[0.1] grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-[#14141D]/[0.1]"
        >
          {[
            { target: 3, suffix: '+', pad: true, label: 'Major Flagships', sub: 'Keys.AI, Crown Code & ReviewBOT' },
            { target: 14, suffix: '+', pad: false, label: 'Honors & Awards', sub: 'National hackathons & research' },
            { target: 25, suffix: '+', pad: false, label: 'Live Prototypes', sub: 'Shipped across AI & 3D WebGL' },
            { target: 14, suffix: '', pad: false, label: 'Verified Certificates', sub: 'Audited & browsable below' },
          ].map((item) => (
            <div key={item.label} className="lg:px-8 text-center lg:text-left">
              <div
                data-count-target={item.target}
                data-count-suffix={item.suffix}
                data-count-pad={item.pad ? 'true' : 'false'}
                className="font-display text-[clamp(2.5rem,4.4vw,3.6rem)] font-medium tracking-[-0.04em] text-[#14141D] tabular-nums leading-none"
              >
                {item.pad && item.target < 10 ? '0' : ''}
                {item.target}
                {item.suffix}
              </div>
              <div className="mt-3 font-display text-[14.5px] font-semibold text-[#14141D]">
                {item.label}
              </div>
              <div className="mt-0.5 text-[12.5px] text-[#6E6E7C]">{item.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
