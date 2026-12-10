import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import CosmicChromeEnvironment from './components/canvas/CosmicChromeEnvironment';
import Navbar, { NavSection } from './components/Navbar';
import HeroSection from './components/HeroSection';
import PracticeSection from './components/PracticeSection';
import WorksSection from './components/WorksSection';
import ProcessSection from './components/ProcessSection';
import CapabilitiesSection from './components/CapabilitiesSection';
import HonorsSection from './components/HonorsSection';
import TrackSection from './components/TrackSection';
import ConnectSection from './components/ConnectSection';
import ProjectModal from './components/ProjectModal';
import CertificateModal from './components/CertificateModal';
import { ProjectItem } from './data/studioData';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [activeId, setActiveId] = useState('hero');
  const [scrollProgress, setScrollProgress] = useState(0);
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
      { id: 'practice', label: 'Practice' },
      { id: 'works', label: 'Works' },
      { id: 'process', label: 'Process' },
      { id: 'capabilities', label: 'Stack' },
      { id: 'honors', label: 'Honors' },
      { id: 'track', label: 'Track' },
    ],
    []
  );

  // Smooth momentum scroll synced with GSAP ScrollTrigger & 3D spiral environment
  useEffect(() => {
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

    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const prog = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      setScrollProgress(prog);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      lenis.destroy();
    };
  }, []);

  // Active nav indicator
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-38% 0px -48% 0px' }
    );

    sections.forEach((sec) => {
      const el = document.getElementById(sec.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [sections]);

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
    <div className="relative min-h-screen bg-[#070709] text-[#F4F4F5] font-sans selection:bg-[#DC2626] selection:text-white">
      {/* Persistent 3D Zero-Gravity Liquid-Chrome & Spiral Environment */}
      <CosmicChromeEnvironment scrollProgress={scrollProgress} />

      <Navbar sections={sections} activeId={activeId} onNavigate={scrollToSection} />

      <main className="relative z-10">
        <HeroSection
          onExploreWorks={() => scrollToSection('works')}
          onConnect={() => scrollToSection('connect')}
        />
        <PracticeSection onJumpToStack={() => scrollToSection('capabilities')} />
        <WorksSection onSelectProject={(p) => setSelectedProject(p)} />
        <ProcessSection />
        <CapabilitiesSection />
        <HonorsSection onSelectCertificate={(c) => setSelectedCertificate(c)} />
        <TrackSection />
        <ConnectSection onNavigate={scrollToSection} />
      </main>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <CertificateModal
        certificate={selectedCertificate}
        onClose={() => setSelectedCertificate(null)}
      />
    </div>
  );
}
