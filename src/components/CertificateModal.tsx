import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Award, ExternalLink, X } from 'lucide-react';
import { blur, motionTransition, scale, spring } from '../lib/animateTokens';
import { PressButton } from './animate/Primitives';

interface CertificateModalProps {
  certificate: {
    title: string;
    image: string;
    result: string;
    description: string;
  } | null;
  onClose: () => void;
}

export default function CertificateModal({ certificate, onClose }: CertificateModalProps) {
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!certificate) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [certificate, onClose]);

  return (
    <AnimatePresence>
      {certificate && (
        <motion.div
          key="cert-overlay"
          initial={{ backgroundColor: 'rgba(5,5,5,0)', backdropFilter: 'blur(0px)' }}
          animate={{ backgroundColor: 'rgba(5,5,5,0.84)', backdropFilter: 'blur(14px)' }}
          exit={{ backgroundColor: 'rgba(5,5,5,0)', backdropFilter: 'blur(0px)' }}
          transition={motionTransition.overlay}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          onClick={onClose}
        >
          <motion.div
            key={certificate.title}
            role="dialog"
            aria-modal="true"
            aria-label={certificate.title}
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
            className="relative w-full max-w-2xl rounded-2xl bg-[#0D0D0D] border border-white/30 overflow-hidden shadow-[0_40px_120px_rgba(0,0,0,0.92)] max-h-[92vh] flex flex-col text-left"
          >
            <PressButton
              onClick={onClose}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-[#050505]/85 backdrop-blur-md border border-white/30 text-neutral-200 hover:text-white transition-colors focus-visible:ring-2 focus-visible:ring-white"
              aria-label="Close credential view"
            >
              <X className="w-4 h-4" />
            </PressButton>

            <div className="relative w-full max-h-[56vh] bg-[#050505] flex items-center justify-center p-4 overflow-hidden border-b border-white/18">
              <img
                src={certificate.image}
                alt={certificate.title}
                className="max-h-full max-w-full object-contain rounded-lg"
              />
            </div>

            <div className="p-6 sm:p-7 overflow-y-auto">
              <div className="flex items-center gap-2 text-white mb-2">
                <Award className="w-4 h-4" />
                <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] font-semibold">
                  Verified Credential
                </span>
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-medium tracking-[-0.02em] text-white mb-1">
                {certificate.title}
              </h3>
              <p className="font-mono text-xs font-medium text-white mb-3">
                {certificate.result}
              </p>
              <p className="text-[13.5px] text-neutral-300 leading-relaxed mb-6">
                {certificate.description}
              </p>

              <div className="flex justify-end">
                <motion.a
                  href={certificate.image}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileTap={reduce ? undefined : { transform: `scale(${scale.press})` }}
                  transition={spring.press}
                  className="btn-mono px-5 py-2.5 text-[13px] inline-flex items-center gap-2"
                >
                  <span>Open full resolution</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </motion.a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
