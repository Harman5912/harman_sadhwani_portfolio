import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';

// Hard-coded local paths so the montage starts on frame 0 with zero async import delay
const PRELOADER_IMAGES = [
  '/pot1.jpeg',
  '/pot2.jpeg',
  '/pot3.jpeg',
  '/pot4.jpeg',
  '/pot5.jpeg',
  '/pot6.jpeg',
  '/pot7.jpeg',
  '/pot8.jpeg',
  '/pot9.jpeg',
  '/pot10.jpeg',
  '/pot11.jpeg',
  '/pot12.jpeg',
  '/pot13.jpeg',
  '/pot14.jpg',
  '/pot15.jpg',
];

const FIRST_BURST_IMAGES = PRELOADER_IMAGES.slice(0, 12);
const SECOND_BURST_INDICES = [12, 13, 14, 2, 7, 10, 13, 14];

export default function MarvelPreloader() {
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      el.style.display = 'none';
      gsap.set('.hero-reveal', { clearProps: 'transform,opacity' });
      return;
    }

    const ctx = gsap.context(() => {
      const frames = Array.from(el.querySelectorAll<HTMLImageElement>('.preloader-frame'));
      const glow = el.querySelector<HTMLElement>('.preloader-glow');
      const flare = el.querySelector<HTMLElement>('.preloader-flare');
      const eyebrow = el.querySelector<HTMLElement>('.preloader-eyebrow');
      const title = el.querySelector<HTMLElement>('.preloader-title');
      const subtitle = el.querySelector<HTMLElement>('.preloader-subtitle');
      const counter = el.querySelector<HTMLElement>('.preloader-counter-num');
      const progressFill = el.querySelector<HTMLElement>('.preloader-progress-fill');

      // Initial hidden state at t = 0.0s
      gsap.set(frames, { opacity: 0, scale: 1.18, xPercent: 0 });
      gsap.set([glow, flare, eyebrow, title, subtitle], { opacity: 0 });
      gsap.set('.hero-reveal', { y: 34, opacity: 0 });

      const tl = gsap.timeline();

      // Continuous razor-thin liquid gold timeline progress bar (0.0s -> 2.35s)
      if (progressFill) {
        tl.fromTo(
          progressFill,
          { scaleX: 0 },
          { scaleX: 1, duration: 2.35, ease: 'power1.inOut' },
          0
        );
      }

      // 1) Rapid comic-flip burst across the first 12 frames (0.0s -> ~1.02s, 0.085s per cut)
      const cutInterval = 0.085;
      FIRST_BURST_IMAGES.forEach((_, idx) => {
        const frame = frames[idx];
        if (!frame) return;
        const startAt = idx * cutInterval;
        const xFrom = idx % 2 === 0 ? -2.5 : 2.5;

        tl.call(
          () => {
            if (counter) counter.textContent = String(idx + 1).padStart(2, '0');
          },
          [],
          startAt
        );

        tl.fromTo(
          frame,
          { opacity: 0, scale: 1.18, xPercent: xFrom },
          {
            opacity: 0.72,
            scale: 1.03,
            xPercent: 0,
            duration: cutInterval,
            ease: 'power2.out',
          },
          startAt
        );

        if (idx > 0 && frames[idx - 1]) {
          tl.set(frames[idx - 1], { opacity: 0 }, startAt + cutInterval * 0.65);
        }
      });

      const burst2Start = FIRST_BURST_IMAGES.length * cutInterval;
      if (frames[FIRST_BURST_IMAGES.length - 1]) {
        tl.set(frames[FIRST_BURST_IMAGES.length - 1], { opacity: 0 }, burst2Start);
      }

      // 2) Softer second burst behind the title reveal (opacity 0.42, 0.13s per frame)
      const secondInterval = 0.13;
      SECOND_BURST_INDICES.forEach((imgIdx, step) => {
        const frame = frames[imgIdx];
        if (!frame) return;
        const startAt = burst2Start + step * secondInterval;
        const xFrom = step % 2 === 0 ? 2.5 : -2.5;

        tl.call(
          () => {
            if (counter) counter.textContent = String(Math.min(15, imgIdx + 1)).padStart(2, '0');
          },
          [],
          startAt
        );

        tl.fromTo(
          frame,
          { opacity: 0, scale: 1.14, xPercent: xFrom },
          {
            opacity: 0.42,
            scale: 1.02,
            xPercent: 0,
            duration: secondInterval,
            ease: 'power1.out',
          },
          startAt
        );

        if (step > 0) {
          const prevFrame = frames[SECOND_BURST_INDICES[step - 1]];
          if (prevFrame && prevFrame !== frame) {
            tl.set(prevFrame, { opacity: 0 }, startAt + secondInterval * 0.7);
          }
        }
      });

      // 3) At t = 1.0s: Bloom molten-gold radial orb + horizontal horizon flare
      if (glow) {
        tl.fromTo(
          glow,
          { opacity: 0, scale: 0.45 },
          { opacity: 1, scale: 1.15, duration: 0.55, ease: 'power3.out' },
          1.0
        );
      }

      if (flare) {
        tl.fromTo(
          flare,
          { opacity: 0, scaleX: 0.2 },
          { opacity: 1, scaleX: 1, duration: 0.5, ease: 'power3.out' },
          1.0
        );
      }

      // 4) At t = 1.0s: Reveal status pill eyebrow + pop Hero-matched two-tone title
      if (eyebrow) {
        tl.fromTo(
          eyebrow,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.42, ease: 'power3.out' },
          0.96
        );
      }

      if (title) {
        tl.fromTo(
          title,
          { opacity: 0, scale: 0.84, y: 12, filter: 'blur(10px)' },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            filter: 'blur(0px)',
            duration: 0.48,
            ease: 'back.out(1.6)',
          },
          1.0
        );
      }

      // 5) At t = 1.16s: Reveal tracked JetBrains Mono subtitle
      if (subtitle) {
        tl.fromTo(
          subtitle,
          { opacity: 0, y: 10, letterSpacing: '0.42em' },
          {
            opacity: 1,
            y: 0,
            letterSpacing: '0.26em',
            duration: 0.42,
            ease: 'power3.out',
          },
          1.16
        );
      }

      // 6) At t = 2.35s: Lift the entire cover upward out of view, then display: none
      tl.to(
        el,
        {
          yPercent: -100,
          duration: 0.9,
          ease: 'power4.inOut',
          onComplete: () => {
            el.style.display = 'none';
          },
        },
        2.35
      );

      // 7) At t = 2.52s: Stagger in the underlying hero elements
      tl.to(
        '.hero-reveal',
        {
          y: 0,
          opacity: 1,
          stagger: 0.09,
          duration: 0.95,
          ease: 'power3.out',
          clearProps: 'transform',
        },
        2.52
      );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="preloader-cover" aria-hidden="true">
      {/* Stacked full-bleed photo-montage frames */}
      <div className="preloader-reel">
        {PRELOADER_IMAGES.map((src, idx) => (
          <img
            key={src}
            src={src}
            alt=""
            loading="eager"
            decoding="sync"
            className="preloader-frame"
            data-frame-index={idx}
          />
        ))}
      </div>

      {/* Obsidian monochrome vignette scrim + subtle dot grain */}
      <div className="preloader-scrim mono-grain" />

      {/* Outer hairline gold frame with architectural corner brackets (matches portfolio HUD) */}
      <div className="preloader-hud-frame">
        <span className="preloader-corner tl" />
        <span className="preloader-corner tr" />
        <span className="preloader-corner bl" />
        <span className="preloader-corner br" />
      </div>

      {/* Top HUD Bar matching Stitch canvas readouts */}
      <div className="preloader-hud-top">
        <div className="preloader-monogram">
          <span className="preloader-monogram-badge">HS</span>
          <span>Portfolio · 2026</span>
        </div>
        <div className="preloader-counter tabular-nums">
          <span className="preloader-counter-dot" />
          <span>Frame </span>
          <span className="preloader-counter-num">01</span>
          <span className="preloader-counter-total"> / 15</span>
        </div>
      </div>

      {/* Molten liquid-gold ambient radial glow + horizontal hairline flare */}
      <div className="preloader-glow" />
      <div className="preloader-flare" />

      {/* Center foreground matching HeroSection typography exactly */}
      <div className="preloader-content">
        <div className="preloader-eyebrow">
          <span className="preloader-eyebrow-dot" />
          <span>Portfolio · 2026 Edition</span>
        </div>
        <div className="preloader-title">
          <span className="preloader-title-sans">Harman </span>
          <span className="preloader-title-serif text-mono-shimmer">Sadhwani</span>
        </div>
        <div className="preloader-subtitle">
          Creative Systems · Full-Stack · Agentic AI
        </div>
      </div>

      {/* Bottom razor-thin molten-gold progress bar */}
      <div className="preloader-progress">
        <div className="preloader-progress-fill" />
      </div>
    </div>
  );
}
