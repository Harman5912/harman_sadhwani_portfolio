import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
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
import { blur, motionTransition, scale, spring } from '../lib/animateTokens';
import { PressButton, SectionReveal, SpotlightSurface } from './animate/Primitives';

interface ConnectSectionProps {
  onNavigate: (id: string) => void;
}

export default function ConnectSection({ onNavigate }: ConnectSectionProps) {
  const { contact, brand } = studioData;
  const reduce = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(contact.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (status !== 'idle') return;
    setStatus('sending');
    setTimeout(() => {
      setStatus('sent');
      setTimeout(() => {
        setStatus('idle');
        setFormData({ name: '', email: '', message: '' });
      }, 2800);
    }, 650);
  };

  return (
    <footer
      id="connect"
      className="relative bg-[#050505] text-white border-t border-white/15 overflow-hidden"
    >
      {/* Screen-reader live region for copy / form status (Rule A17) */}
      <span role="status" className="sr-only">
        {copied ? 'Email copied to clipboard' : status === 'sent' ? 'Brief received' : ''}
      </span>

      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[320px] rounded-full blur-[130px] pointer-events-none opacity-22"
        style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.2) 0%, transparent 70%)' }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 pt-24 pb-16">
        <SectionReveal className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-white mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-white" />
            <span>Direct Collaboration</span>
          </div>
          <h2 className="font-display font-medium text-[clamp(2.4rem,5.2vw,4.1rem)] leading-[1.04] tracking-[-0.035em]">
            Let’s forge something{' '}
            <span className="font-editorial italic font-normal text-mono-shimmer">
              unforgettable.
            </span>
          </h2>
          <p className="mt-4 text-[15px] text-neutral-400">
            Open for flagship product engineering, autonomous AI agent pipelines, and kinetic 3D WebGL experiences.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <motion.a
              href={`mailto:${contact.email}`}
              whileTap={reduce ? undefined : { transform: `scale(${scale.press})` }}
              transition={spring.press}
              className="btn-mono px-7 py-3 text-[13.5px] inline-flex items-center gap-2 focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>Email me directly</span>
              <ArrowUpRight className="w-4 h-4" />
            </motion.a>
            <motion.a
              href={brand.dossierUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileTap={reduce ? undefined : { transform: `scale(${scale.press})` }}
              transition={spring.press}
              className="glass-pill-mono rounded-full px-6 py-3 text-[13.5px] font-medium text-white inline-flex items-center gap-2 focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>Download resume</span>
              <ArrowUpRight className="w-4 h-4 text-white" />
            </motion.a>
            <motion.a
              href={brand.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileTap={reduce ? undefined : { transform: `scale(${scale.press})` }}
              transition={spring.press}
              className="glass-pill-mono rounded-full px-6 py-3 text-[13.5px] font-medium text-white inline-flex items-center gap-2 focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>Portfolio PDF</span>
              <ArrowUpRight className="w-4 h-4 text-white" />
            </motion.a>
          </div>
        </SectionReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Channels */}
          <div className="lg:col-span-5 space-y-4">
            <SpotlightSurface className="rounded-2xl border border-white/18 bg-[#0D0D0D] p-6">
              <div className="flex items-center justify-between mb-3">
                <span className="inline-flex items-center gap-2 text-[11.5px] font-mono uppercase tracking-wider text-white">
                  <Mail className="w-3.5 h-3.5" />
                  <span>Direct Email</span>
                </span>
                {/* Animate UI Copy Button with blur + icon scale swap (Rule B6, A17) */}
                <PressButton
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/25 text-[11px] font-medium text-white hover:bg-white/20 transition-colors focus-visible:ring-2 focus-visible:ring-white"
                >
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={copied ? 'check' : 'copy'}
                      initial={{ opacity: 0, scale: reduce ? 1 : scale.icon, filter: blur.icon }}
                      animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                      exit={{ opacity: 0, scale: reduce ? 1 : scale.icon, filter: blur.icon, transition: motionTransition.swap }}
                      transition={motionTransition.swap}
                      className="flex"
                    >
                      {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                    </motion.span>
                  </AnimatePresence>
                  <span className="inline-grid">
                    <span className="col-start-1 row-start-1 invisible">Copied</span>
                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.span
                        key={copied ? 'lbl-copied' : 'lbl-copy'}
                        initial={{ opacity: 0, filter: blur.icon }}
                        animate={{ opacity: 1, filter: 'blur(0px)' }}
                        exit={{ opacity: 0, filter: blur.icon, transition: motionTransition.swap }}
                        transition={motionTransition.swap}
                        className="col-start-1 row-start-1"
                      >
                        {copied ? 'Copied' : 'Copy'}
                      </motion.span>
                    </AnimatePresence>
                  </span>
                </PressButton>
              </div>
              <a
                href={`mailto:${contact.email}`}
                className="font-display text-[17px] font-medium text-white hover:text-white transition-colors break-all"
              >
                {contact.email}
              </a>
            </SpotlightSurface>

            <motion.a
              href={contact.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              whileTap={reduce ? undefined : { transform: `scale(${scale.choice})` }}
              transition={spring.press}
              className="spotlight-card group flex items-center justify-between rounded-2xl border border-white/18 bg-[#0D0D0D] p-6 hover:border-white/45 transition-colors focus-visible:ring-2 focus-visible:ring-white"
            >
              <div>
                <div className="inline-flex items-center gap-2 text-[11.5px] font-mono uppercase tracking-wider text-white mb-1.5">
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </div>
                <div className="font-display text-[17px] font-medium text-white">
                  {contact.whatsappNumber}
                </div>
              </div>
              <span className="circle-arrow-btn">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </motion.a>

            <div className="grid grid-cols-3 gap-3">
              {[
                { label: 'GitHub', href: contact.github, icon: Github },
                { label: 'LinkedIn', href: contact.linkedin, icon: Linkedin },
                { label: 'Instagram', href: contact.instagram, icon: Instagram },
              ].map(({ label, href, icon: Icon }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileTap={reduce ? undefined : { transform: `scale(${scale.choice})` }}
                  transition={spring.press}
                  className="rounded-2xl border border-white/18 bg-[#0D0D0D] py-4 px-3 flex flex-col items-center gap-2 text-[12px] font-medium text-neutral-300 hover:text-white hover:border-white/45 transition-colors focus-visible:ring-2 focus-visible:ring-white"
                >
                  <Icon className="w-4 h-4" />
                  <span>{label}</span>
                </motion.a>
              ))}
            </div>
          </div>

          {/* Brief Form with Animate UI Status Button */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 rounded-2xl border border-white/18 bg-[#0D0D0D] p-6 sm:p-8 space-y-5"
          >
            <div>
              <h3 className="font-display text-[20px] font-medium text-white">
                Initiate a brief
              </h3>
              <p className="text-[13.5px] text-neutral-500 mt-1">
                Tell me what you’re building — I’ll respond directly.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[12px] text-neutral-300 mb-1.5" htmlFor="brief-name">
                  Name
                </label>
                <input
                  id="brief-name"
                  required
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
                  placeholder="Your name"
                  className="w-full px-4 py-3 rounded-xl bg-[#050505] border border-white/18 focus:border-white text-[14px] text-white placeholder:text-neutral-600 focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-[12px] text-neutral-300 mb-1.5" htmlFor="brief-email">
                  Email
                </label>
                <input
                  id="brief-email"
                  required
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
                  placeholder="you@domain.com"
                  className="w-full px-4 py-3 rounded-xl bg-[#050505] border border-white/18 focus:border-white text-[14px] text-white placeholder:text-neutral-600 focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-[12px] text-neutral-300 mb-1.5" htmlFor="brief-message">
                Project details
              </label>
              <textarea
                id="brief-message"
                required
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData((p) => ({ ...p, message: e.target.value }))}
                placeholder="Share your vision, timeline, or technical goals..."
                className="w-full px-4 py-3 rounded-xl bg-[#050505] border border-white/18 focus:border-white text-[14px] text-white placeholder:text-neutral-600 focus:outline-none transition-colors resize-none"
              />
            </div>

            <PressButton
              type="submit"
              disabled={status === 'sending'}
              className="btn-mono w-full sm:w-auto px-7 py-3 text-[13.5px] inline-flex items-center justify-center gap-2 focus-visible:ring-2 focus-visible:ring-white disabled:opacity-80"
            >
              <span className="inline-grid items-center justify-items-center">
                <span className="col-start-1 row-start-1 invisible">Brief received</span>
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={status}
                    initial={{ opacity: 0, filter: blur.icon }}
                    animate={{ opacity: 1, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, filter: blur.icon, transition: motionTransition.swap }}
                    transition={motionTransition.swap}
                    className="col-start-1 row-start-1"
                  >
                    {status === 'sent' ? 'Brief received' : status === 'sending' ? 'Sending…' : 'Send brief'}
                  </motion.span>
                </AnimatePresence>
              </span>
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={status === 'sent' ? 'ok' : 'send'}
                  initial={{ opacity: 0, scale: reduce ? 1 : scale.icon, filter: blur.icon }}
                  animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, scale: reduce ? 1 : scale.icon, filter: blur.icon, transition: motionTransition.swap }}
                  transition={motionTransition.swap}
                  className="flex"
                >
                  {status === 'sent' ? <Check className="w-4 h-4" /> : <Send className="w-3.5 h-3.5" />}
                </motion.span>
              </AnimatePresence>
            </PressButton>
          </form>
        </div>

        <div className="mt-16 pt-8 border-t border-white/12 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] text-neutral-500">
          <div className="flex items-center gap-3">
            <span className="font-display font-semibold tracking-[0.22em] uppercase text-white text-[11px]">
              Harman Sadhwani
            </span>
            <span>·</span>
            <span>© 2026</span>
          </div>
          <div className="flex items-center gap-6">
            {[
              { id: 'hero', label: 'Overview' },
              { id: 'works', label: 'Works' },
              { id: 'stack', label: 'Stack' },
              { id: 'honors', label: 'Honors' },
            ].map((link) => (
              <button
                key={link.id}
                onClick={() => onNavigate(link.id)}
                className="hover:text-white transition-colors focus-visible:ring-2 focus-visible:ring-white rounded"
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
