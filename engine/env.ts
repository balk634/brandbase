export const prefersReducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
export const isTouch = () => matchMedia('(hover: none), (pointer: coarse)').matches;
export const isMobile = () => matchMedia('(max-width: 767px)').matches;

// Shared easing vocabulary (DESIGN.md, motion language). Never invent per-component curves.
export const ease = {
  out: 'expo.out', // anything arriving
  inOut: 'expo.inOut', // things that move from one place to another
  soft: 'power3.out', // hovers and small UI
} as const;
