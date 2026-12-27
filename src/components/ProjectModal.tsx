import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Calendar, Check, ExternalLink, Github, X } from 'lucide-react';
import { ProjectItem } from '../data/studioData';
import { blur, motionTransition, scale, spring } from '../lib/animateTokens';
import { PressButton } from './animate/Primitives';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

// Animate UI Dialog Physics (Rule B7):
// Overlay brings background & backdrop-filter in from nothing;
// Dialog tips forward from perspective(500px) rotateX(-20deg) scale(0.8) out of blur(4px)
export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-overlay"
          initial={{ backgroundColor: 'rgba(5,5,5,0)', backdropFilter: 'blur(0px)' }}
          animate={{ backgroundColor: 'rgba(5,5,5,0.82)', backdropFilter: 'blur(14px)' }}
          exit={{ backgroundColor: 'rgba(5,5,5,0)', backdropFilter: 'blur(0px)' }}
          transition={motionTransition.overlay}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          onClick={onClose}
        >
          <motion.div
            key={project.id}
            role="dialog"
            aria-modal="true"
            aria-label={project.name}
            onClick={(e) => e.stopPropagation()}
            initial={{
              opacity: 0,
              filter: blur.surface,
              transform: reduce
                ? 'none'
                : `perspective(500px) rotateX(-20deg) scale(${scale.dialog})`,
            }}
            animate={{
              opacity: 1,
              filter: 'blur(0px)',
              transform: 'perspective(500px) rotateX(0deg) scale(1)',
              transition: {
                opacity: motionTransition.dialogFade,
                filter: motionTransition.dialogFade,
                transform: spring.dialog,
              },
            }}
            exit={{
              opacity: 0,
              filter: blur.surface,
              transform: reduce
                ? 'none'
                : `perspective(500px) rotateX(-12deg) scale(${scale.dialog})`,
              transition: motionTransition.dismiss,
            }}
            className="relative w-full max-w-3xl rounded-2xl bg-[#0D0D0D] border border-white/30 overflow-hidden shadow-[0_40px_120px_rgba(0,0,0,0.92)] max-h-[90vh] flex flex-col text-left"
          >
            <PressButton
              onClick={onClose}
              className="absolute top-4 right-4 z-20 p-2 rounded-full bg-[#050505]/85 backdrop-blur-md border border-white/30 text-neutral-200 hover:text-white transition-colors focus-visible:ring-2 focus-visible:ring-white"
              aria-label="Close project details"
            >
              <X className="w-4 h-4" />
            </PressButton>

            <div className="relative aspect-video w-full bg-[#050505] shrink-0 overflow-hidden border-b border-white/18">
              {project.video ? (
                <video
                  src={project.video}
                  poster={project.image}
                  autoPlay
                  muted
                  playsInline
                  loop
                  className="w-full h-full object-cover"
                />
              ) : (
                <img src={project.image} alt={project.name} className="w-full h-full object-cover" />
              )}
            </div>

            <div className="p-6 sm:p-8 overflow-y-auto flex-1">
              <div className="flex flex-wrap items-center gap-2.5 mb-3">
                <span className="font-mono text-[10.5px] text-white uppercase tracking-wider bg-white/12 px-3 py-1 rounded-full border border-white/35">
                  {project.category}
                </span>
                <span className="font-mono text-[11px] text-neutral-400 flex items-center gap-1.5">
                  <Calendar className="w-3 h-3 text-white" />
                  <span>{project.year}</span>
                </span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-white mb-1">
                {project.name}
              </h3>
              <p className="font-mono text-xs text-neutral-300 mb-4">{project.tagline}</p>

              <p className="text-[14px] text-neutral-300 leading-relaxed mb-6">
                {project.description}
              </p>

              {project.highlights.length > 0 && (
                <div className="mb-6">
                  <h4 className="font-mono text-[10.5px] font-semibold text-white uppercase tracking-[0.18em] mb-3">
                    Key Architecture
                  </h4>
                  <div className="space-y-2.5">
                    {project.highlights.map((h) => (
                      <div key={h} className="flex items-start gap-2.5 text-[13px] text-neutral-200">
                        <Check className="w-3.5 h-3.5 text-white shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="mb-6">
                <h4 className="font-mono text-[10.5px] font-semibold text-white uppercase tracking-[0.18em] mb-2.5">
                  Technology Stack
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 rounded-full bg-white/8 border border-white/20 font-mono text-[10.5px] text-neutral-200"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-5 border-t border-white/15">
                {project.demo && (
                  <motion.a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileTap={reduce ? undefined : { transform: `scale(${scale.press})` }}
                    transition={spring.press}
                    className="btn-mono px-5 py-2.5 text-[13px] inline-flex items-center gap-2"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Visit live deployment</span>
                  </motion.a>
                )}
                {project.github && (
                  <motion.a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileTap={reduce ? undefined : { transform: `scale(${scale.press})` }}
                    transition={spring.press}
                    className="glass-pill-mono rounded-full px-5 py-2.5 text-[13px] font-medium text-white inline-flex items-center gap-2"
                  >
                    <Github className="w-3.5 h-3.5 text-white" />
                    <span>Source / releases</span>
                  </motion.a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
