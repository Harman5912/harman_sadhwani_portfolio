import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { spring } from '../lib/animateTokens';
import { useCanHover } from './animate/Primitives';

// Minimalist monochrome pointer ring using Motion values (Rule A10: zero re-renders)
export default function GoldenPointerFX() {
  const reduce = useReducedMotion();
  const canHover = useCanHover();

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const opacity = useMotionValue(0);

  const ringX = useSpring(x, { stiffness: spring.highlight.stiffness, damping: spring.highlight.damping });
  const ringY = useSpring(y, { stiffness: spring.highlight.stiffness, damping: spring.highlight.damping });
  const mounted = useRef(false);

  useEffect(() => {
    if (reduce || !canHover) return;

    const onMove = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      if (!mounted.current) {
        mounted.current = true;
        opacity.set(1);
      }
    };
    const onLeave = () => {
      mounted.current = false;
      opacity.set(0);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, [canHover, opacity, reduce, x, y]);

  if (reduce || !canHover) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[60] hidden md:block" aria-hidden="true">
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          opacity,
          translateX: '-50%',
          translateY: '-50%',
        }}
        className="fixed top-0 left-0 w-9 h-9 rounded-full border border-white/35"
      />
      <motion.div
        style={{
          x,
          y,
          opacity,
          translateX: '-50%',
          translateY: '-50%',
        }}
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-white"
      />
    </div>
  );
}
