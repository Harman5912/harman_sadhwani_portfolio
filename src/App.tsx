import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import GoldenPointerFX from './components/GoldenPointerFX';
import Navbar, { NavSection } from './components/Navbar';
import HeroSection from './components/HeroSection';
import SpiralWorksSection from './components/SpiralWorksSection';
import GyroscopeStackSection from './components/GyroscopeStackSection';
import FanDeckHonorsSection from './components/FanDeckHonorsSection';
import ConnectSection from './components/ConnectSection';
import ProjectModal from './components/ProjectModal';
import CertificateModal from './components/CertificateModal';
import { ProjectItem } from './data/studioData';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [activeId, setActiveId] = useState('hero');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedCertificate, setSelectedCertificate] = useState<{
    title: string;
    image: string;
    result: string;
    description: string;
  } | null>(null);

  const lenisRef = useRef<Lenis | null>(null);

  const sections: NavSection[] = useMemo(
    () => [
      { id: 'hero', label: 'Overview' },
      { id: 'works', label: 'Works' },
      { id: 'stack', label: 'Stack' },
      { id: 'honors', label: 'Honors' },
    ],
    []
  );

  // Smooth inertia scroll synced with GSAP
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  // Scroll-spy active nav indicator
  useEffect(() => {
    const onScroll = () => {
      const probeY = 180;
      const nodes = Array.from(document.querySelectorAll<HTMLElement>('section[id], footer[id]'));
      for (let i = nodes.length - 1; i >= 0; i--) {
        if (nodes[i].getBoundingClientRect().top <= probeY) {
          setActiveId(nodes[i].id);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -64 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="relative min-h-screen bg-[#070604] text-[#FEF9E7] font-sans selection:bg-[#F5B942] selection:text-[#070604]">
      <GoldenPointerFX />
      <Navbar sections={sections} activeId={activeId} onNavigate={scrollToSection} />

      <main className="relative z-10">
        <HeroSection
          onExploreWorks={() => scrollToSection('works')}
          onConnect={() => scrollToSection('connect')}
        />
        <SpiralWorksSection onSelectProject={(p) => setSelectedProject(p)} />
        <GyroscopeStackSection />
        <FanDeckHonorsSection onSelectCertificate={(c) => setSelectedCertificate(c)} />
      </main>

      <ConnectSection onNavigate={scrollToSection} />

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <CertificateModal
        certificate={selectedCertificate}
        onClose={() => setSelectedCertificate(null)}
      />
    </div>
  );
}
