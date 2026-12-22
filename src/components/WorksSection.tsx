import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Pause, Play } from 'lucide-react';
import { flagshipProjects, ProjectItem, studioData } from '../data/studioData';
import RevealHeading from './RevealHeading';
import { handleSpotlightLeave, handleSpotlightMove } from '../hooks/useSpotlight';

interface WorksSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export default function WorksSection({ onSelectProject }: WorksSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [videoPaused, setVideoPaused] = useState(false);
  const [marqueePaused, setMarqueePaused] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const activeProject = flagshipProjects[activeIndex];

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.currentTime = 0;
    if (!videoPaused) {
      vid.play().catch(() => {});
    }
  }, [activeIndex, videoPaused]);

  const toggleVideo = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (videoPaused) {
      vid.play().catch(() => {});
      setVideoPaused(false);
    } else {
      vid.pause();
      setVideoPaused(true);
    }
  };

  return (
    <section
      id="works"
      data-theme="dark"
      className="relative bg-[#111119] text-[#F5F5F7] pt-24 pb-28 overflow-hidden"
    >
      {/* Monochrome Infinite Milestone Marquee with Pause Toggle */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 mb-24">
        <div className="flex items-center justify-between gap-4 mb-5">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#7E7E90]">
            Selected systems &amp; milestones
          </span>
          <button
            onClick={() => setMarqueePaused((p) => !p)}
            className="w-8 h-8 rounded-full glass-pill-dark flex items-center justify-center text-[#A4A4B4] hover:text-white"
            aria-label={marqueePaused ? 'Play ticker' : 'Pause ticker'}
          >
            {marqueePaused ? <Play className="w-3 h-3 ml-0.5" /> : <Pause className="w-3 h-3" />}
          </button>
        </div>

        <div className="marquee-mask marquee-pause overflow-hidden py-4 border-y border-white/[0.08]">
          <div
            className="animate-marquee-left items-center gap-12"
            style={{ animationPlayState: marqueePaused ? 'paused' : undefined }}
          >
            {[...studioData.milestonesMarquee, ...studioData.milestonesMarquee].map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="font-display text-[15px] sm:text-[17px] font-medium tracking-[0.04em] text-[#8E8E9E] hover:text-white transition-colors whitespace-nowrap flex items-center gap-12"
              >
                <span>{item}</span>
                <span className="w-1 h-1 rounded-full bg-[#5265FF]/70" aria-hidden="true" />
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Mercury-Style Split-Screen Interactive Flagship Showcase */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="max-w-2xl mb-14">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#8E9BFF] mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#8E9BFF]" />
            <span>Flagship Architecture</span>
          </div>
          <RevealHeading
            primary="Everything I build."
            secondary="All in one craft."
            italic
            className="font-display font-medium text-[clamp(2.2rem,4.5vw,3.6rem)] leading-[1.06] tracking-[-0.03em]"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left ~42%: Vertical Hairline Accordion */}
          <div className="lg:col-span-5 divide-y divide-white/[0.1] border-y border-white/[0.1]">
            {flagshipProjects.map((project, index) => {
              const isActive = index === activeIndex;
              return (
                <div key={project.id} className="group">
                  <button
                    onClick={() => setActiveIndex(index)}
                    className="w-full py-6 text-left flex items-start justify-between gap-4 focus:outline-none"
                  >
                    <div className="flex items-start gap-3.5">
                      <span
                        className={`mt-2 w-2 h-2 rounded-full shrink-0 transition-all duration-300 ${
                          isActive
                            ? 'bg-[#8E9BFF] shadow-[0_0_12px_rgba(142,155,255,0.85)]'
                            : 'bg-white/20 group-hover:bg-white/40'
                        }`}
                      />
                      <div>
                        <span
                          className={`block font-display text-[20px] font-medium tracking-[-0.02em] transition-colors ${
                            isActive ? 'text-white' : 'text-[#8E8E9E] group-hover:text-[#CFCFD9]'
                          }`}
                        >
                          {project.name}
                        </span>
                        <span className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[#6E6E80] mt-1">
                          {project.category} · {project.year}
                        </span>
                      </div>
                    </div>
                    <span
                      className={`font-mono text-[11px] px-2.5 py-1 rounded-full border shrink-0 transition-colors ${
                        isActive
                          ? 'border-[#8E9BFF]/40 text-[#B8C0FF] bg-[#5265FF]/10'
                          : 'border-white/[0.08] text-[#6E6E80]'
                      }`}
                    >
                      {project.status}
                    </span>
                  </button>

                  {/* Smooth Accordion Expand Content */}
                  <div
                    className={`overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isActive ? 'max-h-[260px] opacity-100 pb-6' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <div className="pl-5.5 sm:pl-6 space-y-4">
                      <p className="text-[14.5px] leading-[1.6] text-[#A4A4B4]">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {project.technologies.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-[11px] text-[#CFCFD9]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      <button
                        onClick={() => onSelectProject(project)}
                        className="inline-flex items-center gap-2 text-[13px] font-medium text-[#B8C0FF] hover:text-white transition-colors underline underline-offset-4 decoration-[#5265FF]/60"
                      >
                        <span>Inspect case study</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right ~58%: Elevated Dark App Frame with Live Looping Video */}
          <div className="lg:col-span-7">
            <div
              onMouseMove={handleSpotlightMove}
              onMouseLeave={handleSpotlightLeave}
              className="spotlight-card group rounded-2xl overflow-hidden border border-white/[0.1] bg-[#181823] shadow-[0_32px_90px_-20px_rgba(0,0,0,0.8)]"
            >
              {/* Subtle Window Header */}
              <div className="h-11 px-5 border-b border-white/[0.08] flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-[#8E9BFF]" />
                  <span className="font-mono text-[11px] text-[#CFCFD9] tracking-wide">
                    {activeProject.name}
                  </span>
                  <span className="hidden sm:inline text-[#5E5E70]">—</span>
                  <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-[0.12em] text-[#8E8E9E]">
                    {activeProject.outcome}
                  </span>
                </div>
                <button
                  onClick={() => onSelectProject(activeProject)}
                  className="circle-arrow-btn !w-7 !h-7"
                  aria-label={`Open ${activeProject.name} case study`}
                >
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Video Stage */}
              <div className="relative aspect-[16/10] bg-[#0D0D14] overflow-hidden">
                {activeProject.video ? (
                  <video
                    ref={videoRef}
                    key={activeProject.video}
                    src={activeProject.video}
                    poster={activeProject.image}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                  />
                ) : (
                  <img
                    src={activeProject.image}
                    alt={activeProject.name}
                    className="w-full h-full object-cover"
                  />
                )}

                {/* Soft Edge Vignette */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(180deg, transparent 58%, rgba(13,13,20,0.88) 100%)',
                  }}
                />

                {/* Bottom Controls Overlay */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <button
                    onClick={toggleVideo}
                    className="w-9 h-9 rounded-full bg-[#111119]/75 backdrop-blur-md border border-white/[0.15] flex items-center justify-center text-white hover:bg-[#5265FF] hover:border-[#5265FF] transition-colors"
                    aria-label={videoPaused ? 'Play preview' : 'Pause preview'}
                  >
                    {videoPaused ? (
                      <Play className="w-3.5 h-3.5 ml-0.5" />
                    ) : (
                      <Pause className="w-3.5 h-3.5" />
                    )}
                  </button>

                  <button
                    onClick={() => onSelectProject(activeProject)}
                    className="px-4 py-2 rounded-full bg-[#111119]/78 backdrop-blur-md border border-white/[0.15] text-[12px] font-medium text-white hover:bg-white hover:text-[#111119] transition-colors inline-flex items-center gap-1.5"
                  >
                    <span>Open details</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Bottom Segmented Progress Tabs (Mercury pattern) */}
              <div className="px-5 py-4 bg-[#14141E] border-t border-white/[0.06] grid grid-cols-3 gap-3">
                {flagshipProjects.map((proj, idx) => (
                  <button
                    key={proj.id}
                    onClick={() => setActiveIndex(idx)}
                    className="text-left group/tab focus:outline-none"
                  >
                    <div className="h-[2px] w-full rounded-full bg-white/[0.1] overflow-hidden mb-2">
                      <div
                        className={`h-full rounded-full bg-[#8E9BFF] transition-all duration-500 ${
                          idx === activeIndex ? 'w-full' : 'w-0 group-hover/tab:w-1/3'
                        }`}
                      />
                    </div>
                    <span
                      className={`text-[11.5px] font-medium transition-colors truncate block ${
                        idx === activeIndex ? 'text-white' : 'text-[#7E7E90] group-hover/tab:text-[#CFCFD9]'
                      }`}
                    >
                      {proj.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
