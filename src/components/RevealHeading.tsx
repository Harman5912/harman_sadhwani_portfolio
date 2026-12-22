import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface RevealHeadingProps {
  primary: string;
  secondary?: string;
  italic?: boolean;
  className?: string;
  theme?: 'dark' | 'light';
}

export default function RevealHeading({
  primary,
  secondary,
  italic = false,
  className = '',
  theme = 'dark',
}: RevealHeadingProps) {
  const containerRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const lines = el.querySelectorAll('.reveal-line');
    const ctx = gsap.context(() => {
      gsap.fromTo(
        lines,
        { y: '105%', opacity: 0 },
        {
          y: '0%',
          opacity: 1,
          duration: 0.8,
          stagger: 0.08,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 96%',
            once: true,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const primaryColor = theme === 'light' ? 'text-[#14141D]' : 'text-[#F5F5F7]';
  const secondaryColor = theme === 'light' ? 'text-[#6A6A78]' : 'text-[#9C9CA8]';

  return (
    <h2 ref={containerRef} className={className}>
      <span className="block overflow-hidden pb-[0.18em] -mb-[0.12em]">
        <span className={`reveal-line inline-block ${primaryColor}`}>{primary}</span>
      </span>
      {secondary && (
        <span className="block overflow-hidden pb-[0.2em] -mb-[0.1em]">
          <span
            className={`reveal-line inline-block ${secondaryColor} ${
              italic ? 'font-editorial italic font-normal text-[1.08em] tracking-[-0.01em]' : ''
            }`}
          >
            {secondary}
          </span>
        </span>
      )}
    </h2>
  );
}
