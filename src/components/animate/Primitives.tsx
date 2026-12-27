import React, { useEffect, useRef, useState } from 'react';
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import {
  blur,
  motionTransition,
  scale,
  spring,
} from '../../lib/animateTokens';

// Rule A3: detect fine hover-capable pointer
export function useCanHover() {
  const [canHover, setCanHover] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setCanHover(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  return canHover;
}

// Top-edge Animate UI Scroll Progress Bar (useScroll + useSpring, zero re-renders)
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const smoothScale = useSpring(scrollYProgress, {
    stiffness: spring.progress.stiffness,
    damping: spring.progress.damping,
    restDelta: 0.001,
  });
  const reduce = useReducedMotion();

  if (reduce) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2px] z-[70] origin-left pointer-events-none"
      style={{
        scaleX: smoothScale,
        background: 'linear-gradient(90deg, #525252 0%, #D4D4D4 55%, #FFFFFF 100%)',
        boxShadow: '0 0 12px rgba(255, 255, 255, 0.5)',
      }}
    />
  );
}

// Animate UI Press Button: scale.press on spring.press, never scales on hover (Rule B4, A9)
interface PressButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  pressScale?: number;
}

export function PressButton({
  children,
  pressScale = scale.press,
  className = '',
  ...props
}: PressButtonProps) {
  const reduce = useReducedMotion();
  return (
    <motion.button
      whileTap={reduce ? undefined : { transform: `scale(${pressScale})` }}
      transition={spring.press}
      className={className}
      {...(props as any)}
    >
      {children}
    </motion.button>
  );
}

// Animate UI Counting Stat: rolls smoothly on spring.number, instant under reduced motion (Rule A1)
interface CountingStatProps {
  value: string;
  className?: string;
}

export function CountingStat({ value, className = '' }: CountingStatProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduce = useReducedMotion();
  const match = value.match(/^(\d+)(.*)$/);
  const numericTarget = match ? parseInt(match[1], 10) : null;
  const suffix = match ? match[2] : '';
  const padZero = match ? match[1].startsWith('0') && match[1].length >= 2 : false;

  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (numericTarget === null || !inView || reduce) {
      setDisplay(value);
      return;
    }
    const controls = animate(0, numericTarget, {
      ...spring.number,
      onUpdate: (latest) => {
        const rounded = Math.round(latest);
        const formatted = padZero && rounded < 10 ? `0${rounded}` : String(rounded);
        setDisplay(`${formatted}${suffix}`);
      },
    });
    return () => controls.stop();
  }, [inView, numericTarget, padZero, reduce, suffix, value]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {display}
    </span>
  );
}

// Animate UI Pointer Tilt Frame (Rule A10: motion values only, zero React re-renders)
interface TiltFrameProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
}

export function TiltFrame({
  children,
  className = '',
  maxTilt = 6,
}: TiltFrameProps) {
  const reduce = useReducedMotion();
  const canHover = useCanHover();
  const ref = useRef<HTMLDivElement>(null);

  const px = useMotionValue(0);
  const py = useMotionValue(0);

  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-maxTilt, maxTilt]), spring.highlight);
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [maxTilt, -maxTilt]), spring.highlight);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduce || !canHover || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width - 0.5);
    py.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <div style={{ perspective: '1000px' }} className={className}>
      <motion.div
        ref={ref}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        style={
          reduce || !canHover
            ? undefined
            : { rotateX, rotateY, transformStyle: 'preserve-3d' }
        }
        className="w-full h-full"
      >
        {children}
      </motion.div>
    </div>
  );
}

// Animate UI Scroll Reveal Wrapper (fades & clears blur, gentle vertical shift, focus-safe)
interface SectionRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export function SectionReveal({
  children,
  delay = 0,
  className = '',
}: SectionRevealProps) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={{
        opacity: 0,
        filter: blur.surface,
        y: reduce ? 0 : 18,
      }}
      whileInView={{
        opacity: 1,
        filter: 'blur(0px)',
        y: 0,
      }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ ...motionTransition.reveal, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Animate UI Pointer Spotlight Card (motion values only, no React state, no transition-all)
interface SpotlightSurfaceProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  asButton?: boolean;
  ariaLabel?: string;
}

export function SpotlightSurface({
  children,
  className = '',
  onClick,
  asButton = false,
  ariaLabel,
}: SpotlightSurfaceProps) {
  const canHover = useCanHover();
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement | HTMLButtonElement>(null);

  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!canHover || reduce || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    ref.current.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    ref.current.style.setProperty('--my', `${e.clientY - rect.top}px`);
    ref.current.style.setProperty('--spot-alpha', '1');
  };

  const onLeave = () => {
    if (!ref.current) return;
    ref.current.style.setProperty('--spot-alpha', '0');
  };

  if (asButton) {
    return (
      <motion.button
        ref={ref as React.RefObject<HTMLButtonElement>}
        type="button"
        onClick={onClick}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        aria-label={ariaLabel}
        whileTap={reduce ? undefined : { transform: `scale(${scale.choice})` }}
        whileHover={reduce || !canHover ? undefined : { transform: 'translateY(-2px)' }}
        transition={spring.highlight}
        className={`spotlight-card ${className}`}
      >
        {children}
      </motion.button>
    );
  }

  return (
    <motion.div
      ref={ref as React.RefObject<HTMLDivElement>}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={`spotlight-card ${className}`}
    >
      {children}
    </motion.div>
  );
}
