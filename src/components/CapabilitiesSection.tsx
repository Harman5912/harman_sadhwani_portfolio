import { useState } from 'react';
import { Code2, Cpu, Database, Globe } from 'lucide-react';
import { skillsCategories } from '../data/studioData';
import RevealHeading from './RevealHeading';

const rowOne = [
  'Python',
  'TypeScript',
  'React',
  'Three.js',
  'Ollama',
  'MCP Protocol',
  'Agentic AI',
  'WebGL',
];

const rowTwo = [
  'Node.js',
  'Firebase',
  'Oracle SQL',
  'GSAP',
  'Angular',
  'RAG Pipelines',
  'REST APIs',
  'Tailwind CSS',
];

export default function CapabilitiesSection() {
  const [activeCategory, setActiveCategory] = useState<string>('core-languages');

  const categories = [
    { id: 'core-languages', label: 'Languages', icon: Code2 },
    { id: 'ai-agents', label: 'AI & Agentic', icon: Cpu },
    { id: 'frontend-3d', label: '3D & Frontend', icon: Globe },
    { id: 'backend-cloud', label: 'Backend & Cloud', icon: Database },
  ];

  const activeData =
    skillsCategories.find((c) => c.id === activeCategory) || skillsCategories[0];

  return (
    <section id="capabilities" className="relative bg-[#070709]/72 py-24 sm:py-28 px-4 sm:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="eyebrow justify-center mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626]" />
            <span>Technology Stack</span>
          </div>
          <RevealHeading
            primary="Production stack,"
            secondary="refined at scale."
            className="font-display font-bold text-[clamp(1.85rem,4vw,3rem)] leading-[1.08] tracking-[-0.03em]"
          />
          <p className="mt-4 text-sm text-[#8B8D98]">
            Core languages, autonomous AI orchestration frameworks, spatial 3D renderers, and cloud backends.
          </p>
        </div>

        {/* Dual Opposing Tech Marquee */}
        <div className="space-y-3 mb-14 marquee-mask marquee-pause overflow-hidden">
          <div className="animate-marquee-left flex items-center gap-3">
            {[...rowOne, ...rowOne, ...rowOne].map((tech, i) => (
              <div
                key={`r1-${tech}-${i}`}
                className="px-5 py-2.5 rounded bg-[#0D0D11] border border-[#1E1E24] font-mono text-xs text-zinc-200 whitespace-nowrap flex items-center gap-2.5 hover:border-[#DC2626]/60 transition-colors"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626]" />
                <span>{tech}</span>
              </div>
            ))}
          </div>

          <div className="animate-marquee-right flex items-center gap-3">
            {[...rowTwo, ...rowTwo, ...rowTwo].map((tech, i) => (
              <div
                key={`r2-${tech}-${i}`}
                className="px-5 py-2.5 rounded bg-[#0D0D11] border border-[#1E1E24] font-mono text-xs text-zinc-300 whitespace-nowrap flex items-center gap-2.5 hover:border-zinc-500 transition-colors"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-zinc-400" />
                <span>{tech}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Domain Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-[#1E1E24]">
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => {
              const Icon = cat.icon;
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded text-xs font-medium transition-all ${
                    isActive
                      ? 'bg-[#DC2626] text-white font-semibold'
                      : 'bg-[#0D0D11] border border-[#1E1E24] text-zinc-400 hover:text-white hover:border-[#27272E]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>
          <span className="font-mono text-xs text-zinc-500">{activeData.subtitle}</span>
        </div>

        {/* 6-Card Skill Precision Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {activeData.skills.map((skill) => (
            <div key={skill.name} className="arch-card p-5 text-left">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded bg-[#141419] border border-[#27272E] font-mono text-[10px] font-semibold text-zinc-200 flex items-center justify-center">
                    {skill.iconTag}
                  </span>
                  <h3 className="font-display text-sm font-bold text-white">{skill.name}</h3>
                </div>
                <span className="font-mono text-xs text-zinc-300 tabular-nums">
                  {skill.level}%
                </span>
              </div>

              <div className="w-full h-[2px] bg-[#1E1E24] overflow-hidden mb-3">
                <div
                  className="h-full bg-gradient-to-r from-[#DC2626] via-[#EF4444] to-white transition-all duration-700"
                  style={{ width: `${skill.level}%` }}
                />
              </div>

              <p className="text-xs text-[#8B8D98] leading-relaxed">{skill.context}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
