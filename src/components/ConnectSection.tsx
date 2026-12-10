import React, { useState } from 'react';
import {
  ArrowRight,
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
import RevealHeading from './RevealHeading';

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
    <>
      {/* Lumos-Inspired Closing Architectural Grid CTA Band */}
      <section className="relative bg-[#0A0A0D]/80 grid-pattern-wide py-24 px-4 sm:px-8 overflow-hidden">
        <div
          className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#DC2626]/70 to-transparent"
          aria-hidden="true"
        />
        <div className="max-w-3xl mx-auto text-center">
          <div className="eyebrow justify-center mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626]" />
            <span>Direct Collaboration</span>
          </div>
          <RevealHeading
            primary="Ready to engineer"
            secondary="something decisive?"
            className="font-display font-bold text-[clamp(2rem,4.6vw,3.4rem)] leading-[1.05] tracking-[-0.035em]"
          />
          <p className="mt-4 text-sm text-[#8B8D98] max-w-xl mx-auto">
            Available for flagship full-stack products, autonomous AI agent pipelines, and spatial WebGL engineering.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`mailto:${contact.email}`}
              className="btn-crimson px-6 py-3 text-xs sm:text-sm font-semibold inline-flex items-center gap-2"
            >
              <span>Send Direct Email</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href={brand.dossierUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-chrome px-6 py-3 text-xs sm:text-sm font-semibold inline-flex items-center gap-2"
            >
              <span>Download Engineering Dossier</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Connect Form & Channels */}
      <section id="connect" className="relative bg-[#070709]/78 border-t border-[#1E1E24] py-24 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start text-left">
          {/* Left 5 Cols: Channels */}
          <div className="lg:col-span-5 space-y-4">
            <div className="eyebrow mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626]" />
              <span>Connect</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Direct channels.
            </h2>

            <div className="arch-card p-5">
              <div className="flex items-center justify-between mb-2">
                <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-[#DC2626]">
                  <Mail className="w-3.5 h-3.5" />
                  <span>Email</span>
                </span>
                <button
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#141419] border border-[#27272E] font-mono text-[10px] text-zinc-300 hover:border-zinc-500 transition-colors"
                >
                  {copied ? <Check className="w-3 h-3 text-[#DC2626]" /> : <Copy className="w-3 h-3" />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              <a
                href={`mailto:${contact.email}`}
                className="font-display text-base font-bold text-white hover:text-[#EF4444] transition-colors break-all"
              >
                {contact.email}
              </a>
            </div>

            <a
              href={contact.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="arch-card p-4 flex items-center justify-between group"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded border border-[#27272E] bg-[#070709] flex items-center justify-center group-hover:bg-[#DC2626] group-hover:border-[#DC2626] transition-colors">
                  <MessageCircle className="w-4 h-4 text-zinc-200 group-hover:text-white" />
                </div>
                <div>
                  <span className="font-display text-xs font-bold text-white block">WhatsApp</span>
                  <span className="font-mono text-xs text-zinc-400">{contact.whatsappNumber}</span>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-white transition-colors" />
            </a>

            <div className="grid grid-cols-3 gap-3">
              {[
                { label: 'LinkedIn', href: contact.linkedin, Icon: Linkedin },
                { label: 'GitHub', href: contact.github, Icon: Github },
                { label: 'Instagram', href: contact.instagram, Icon: Instagram },
              ].map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="arch-card p-3.5 flex flex-col justify-between group"
                >
                  <div className="flex items-center justify-between mb-2">
                    <Icon className="w-4 h-4 text-zinc-300 group-hover:text-[#DC2626] transition-colors" />
                    <ArrowUpRight className="w-3 h-3 text-zinc-600 group-hover:text-white" />
                  </div>
                  <span className="font-mono text-[11px] text-zinc-200">{label}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Right 7 Cols: Brief Form */}
          <div className="lg:col-span-7 arch-card p-6 sm:p-8">
            <h3 className="font-display text-xl font-bold text-white mb-1">
              Transmit Project Brief
            </h3>
            <p className="text-xs text-[#8B8D98] mb-6">
              Direct studio dispatch — responses within 24 hours.
            </p>

            {formSent ? (
              <div className="p-8 rounded bg-[#141419] border border-[#DC2626]/40 text-center">
                <Check className="w-6 h-6 text-[#DC2626] mx-auto mb-2" />
                <h4 className="font-display text-base font-bold text-white mb-1">
                  Brief Transmitted
                </h4>
                <p className="text-xs text-zinc-400">
                  Thank you{formData.name ? `, ${formData.name}` : ''}. Your inquiry has been recorded.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Name or Organization"
                    className="w-full px-3.5 py-2.5 rounded bg-[#070709] border border-[#1E1E24] text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#DC2626] transition-colors"
                  />
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="Email Address"
                    className="w-full px-3.5 py-2.5 rounded bg-[#070709] border border-[#1E1E24] text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#DC2626] transition-colors"
                  />
                </div>
                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Outline your project scope, architecture requirements, or timeline..."
                  className="w-full px-3.5 py-2.5 rounded bg-[#070709] border border-[#1E1E24] text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#DC2626] transition-colors resize-none"
                />
                <button
                  type="submit"
                  className="btn-crimson px-6 py-2.5 text-xs font-semibold inline-flex items-center gap-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Brief</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 4-Column Architectural Footer */}
      <footer className="bg-[#0D0D11] border-t border-[#1E1E24] py-16 px-4 sm:px-8 text-left">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#1E1E24]">
            <div className="md:col-span-5">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-7 h-7 rounded bg-gradient-to-br from-white via-zinc-300 to-zinc-600 p-[1px] flex items-center justify-center">
                  <span className="w-full h-full rounded-[3px] bg-[#070709] flex items-center justify-center">
                    <span className="w-2.5 h-2.5 bg-[#DC2626] rotate-45" />
                  </span>
                </span>
                <span className="font-display text-sm font-bold text-white">{brand.name}</span>
              </div>
              <p className="text-xs text-[#8B8D98] leading-relaxed max-w-sm">
                {brand.bio}
              </p>
            </div>

            <div className="md:col-span-2">
              <h4 className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400 mb-4">
                Navigation
              </h4>
              <ul className="space-y-2.5 text-xs text-zinc-300">
                <li>
                  <button onClick={() => onNavigate('practice')} className="hover:text-white">
                    Practice
                  </button>
                </li>
                <li>
                  <button onClick={() => onNavigate('works')} className="hover:text-white">
                    Selected Works
                  </button>
                </li>
                <li>
                  <button onClick={() => onNavigate('capabilities')} className="hover:text-white">
                    Technology Stack
                  </button>
                </li>
                <li>
                  <button onClick={() => onNavigate('honors')} className="hover:text-white">
                    Honors
                  </button>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <h4 className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400 mb-4">
                Flagship Systems
              </h4>
              <ul className="space-y-2.5 text-xs text-zinc-300">
                <li>
                  <button onClick={() => onNavigate('works')} className="hover:text-white">
                    Keys.AI Ecosystem
                  </button>
                </li>
                <li>
                  <button onClick={() => onNavigate('works')} className="hover:text-white">
                    Crown Code Terminal Agent
                  </button>
                </li>
                <li>
                  <button onClick={() => onNavigate('works')} className="hover:text-white">
                    ReviewBOT Diagnostics
                  </button>
                </li>
              </ul>
            </div>

            <div className="md:col-span-2">
              <h4 className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400 mb-4">
                Resources
              </h4>
              <ul className="space-y-2.5 text-xs text-zinc-300">
                <li>
                  <a href={brand.dossierUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                    Engineering Dossier ↗
                  </a>
                </li>
                <li>
                  <a href={contact.github} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                    GitHub ↗
                  </a>
                </li>
                <li>
                  <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                    LinkedIn ↗
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono text-zinc-500">
            <span>{brand.name} · Creative Systems &amp; AI Architecture</span>
            <span className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626]" />
                Agentic AI
              </span>
              <span>·</span>
              <span>Real-Time 3D</span>
              <span>·</span>
              <span>Full-Stack Engineering</span>
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
