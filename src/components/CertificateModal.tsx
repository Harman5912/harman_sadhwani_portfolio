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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/92 backdrop-blur-xl"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl rounded bg-[#0B0B0F] border border-[#27272E] overflow-hidden shadow-2xl max-h-[92vh] flex flex-col text-left"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded bg-[#070709]/85 border border-[#27272E] text-zinc-300 hover:text-white transition-colors"
          aria-label="Close credential view"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="relative w-full max-h-[56vh] bg-black flex items-center justify-center p-4 overflow-hidden border-b border-[#1E1E24]">
          <img
            src={certificate.image}
            alt={certificate.title}
            className="max-h-full max-w-full object-contain rounded"
          />
        </div>

        <div className="p-6 overflow-y-auto">
          <div className="flex items-center gap-2 text-[#DC2626] mb-1.5">
            <Award className="w-4 h-4" />
            <span className="font-mono text-[10px] uppercase tracking-widest font-semibold">
              Verified Credential
            </span>
          </div>
          <h3 className="font-display text-xl sm:text-2xl font-bold text-white mb-1">
            {certificate.title}
          </h3>
          <p className="font-mono text-xs font-semibold text-zinc-200 mb-3">
            {certificate.result}
          </p>
          <p className="text-xs sm:text-sm text-[#8B8D98] leading-relaxed mb-6">
            {certificate.description}
          </p>

          <div className="flex justify-end">
            <a
              href={certificate.image}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-chrome px-5 py-2.5 text-xs font-semibold inline-flex items-center gap-2"
            >
              <span>Open Full Resolution</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
