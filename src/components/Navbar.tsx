import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { studioData } from '../data/studioData';

export interface NavSection {
  id: string;
  label: string;
}

interface NavbarProps {
  sections: NavSection[];
  activeId: string;
  onNavigate: (id: string) => void;
}

export default function Navbar({ sections, activeId, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleClick = (id: string) => {
    onNavigate(id);
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#070604]/85 backdrop-blur-xl border-b border-[#F5B942]/15'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-[68px] flex items-center justify-between">
        {/* Left HS Monogram */}
        <button
          onClick={() => handleClick('hero')}
          className="flex items-center gap-3 group focus:outline-none"
          aria-label="Harman Sadhwani Home"
        >
          <span className="w-8 h-8 rounded-full border border-[#F5B942]/40 bg-[#110E0A] flex items-center justify-center group-hover:border-[#FDE68A] transition-colors">
            <span className="font-display text-[11px] font-bold tracking-wider text-gold-static">
              HS
            </span>
          </span>
          <span className="font-display text-[12px] font-semibold tracking-[0.22em] uppercase text-[#FEF9E7]">
            Harman Sadhwani
          </span>
        </button>

        {/* Center Single-Line Nav */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-1">
          {sections.map((item) => {
            const isActive = activeId === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleClick(item.id)}
                className={`px-4 py-1.5 rounded-full text-[13px] font-medium transition-colors duration-200 ${
                  isActive
                    ? 'bg-[#F5B942]/15 text-[#FDE68A] border border-[#F5B942]/30'
                    : 'text-[#B8AA92] hover:text-[#FEF9E7] border border-transparent'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Pill Actions */}
        <div className="flex items-center gap-2">
          <a
            href={studioData.brand.dossierUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[12px] font-medium text-[#FEF3C7] glass-pill-gold"
          >
            <span>Resume</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#F5B942]" />
          </a>

          <a
            href={studioData.brand.portfolioUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[12px] font-medium text-[#FEF3C7] glass-pill-gold"
          >
            <span>Portfolio</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#F5B942]" />
          </a>

          <button
            onClick={() => handleClick('connect')}
            className="hidden sm:inline-flex items-center px-4 py-2 btn-gold text-[12px]"
          >
            Connect
          </button>

          <button
            onClick={() => setMobileOpen((p) => !p)}
            className="lg:hidden p-2 rounded-full border border-[#F5B942]/25 text-[#FEF3C7]"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#F5B942]/15 bg-[#070604]/96 backdrop-blur-2xl px-4 py-4 space-y-1">
          {sections.map((item) => {
            const isActive = activeId === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleClick(item.id)}
                className={`w-full text-left px-4 py-2.5 rounded-full text-sm font-medium ${
                  isActive
                    ? 'bg-[#F5B942]/15 text-[#FDE68A]'
                    : 'text-[#B8AA92] hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <div className="pt-3 flex gap-2">
            <a
              href={studioData.brand.dossierUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 text-center py-2.5 rounded-full text-xs font-medium glass-pill-gold text-[#FEF3C7]"
            >
              Resume ↗
            </a>
            <a
              href={studioData.brand.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 text-center py-2.5 rounded-full text-xs font-medium glass-pill-gold text-[#FEF3C7]"
            >
              Portfolio ↗
            </a>
            <button
              onClick={() => handleClick('connect')}
              className="flex-1 py-2.5 btn-gold text-xs"
            >
              Connect
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
