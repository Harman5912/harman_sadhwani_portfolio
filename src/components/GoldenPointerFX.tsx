import { useEffect, useRef } from 'react';

// Global Golden Pointer-Reactive Aura (inspired by Stitch PointerAnimations.html)
export default function GoldenPointerFX() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;
    let visible = false;

    const onMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (!visible) {
        visible = true;
        if (ringRef.current) ringRef.current.style.opacity = '1';
        if (dotRef.current) dotRef.current.style.opacity = '1';
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
      }
    };

    const onLeave = () => {
      visible = false;
      if (ringRef.current) ringRef.current.style.opacity = '0';
      if (dotRef.current) dotRef.current.style.opacity = '0';
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);

    let raf = 0;
    const loop = () => {
      rx += (mx - rx) * 0.14;
      ry += (my - ry) * 0.14;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[60] hidden md:block" aria-hidden="true">
      <div
        ref={ringRef}
        className="w-10 h-10 rounded-full border border-[#FDE68A]/40 shadow-[0_0_24px_rgba(245,185,66,0.22)] opacity-0 transition-opacity duration-300 will-change-transform"
        style={{ position: 'fixed', top: 0, left: 0 }}
      />
      <div
        ref={dotRef}
        className="w-1.5 h-1.5 rounded-full bg-[#FDE68A] shadow-[0_0_10px_#F5B942] opacity-0 transition-opacity duration-200 will-change-transform"
        style={{ position: 'fixed', top: 0, left: 0 }}
      />
    </div>
  );
}
