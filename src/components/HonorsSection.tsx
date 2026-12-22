import { useState } from 'react';
import { ArrowUpRight, Fingerprint, Pause, Play } from 'lucide-react';
import { achievementsList } from '../data/studioData';
import RevealHeading from './RevealHeading';
import { handleSpotlightLeave, handleSpotlightMove } from '../hooks/useSpotlight';

interface HonorsSectionProps {
  onSelectCertificate: (cert: {
    title: string;
    image: string;
    result: string;
    description: string;
  }) => void;
}

export default function HonorsSection({ onSelectCertificate }: HonorsSectionProps) {
  const featuredHonors = [
    achievementsList.find((a) => a.id === 'web-kriti-2026-winner') || achievementsList[0],
    achievementsList.find((a) => a.id === 'exuberance-26') || achievementsList[0],
    achievementsList.find((a) => a.id === 'ichis-2026-win') || achievementsList[1],
    achievementsList.find((a) => a.id === 'hackathon-2-0') || achievementsList[3],
  ];

  const [featuredIdx, setFeaturedIdx] = useState(0);
  const [galleryPaused, setGalleryPaused] = useState(false);
  const [controls, setControls] = useState([true, false, true]);

  const activeHonor = featuredHonors[featuredIdx];
  const rowA = achievementsList.slice(0, 7);
  const rowB = achievementsList.slice(7);

  const toggleControl = (i: number) => {
    setControls((prev) => prev.map((v, idx) => (idx === i ? !v : v)));
  };

  return (
    <section
      id="honors"
      data-theme="dark"
      className="relative bg-[#111119] text-[#F5F5F7] py-28 sm:py-32 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Heading */}
        <div className="max-w-2xl mb-14">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#8E9BFF] mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#8E9BFF]" />
            <span>Engineering Standards &amp; Honors</span>
          </div>
          <RevealHeading
            primary="Built for trust."
            secondary="Proven in competition."
            italic
            className="font-display font-medium text-[clamp(2.2rem,4.5vw,3.5rem)] leading-[1.06] tracking-[-0.03em]"
          />
        </div>

        {/* Mercury-Style 3 Tactile Backlit Sculpture Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-24">
          {/* Card 1: Glowing Coverage Bar */}
          <div
            onMouseMove={handleSpotlightMove}
            onMouseLeave={handleSpotlightLeave}
            className="spotlight-card rounded-2xl border border-white/[0.08] bg-[#161621] p-7 flex flex-col justify-between min-h-[300px] overflow-hidden"
          >
            <div className="flex flex-col justify-center gap-3 my-auto py-4">
              <div className="w-32 h-9 rounded-full bg-white/[0.06] border border-white/[0.08] flex items-center px-3.5 text-[11px] font-mono text-[#7E7E90]">
                Cloud Only
              </div>
              <div className="relative w-full h-11 rounded-full bg-gradient-to-r from-[#5265FF] via-[#8E9BFF] to-[#D6DCFF] shadow-[0_0_40px_rgba(82,101,255,0.45)] flex items-center justify-between px-4 text-[#111119] text-[12px] font-semibold">
                <span>Local + Cloud Hybrid</span>
                <span className="font-mono text-[11px]">100%</span>
              </div>
            </div>
            <div>
              <h3 className="font-display text-[18px] font-medium text-white">
                Private-first inference
              </h3>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#9C9CA8]">
                On-device Ollama fallback keeps proprietary codebases and workflows off external servers.
              </p>
            </div>
          </div>

          {/* Card 2: Concentric Ripple-Lit Glyph */}
          <div
            onMouseMove={handleSpotlightMove}
            onMouseLeave={handleSpotlightLeave}
            className="spotlight-card rounded-2xl border border-white/[0.08] bg-[#161621] p-7 flex flex-col justify-between min-h-[300px] overflow-hidden"
          >
            <div className="relative flex items-center justify-center h-[132px] my-auto">
              <div className="absolute w-32 h-32 rounded-full border border-[#8E9BFF]/15" />
              <div className="absolute w-24 h-24 rounded-full border border-[#8E9BFF]/25" />
              <div className="w-16 h-16 rounded-full bg-[#5265FF]/20 border border-[#8E9BFF]/40 shadow-[0_0_45px_rgba(82,101,255,0.45)] flex items-center justify-center">
                <Fingerprint className="w-7 h-7 text-[#E0E4FF]" />
              </div>
            </div>
            <div>
              <h3 className="font-display text-[18px] font-medium text-white">
                Verified credentials
              </h3>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#9C9CA8]">
                Every trophy, research paper, and hackathon medal is backed by an auditable certificate artifact.
              </p>
            </div>
          </div>

          {/* Card 3: 3 Interactive Glowing Toggle Pills */}
          <div
            onMouseMove={handleSpotlightMove}
            onMouseLeave={handleSpotlightLeave}
            className="spotlight-card rounded-2xl border border-white/[0.08] bg-[#161621] p-7 flex flex-col justify-between min-h-[300px] overflow-hidden"
          >
            <div className="flex flex-col gap-2.5 my-auto py-3">
              {['Sandbox Execution', 'AST Diagnostics', 'Telemetry Stream'].map((label, i) => {
                const on = controls[i];
                return (
                  <button
                    key={label}
                    onClick={() => toggleControl(i)}
                    className={`w-full px-4 py-2.5 rounded-full border flex items-center justify-between text-[12.5px] font-medium transition-all duration-300 ${
                      on
                        ? 'bg-[#5265FF]/18 border-[#8E9BFF]/45 text-white shadow-[0_0_24px_rgba(82,101,255,0.22)]'
                        : 'bg-white/[0.03] border-white/[0.08] text-[#8E8E9E]'
                    }`}
                  >
                    <span>{label}</span>
                    <span
                      className={`w-2 h-2 rounded-full transition-colors ${
                        on ? 'bg-[#8E9BFF] shadow-[0_0_8px_#8E9BFF]' : 'bg-white/20'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
            <div>
              <h3 className="font-display text-[18px] font-medium text-white">
                Controls at your fingertips
              </h3>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#9C9CA8]">
                Explicit human-in-the-loop toggles for every autonomous agent capability.
              </p>
            </div>
          </div>
        </div>

        {/* Mercury-Style Featured Honor Carousel with Segmented Progress Tabs */}
        <div className="mb-20">
          <div className="rounded-2xl border border-white/[0.1] bg-[#161621] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between gap-8">
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-white/[0.06] border border-white/[0.1] text-[11px] font-mono uppercase tracking-[0.12em] text-[#B8C0FF] mb-6">
                  {activeHonor.badgeLabel}
                </span>
                <h3 className="font-display text-[clamp(1.6rem,3vw,2.25rem)] font-medium tracking-[-0.025em] text-white leading-tight">
                  {activeHonor.title}
                </h3>
                <p className="mt-4 text-[15px] leading-[1.62] text-[#A4A4B4]">
                  {activeHonor.description}
                </p>
              </div>
              <div className="flex items-center justify-between pt-5 border-t border-white/[0.08]">
                <span className="font-mono text-[11.5px] text-[#8E8E9E]">
                  {activeHonor.dateOrContext}
                </span>
                <button
                  onClick={() =>
                    onSelectCertificate({
                      title: activeHonor.title,
                      image: activeHonor.certificateRef,
                      result: activeHonor.result,
                      description: activeHonor.description,
                    })
                  }
                  className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#B8C0FF] hover:text-white transition-colors"
                >
                  <span>View certificate</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <button
              onClick={() =>
                onSelectCertificate({
                  title: activeHonor.title,
                  image: activeHonor.certificateRef,
                  result: activeHonor.result,
                  description: activeHonor.description,
                })
              }
              className="lg:col-span-6 relative min-h-[280px] lg:min-h-[340px] bg-[#0D0D14] overflow-hidden group text-left"
            >
              <img
                src={activeHonor.certificateRef}
                alt={activeHonor.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(22,22,33,0.45) 0%, transparent 40%)',
                }}
              />
            </button>
          </div>

          {/* 4-Segment Progress-Bar Tabs */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5">
            {featuredHonors.map((honor, idx) => (
              <button
                key={honor.id}
                onClick={() => setFeaturedIdx(idx)}
                className="text-left group focus:outline-none"
              >
                <div className="h-[2.5px] rounded-full bg-white/[0.1] overflow-hidden mb-2">
                  <div
                    className={`h-full rounded-full bg-[#8E9BFF] transition-all duration-500 ${
                      idx === featuredIdx ? 'w-full' : 'w-0 group-hover:w-1/3'
                    }`}
                  />
                </div>
                <div
                  className={`text-[12px] font-medium truncate transition-colors ${
                    idx === featuredIdx ? 'text-white' : 'text-[#7E7E90] group-hover:text-[#CFCFD9]'
                  }`}
                >
                  {honor.badgeLabel}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Dual-Row Edge-Faded Infinite Certificate Gallery */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 flex items-center justify-between mb-5">
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#7E7E90]">
          Verified Archive · 14 Certificates (click any to inspect)
        </span>
        <button
          onClick={() => setGalleryPaused((p) => !p)}
          className="w-8 h-8 rounded-full glass-pill-dark flex items-center justify-center text-[#A4A4B4] hover:text-white"
          aria-label={galleryPaused ? 'Resume archive scroll' : 'Pause archive scroll'}
        >
          {galleryPaused ? <Play className="w-3 h-3 ml-0.5" /> : <Pause className="w-3 h-3" />}
        </button>
      </div>

      <div className="marquee-mask marquee-pause space-y-4 overflow-hidden">
        <div
          className="animate-gallery-left gap-4"
          style={{ animationPlayState: galleryPaused ? 'paused' : undefined }}
        >
          {[...rowA, ...rowA].map((item, idx) => (
            <button
              key={`a-${item.id}-${idx}`}
              onClick={() =>
                onSelectCertificate({
                  title: item.title,
                  image: item.certificateRef,
                  result: item.result,
                  description: item.description,
                })
              }
              className="group relative w-[260px] h-[168px] shrink-0 rounded-xl overflow-hidden border border-white/[0.1] bg-[#161621] text-left focus:outline-none"
            >
              <img
                src={item.certificateRef}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D14]/90 via-transparent to-transparent flex items-end p-3">
                <span className="text-[11.5px] font-medium text-white line-clamp-1">
                  {item.title}
                </span>
              </div>
            </button>
          ))}
        </div>

        <div
          className="animate-gallery-right gap-4"
          style={{ animationPlayState: galleryPaused ? 'paused' : undefined }}
        >
          {[...rowB, ...rowB].map((item, idx) => (
            <button
              key={`b-${item.id}-${idx}`}
              onClick={() =>
                onSelectCertificate({
                  title: item.title,
                  image: item.certificateRef,
                  result: item.result,
                  description: item.description,
                })
              }
              className="group relative w-[260px] h-[168px] shrink-0 rounded-xl overflow-hidden border border-white/[0.1] bg-[#161621] text-left focus:outline-none"
            >
              <img
                src={item.certificateRef}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D14]/90 via-transparent to-transparent flex items-end p-3">
                <span className="text-[11.5px] font-medium text-white line-clamp-1">
                  {item.title}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
