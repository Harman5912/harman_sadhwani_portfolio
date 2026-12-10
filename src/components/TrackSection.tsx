import { Briefcase, Building2, Calendar, CheckCircle2, GraduationCap, Shield } from 'lucide-react';
import { certifications, studioData } from '../data/studioData';
import RevealHeading from './RevealHeading';

export default function TrackSection() {
  const { experience, education } = studioData;

  return (
    <section id="track" className="relative bg-[#070709]/72 py-24 sm:py-28 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left 5 Cols: Experience + Education */}
          <div className="lg:col-span-5 text-left space-y-6">
            <div>
              <div className="eyebrow mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626]" />
                <span>Track &amp; Foundation</span>
              </div>
              <RevealHeading
                primary="Experience,"
                secondary="academic rigor."
                className="font-display font-bold text-[clamp(1.85rem,3.6vw,2.65rem)] leading-[1.08] tracking-[-0.03em]"
              />
            </div>

            {experience.map((exp) => (
              <div key={exp.id} className="arch-card p-6 text-left">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[#DC2626] uppercase tracking-wider">
                    <Briefcase className="w-3.5 h-3.5" />
                    <span>{exp.track}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] text-zinc-400">
                    <Calendar className="w-3 h-3" />
                    <span>{exp.duration}</span>
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold text-white mb-1">{exp.role}</h3>
                <div className="flex items-center gap-1.5 font-mono text-xs text-zinc-400 mb-4">
                  <Building2 className="w-3.5 h-3.5 text-[#DC2626]" />
                  <span>{exp.organization}</span>
                </div>

                <div className="space-y-2.5">
                  {exp.highlights.map((h) => (
                    <div key={h} className="flex items-start gap-2.5 text-xs text-[#8B8D98]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#DC2626] shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            <div className="arch-card p-6 text-left">
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-zinc-300 uppercase tracking-wider">
                  <GraduationCap className="w-3.5 h-3.5 text-[#DC2626]" />
                  <span>Academic Program</span>
                </span>
                <span className="px-2 py-0.5 rounded bg-[#DC2626]/15 border border-[#DC2626]/30 font-mono text-[10px] text-[#EF4444]">
                  Active Scholar
                </span>
              </div>
              <h3 className="font-display text-lg font-bold text-white mb-1.5">
                {education.degree}
              </h3>
              <p className="text-xs text-[#8B8D98] leading-relaxed">{education.focus}</p>
            </div>
          </div>

          {/* Right 7 Cols: 6 Technical Certifications */}
          <div className="lg:col-span-7 text-left">
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#1E1E24]">
              <h3 className="font-display text-lg font-bold text-white">
                Technical Certifications
              </h3>
              <span className="font-mono text-xs text-zinc-500">06 CREDENTIALS</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {certifications.map((cred, idx) => (
                <div key={cred.id} className="arch-card p-5 text-left group">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-[10px] text-[#DC2626] uppercase tracking-wider">
                      {cred.provider}
                    </span>
                    <span className="font-mono text-[10px] text-zinc-600">
                      0{idx + 1}
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5 mb-1.5">
                    <Shield className="w-4 h-4 text-zinc-400 group-hover:text-[#DC2626] transition-colors shrink-0 mt-0.5" />
                    <h4 className="font-display text-sm font-bold text-white">{cred.title}</h4>
                  </div>
                  <p className="text-xs text-[#8B8D98] leading-relaxed pl-6">
                    {cred.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
