import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface RevealHeadingProps {
  primary: string;
  secondary?: string;
  as?: 'h1' | 'h2';
  className?: string;
}

export default function RevealHeading({
  primary,
  secondary,
  as = 'h2',
  className = '',
}: RevealHeadingProps) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const words = el.querySelectorAll('[data-word="true"]');
    const ctx = gsap.context(() => {
      gsap.fromTo(
        words,
        { yPercent: 115, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.75,
          ease: 'power3.out',
          stagger: 0.04,
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, [primary, secondary]);

  const primaryWords = primary.split(' ');
  const secondaryWords = secondary ? secondary.split(' ') : [];

  const Tag = as;

  return (
    <Tag ref={ref} className={className}>
      {primaryWords.map((word, idx) => (
        <span key={`p-${idx}`} className="inline-block overflow-hidden align-bottom mr-[0.26em]">
          <span data-word="true" className="inline-block text-[#F4F4F5]">
            {word}
          </span>
        </span>
      ))}
      {secondaryWords.map((word, idx) => (
        <span key={`s-${idx}`} className="inline-block overflow-hidden align-bottom mr-[0.26em] last:mr-0">
          <span data-word="true" className="inline-block text-chrome-metallic opacity-85">
            {word}
          </span>
        </span>
      ))}
    </Tag>
  );
}
