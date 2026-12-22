import { useEffect } from 'react';
import { Calendar, Check, ExternalLink, Github, X } from 'lucide-react';
import { ProjectItem } from '../data/studioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0B0B12]/88 backdrop-blur-xl"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={project.name}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl rounded-2xl bg-[#100D09] border border-[#F5B942]/30 overflow-hidden shadow-[0_40px_120px_rgba(0,0,0,0.92)] max-h-[90vh] flex flex-col text-left"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-[#070604]/85 backdrop-blur-md border border-[#F5B942]/30 text-[#FEF3C7] hover:text-white transition-colors"
          aria-label="Close project details"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="relative aspect-video w-full bg-[#070604] shrink-0 overflow-hidden border-b border-[#F5B942]/18">
          {project.video ? (
            <video
              src={project.video}
              poster={project.image}
              autoPlay
              muted
              playsInline
              loop
              onLoadedMetadata={(e) => {
                e.currentTarget.muted = true;
                e.currentTarget.volume = 0;
              }}
              onVolumeChange={(e) => {
                if (!e.currentTarget.muted || e.currentTarget.volume !== 0) {
                  e.currentTarget.muted = true;
                  e.currentTarget.volume = 0;
                }
              }}
              className="w-full h-full object-cover"
            />
          ) : (
            <img src={project.image} alt={project.name} className="w-full h-full object-cover" />
          )}
        </div>

        <div className="p-6 sm:p-8 overflow-y-auto flex-1">
          <div className="flex flex-wrap items-center gap-2.5 mb-3">
            <span className="font-mono text-[10.5px] text-[#FDE68A] uppercase tracking-wider bg-[#F5B942]/12 px-3 py-1 rounded-full border border-[#F5B942]/35">
              {project.category}
            </span>
            <span className="font-mono text-[11px] text-[#B8AA92] flex items-center gap-1.5">
              <Calendar className="w-3 h-3 text-[#F5B942]" />
              <span>{project.year}</span>
            </span>
          </div>

          <h3 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-[#FEF9E7] mb-1">
            {project.name}
          </h3>
          <p className="font-mono text-xs text-[#D4B97A] mb-4">{project.tagline}</p>

          <p className="text-[14px] text-[#C9BDA7] leading-relaxed mb-6">
            {project.description}
          </p>

          {project.highlights.length > 0 && (
            <div className="mb-6">
              <h4 className="font-mono text-[10.5px] font-semibold text-[#FDE68A] uppercase tracking-[0.18em] mb-3">
                Key Architecture
              </h4>
              <div className="space-y-2.5">
                {project.highlights.map((h) => (
                  <div key={h} className="flex items-start gap-2.5 text-[13px] text-[#E8DFCE]">
                    <Check className="w-3.5 h-3.5 text-[#F5B942] shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="mb-6">
            <h4 className="font-mono text-[10.5px] font-semibold text-[#FDE68A] uppercase tracking-[0.18em] mb-2.5">
              Technology Stack
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {project.technologies.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 rounded-full bg-[#F5B942]/8 border border-[#F5B942]/20 font-mono text-[10.5px] text-[#FEF3C7]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-5 border-t border-[#F5B942]/15">
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold px-5 py-2.5 text-[13px] inline-flex items-center gap-2"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Visit live deployment</span>
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-pill-gold rounded-full px-5 py-2.5 text-[13px] font-medium text-[#FEF9E7] inline-flex items-center gap-2"
              >
                <Github className="w-3.5 h-3.5 text-[#F5B942]" />
                <span>Source / releases</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
