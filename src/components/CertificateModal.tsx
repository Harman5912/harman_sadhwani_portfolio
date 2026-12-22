import { useEffect } from 'react';
import { Award, ExternalLink, X } from 'lucide-react';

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
  useEffect(() => {
    if (!certificate) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [certificate, onClose]);

  if (!certificate) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0B0B12]/90 backdrop-blur-xl"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={certificate.title}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl rounded-2xl bg-[#100D09] border border-[#F5B942]/30 overflow-hidden shadow-[0_40px_120px_rgba(0,0,0,0.92)] max-h-[92vh] flex flex-col text-left"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-[#070604]/85 backdrop-blur-md border border-[#F5B942]/30 text-[#FEF3C7] hover:text-white transition-colors"
          aria-label="Close credential view"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="relative w-full max-h-[56vh] bg-[#070604] flex items-center justify-center p-4 overflow-hidden border-b border-[#F5B942]/18">
          <img
            src={certificate.image}
            alt={certificate.title}
            className="max-h-full max-w-full object-contain rounded-lg"
          />
        </div>

        <div className="p-6 sm:p-7 overflow-y-auto">
          <div className="flex items-center gap-2 text-[#F5B942] mb-2">
            <Award className="w-4 h-4" />
            <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] font-semibold">
              Verified Credential
            </span>
          </div>
          <h3 className="font-display text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[#FEF9E7] mb-1">
            {certificate.title}
          </h3>
          <p className="font-mono text-xs font-medium text-[#FDE68A] mb-3">
            {certificate.result}
          </p>
          <p className="text-[13.5px] text-[#C9BDA7] leading-relaxed mb-6">
            {certificate.description}
          </p>

          <div className="flex justify-end">
            <a
              href={certificate.image}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold px-5 py-2.5 text-[13px] inline-flex items-center gap-2"
            >
              <span>Open full resolution</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
