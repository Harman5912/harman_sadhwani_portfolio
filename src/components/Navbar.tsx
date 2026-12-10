import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Menu, X } from 'lucide-react';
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

  const handleClick = (id: string) => {
    onNavigate(id);
    setMobileOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#070709]/92 backdrop-blur-md border-b border-[#1E1E24]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between">
        {/* Left Brand Mark */}
        <button
          onClick={() => handleClick('hero')}
          className="flex items-center gap-3 group focus:outline-none"
        >
          <span className="w-7 h-7 rounded bg-gradient-to-br from-white via-zinc-300 to-zinc-600 p-[1px] flex items-center justify-center">
            <span className="w-full h-full rounded-[3px] bg-[#070709] flex items-center justify-center">
              <span className="w-2.5 h-2.5 bg-[#DC2626] rotate-45 group-hover:rotate-90 transition-transform duration-300" />
            </span>
          </span>
          <span className="font-display text-sm font-bold tracking-tight text-white">
            {studioData.brand.name}
          </span>
        </button>

        {/* Center Architectural Nav */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-7">
          {sections.map((item) => {
            const isActive = activeId === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleClick(item.id)}
                className={`relative py-5 text-xs font-medium tracking-wide transition-colors ${
                  isActive ? 'text-white' : 'text-zinc-400 hover:text-zinc-100'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#DC2626]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          <a
            href={studioData.brand.dossierUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 btn-outline-chrome text-xs font-medium"
          >
            <span>Dossier</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#DC2626]" />
          </a>

          <button
            onClick={() => handleClick('connect')}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 btn-crimson text-xs font-semibold tracking-wide"
          >
            <span>Initiate Brief</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={() => setMobileOpen((p) => !p)}
            className="lg:hidden p-2 rounded border border-[#1E1E24] text-zinc-300 hover:text-white"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#1E1E24] bg-[#070709] px-4 py-4 space-y-1">
          {sections.map((item) => {
            const isActive = activeId === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleClick(item.id)}
                className={`w-full text-left px-3 py-2.5 rounded text-xs font-medium transition-colors ${
                  isActive
                    ? 'bg-[#DC2626]/15 text-white border-l-2 border-[#DC2626]'
                    : 'text-zinc-400 hover:text-white hover:bg-white/[0.03]'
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
              className="flex-1 text-center py-2.5 btn-outline-chrome text-xs font-medium"
            >
              Dossier ↗
            </a>
            <button
              onClick={() => handleClick('connect')}
              className="flex-1 py-2.5 btn-crimson text-xs font-semibold"
            >
              Initiate Brief →
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
