import { Suspense, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { Calendar, Check, ExternalLink, Github, X } from 'lucide-react';
import { ProjectItem } from '../data/studioData';
import ProjectChromeModel from './canvas/ProjectChromeModel';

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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/90 backdrop-blur-xl"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl rounded bg-[#0B0B0F] border border-[#27272E] overflow-hidden shadow-2xl max-h-[90vh] flex flex-col text-left"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded bg-[#070709]/85 border border-[#27272E] text-zinc-300 hover:text-white transition-colors"
          aria-label="Close project details"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="relative aspect-video w-full bg-black shrink-0 overflow-hidden border-b border-[#1E1E24]">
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

          {/* Interactive 3D Chrome Sculpture Corner */}
          <div className="absolute bottom-2 right-2 w-24 h-24 pointer-events-none">
            <Canvas camera={{ position: [0, 0, 3.1], fov: 42 }}>
              <Suspense fallback={null}>
                <ProjectChromeModel type={project.modelType} isHovered />
              </Suspense>
            </Canvas>
          </div>
        </div>

        <div className="p-6 sm:p-8 overflow-y-auto flex-1">
          <div className="flex flex-wrap items-center gap-2.5 mb-2">
            <span className="font-mono text-[10px] text-[#DC2626] uppercase tracking-wider bg-[#DC2626]/10 px-2.5 py-0.5 rounded border border-[#DC2626]/30">
              {project.category}
            </span>
            <span className="font-mono text-[10px] text-zinc-400 flex items-center gap-1">
              <Calendar className="w-3 h-3 text-[#DC2626]" />
              <span>{project.year}</span>
            </span>
          </div>

          <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mb-1">
            {project.name}
          </h3>
          <p className="font-mono text-xs text-zinc-300 mb-4">{project.tagline}</p>

          <p className="text-xs sm:text-sm text-[#8B8D98] leading-relaxed mb-6">
            {project.description}
          </p>

          {project.highlights.length > 0 && (
            <div className="mb-6">
              <h4 className="font-mono text-[10px] font-semibold text-zinc-300 uppercase tracking-[0.2em] mb-3">
                Key Architecture
              </h4>
              <div className="space-y-2">
                {project.highlights.map((h) => (
                  <div key={h} className="flex items-start gap-2.5 text-xs text-zinc-300">
                    <Check className="w-3.5 h-3.5 text-[#DC2626] shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="mb-6">
            <h4 className="font-mono text-[10px] font-semibold text-zinc-300 uppercase tracking-[0.2em] mb-2.5">
              Technology Stack
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {project.technologies.map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 rounded bg-[#141419] border border-[#1E1E24] font-mono text-[10px] text-zinc-300"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#1E1E24]">
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-crimson px-5 py-2.5 text-xs font-semibold inline-flex items-center gap-2"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Visit Live Deployment</span>
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-chrome px-5 py-2.5 text-xs font-semibold inline-flex items-center gap-2"
              >
                <Github className="w-3.5 h-3.5" />
                <span>Source / Releases</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
