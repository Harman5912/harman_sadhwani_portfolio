import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { additionalProjects, ProjectItem } from '../data/studioData';
import RevealHeading from './RevealHeading';
import { handleSpotlightLeave, handleSpotlightMove } from '../hooks/useSpotlight';

interface TrackSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export default function TrackSection({ onSelectProject }: TrackSectionProps) {
  const filters = ['All', 'Hackathon', 'Academic', 'AI'];
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered =
    activeFilter === 'All'
      ? additionalProjects
      : additionalProjects.filter(
          (p) => p.type === activeFilter || p.filterTags.includes(activeFilter)
        );

  return (
    <section
      id="track"
      data-theme="dark"
      className="relative bg-[#111119] text-[#F5F5F7] py-24 px-4 sm:px-8 border-t border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#8E9BFF] mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#8E9BFF]" />
              <span>Track &amp; Recognition</span>
            </div>
            <RevealHeading
              primary="Additional builds"
              secondary="& research papers."
              italic
              className="font-display font-medium text-[clamp(2rem,3.8vw,3rem)] leading-[1.08] tracking-[-0.03em]"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`px-4 py-1.5 rounded-full text-[12.5px] font-medium transition-colors ${
                  activeFilter === f
                    ? 'bg-white text-[#111119]'
                    : 'bg-white/[0.06] text-[#A4A4B4] hover:text-white border border-white/[0.08]'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Mercury-Style Spotlight Cards with Circular Arrow Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((item) => (
            <button
              key={item.id}
              onClick={() => onSelectProject(item)}
              onMouseMove={handleSpotlightMove}
              onMouseLeave={handleSpotlightLeave}
              className="spotlight-card group rounded-2xl border border-white/[0.08] bg-[#161621] p-6 text-left flex flex-col justify-between min-h-[250px] hover:border-white/[0.2] transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-5">
                  <span className="px-3 py-1 rounded-full bg-[#0D0D14] border border-white/[0.08] font-mono text-[10.5px] uppercase tracking-wider text-[#B8C0FF]">
                    {item.category}
                  </span>
                  <span className="font-mono text-[11px] text-[#7E7E90] tabular-nums">
                    {item.year}
                  </span>
                </div>

                <h3 className="font-display text-[19px] font-medium tracking-[-0.02em] text-white leading-snug">
                  {item.name}
                </h3>
                <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#9C9CA8] line-clamp-2">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/[0.06] flex items-center justify-between">
                <span className="font-mono text-[10.5px] uppercase tracking-wider text-[#8E8E9E] truncate pr-3">
                  {item.outcome}
                </span>
                <span className="circle-arrow-btn shrink-0">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
