// Official Animate UI motion tokens (from .agents/skills/animate-ui/references/tokens.md)
// Bundled locally for React 18 compatibility with `motion`.

export const ease = {
  out: [0.23, 1, 0.32, 1] as const,
  soft: [0.215, 0.61, 0.355, 1] as const,
  drawer: [0.34, 1.2, 0.64, 1] as const,
  draw: [0, 0, 0.58, 1] as const,
  inOut: [0.77, 0, 0.175, 1] as const,
  away: [0.33, 0.17, 0.67, 0.5] as const,
  in: [0.4, 0, 1, 1] as const,
  arrive: [0.11, 0, 0.5, 0] as const,
  color: [0.25, 0.1, 0.25, 1] as const,
  leave: [0, 0, 0.58, 1] as const,
  enter: [0.25, 0.1, 0.35, 1] as const,
  resize: [0.4, 0, 0.1, 1] as const,
  fill: [0.4, 0, 0.2, 1] as const,
};

export const spring = {
  press: { type: 'spring' as const, stiffness: 550, damping: 30, restSpeed: 10 },
  pop: { type: 'spring' as const, stiffness: 400, damping: 29 },
  dialog: { type: 'spring' as const, stiffness: 150, damping: 25 },
  toast: { type: 'spring' as const, stiffness: 280, damping: 24 },
  selection: { type: 'spring' as const, stiffness: 300, damping: 30 },
  highlight: { type: 'spring' as const, stiffness: 500, damping: 40 },
  reflow: { type: 'spring' as const, stiffness: 500, damping: 40 },
  slide: { type: 'spring' as const, stiffness: 300, damping: 35, restDelta: 0.01 },
  entrance: { type: 'spring' as const, stiffness: 200, damping: 20 },
  progress: { type: 'spring' as const, stiffness: 300, damping: 35, restDelta: 0.01, restSpeed: 0.1 },
  number: { type: 'spring' as const, stiffness: 90, damping: 50 },
};

export const motionTransition = {
  menu: { duration: 0.22, ease: ease.soft },
  overlay: { duration: 0.4, ease: ease.soft },
  dialogFade: { duration: 0.4, ease: ease.soft },
  fade: { duration: 0.2, ease: ease.out },
  color: { duration: 0.2, ease: ease.color },
  reveal: { duration: 0.3, ease: ease.out },
  disclosure: { duration: 0.35, ease: ease.soft },
  panelOut: { duration: 0.15, ease: ease.leave },
  panelIn: { duration: 0.3, ease: ease.enter },
  swap: { duration: 0.15, ease: ease.out },
  popOut: { duration: 0.15, ease: ease.out },
  dismiss: { duration: 0.2, ease: ease.away },
  sheet: { duration: 0.4, ease: ease.soft },
  drawerOut: { duration: 0.16, ease: ease.in },
  instant: { duration: 0 },
};

export const scale = {
  press: 0.97,
  choice: 0.985,
  tooltip: 0.7,
  popover: 0.8,
  menu: 0.9,
  dialog: 0.8,
  icon: 0.5,
  toast: 0.96,
  fill: 0.7,
  action: 0.9,
};

export const blur = {
  tooltip: 'blur(6px)',
  icon: 'blur(2px)',
  disclosure: 'blur(2px)',
  surface: 'blur(4px)',
  panel: 'blur(5px)',
};

export const shift = {
  handoff: 6,
  tabs: 12,
  step: 24,
  navigation: 24,
};

export const stagger = {
  stack: 0.03,
};
