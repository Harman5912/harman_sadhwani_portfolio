import React, { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
  Send,
} from 'lucide-react';
import { studioData } from '../data/studioData';
import { handleSpotlightLeave, handleSpotlightMove } from '../hooks/useSpotlight';

interface ConnectSectionProps {
  onNavigate: (id: string) => void;
}

export default function ConnectSection({ onNavigate }: ConnectSectionProps) {
  const { contact, brand } = studioData;
  const [copied, setCopied] = useState(false);
  const [formSent, setFormSent] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(contact.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSent(true);
    setTimeout(() => {
      setFormSent(false);
      setFormData({ name: '', email: '', message: '' });
    }, 3600);
  };

  return (
    <footer
      id="connect"
      className="relative bg-[#070604] text-[#FEF9E7] border-t border-[#F5B942]/15 overflow-hidden"
    >
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[320px] rounded-full blur-[130px] pointer-events-none opacity-22"
        style={{ background: 'radial-gradient(circle, #F5B942 0%, transparent 70%)' }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 pt-24 pb-16">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#F5B942] mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F5B942]" />
            <span>Direct Collaboration</span>
          </div>
          <h2 className="font-display font-medium text-[clamp(2.4rem,5.2vw,4.1rem)] leading-[1.04] tracking-[-0.035em]">
            Let’s forge something{' '}
            <span className="font-editorial italic font-normal text-gold-shimmer">
              unforgettable.
            </span>
          </h2>
          <p className="mt-4 text-[15px] text-[#B8AA92]">
            Open for flagship product engineering, autonomous AI agent pipelines, and kinetic 3D WebGL experiences.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href={`mailto:${contact.email}`}
              className="btn-gold px-7 py-3 text-[13.5px] inline-flex items-center gap-2"
            >
              <span>Email me directly</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href={brand.dossierUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-pill-gold rounded-full px-6 py-3 text-[13.5px] font-medium text-[#FEF9E7] inline-flex items-center gap-2"
            >
              <span>Download resume</span>
              <ArrowUpRight className="w-4 h-4 text-[#F5B942]" />
            </a>
            <a
              href={brand.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-pill-gold rounded-full px-6 py-3 text-[13.5px] font-medium text-[#FEF9E7] inline-flex items-center gap-2"
            >
              <span>Portfolio PDF</span>
              <ArrowUpRight className="w-4 h-4 text-[#F5B942]" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Channels */}
          <div className="lg:col-span-5 space-y-4">
            <div
              onMouseMove={handleSpotlightMove}
              onMouseLeave={handleSpotlightLeave}
              className="spotlight-card rounded-2xl border border-[#F5B942]/18 bg-[#100D09] p-6"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="inline-flex items-center gap-2 text-[11.5px] font-mono uppercase tracking-wider text-[#F5B942]">
                  <Mail className="w-3.5 h-3.5" />
                  <span>Direct Email</span>
                </span>
                <button
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F5B942]/10 border border-[#F5B942]/25 text-[11px] font-medium text-[#FDE68A] hover:bg-[#F5B942]/20 transition-colors"
                >
                  {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              <a
                href={`mailto:${contact.email}`}
                className="font-display text-[17px] font-medium text-[#FEF9E7] hover:text-[#FDE68A] transition-colors break-all"
              >
                {contact.email}
              </a>
            </div>

            <a
              href={contact.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="spotlight-card group flex items-center justify-between rounded-2xl border border-[#F5B942]/18 bg-[#100D09] p-6 hover:border-[#FDE68A]/45 transition-colors"
            >
              <div>
                <div className="inline-flex items-center gap-2 text-[11.5px] font-mono uppercase tracking-wider text-[#F5B942] mb-1.5">
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </div>
                <div className="font-display text-[17px] font-medium text-[#FEF9E7]">
                  {contact.whatsappNumber}
                </div>
              </div>
              <span className="circle-arrow-btn">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </a>

            <div className="grid grid-cols-3 gap-3">
              {[
                { label: 'GitHub', href: contact.github, icon: Github },
                { label: 'LinkedIn', href: contact.linkedin, icon: Linkedin },
                { label: 'Instagram', href: contact.instagram, icon: Instagram },
              ].map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-2xl border border-[#F5B942]/18 bg-[#100D09] py-4 px-3 flex flex-col items-center gap-2 text-[12px] font-medium text-[#C9BDA7] hover:text-[#FDE68A] hover:border-[#FDE68A]/45 transition-colors"
                >
                  <Icon className="w-4 h-4" />
                  <span>{label}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Brief Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 rounded-2xl border border-[#F5B942]/18 bg-[#100D09] p-6 sm:p-8 space-y-5"
          >
            <div>
              <h3 className="font-display text-[20px] font-medium text-[#FEF9E7]">
                Initiate a brief
              </h3>
              <p className="text-[13.5px] text-[#9C8E75] mt-1">
                Tell me what you’re building — I’ll respond directly.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[12px] text-[#C9BDA7] mb-1.5" htmlFor="brief-name">
                  Name
                </label>
                <input
                  id="brief-name"
                  required
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
                  placeholder="Your name"
                  className="w-full px-4 py-3 rounded-xl bg-[#070604] border border-[#F5B942]/18 focus:border-[#F5B942] text-[14px] text-[#FEF9E7] placeholder:text-[#6E6352] focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-[12px] text-[#C9BDA7] mb-1.5" htmlFor="brief-email">
                  Email
                </label>
                <input
                  id="brief-email"
                  required
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
                  placeholder="you@domain.com"
                  className="w-full px-4 py-3 rounded-xl bg-[#070604] border border-[#F5B942]/18 focus:border-[#F5B942] text-[14px] text-[#FEF9E7] placeholder:text-[#6E6352] focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-[12px] text-[#C9BDA7] mb-1.5" htmlFor="brief-message">
                Project details
              </label>
              <textarea
                id="brief-message"
                required
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData((p) => ({ ...p, message: e.target.value }))}
                placeholder="Share your vision, timeline, or technical goals..."
                className="w-full px-4 py-3 rounded-xl bg-[#070604] border border-[#F5B942]/18 focus:border-[#F5B942] text-[14px] text-[#FEF9E7] placeholder:text-[#6E6352] focus:outline-none transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              className="btn-gold w-full sm:w-auto px-7 py-3 text-[13.5px] inline-flex items-center justify-center gap-2"
            >
              {formSent ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Brief received</span>
                </>
              ) : (
                <>
                  <span>Send brief</span>
                  <Send className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </form>
        </div>

        <div className="mt-16 pt-8 border-t border-[#F5B942]/12 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] text-[#9C8E75]">
          <div className="flex items-center gap-3">
            <span className="font-display font-semibold tracking-[0.22em] uppercase text-[#FDE68A] text-[11px]">
              Harman Sadhwani
            </span>
            <span>·</span>
            <span>© 2026</span>
          </div>
          <div className="flex items-center gap-6">
            {[
              { id: 'hero', label: 'Overview' },
              { id: 'works', label: 'Spiral Works' },
              { id: 'stack', label: 'Gyroscope' },
              { id: 'honors', label: 'Honors' },
            ].map((link) => (
              <button
                key={link.id}
                onClick={() => onNavigate(link.id)}
                className="hover:text-[#FDE68A] transition-colors"
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
