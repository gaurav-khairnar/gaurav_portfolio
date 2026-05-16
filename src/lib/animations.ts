import { Variants, Transition } from 'framer-motion';

// Type-safe cubic bezier easing for Framer Motion
export const ease = [0.23, 1, 0.32, 1] as [number, number, number, number];
export const easeSmooth = [0.76, 0, 0.24, 1] as [number, number, number, number];
export const easeOut = [0, 0, 0.2, 1] as [number, number, number, number];

// Reusable transition presets
export const transitionBase: Transition = {
  duration: 0.7,
  ease,
};

// Reusable variant factories
export const fadeUpVariant = (delay = 0): Variants => ({
  hidden: { opacity: 0, y: 30, filter: 'blur(6px)' },
  show: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.7, delay, ease },
  },
});

export const fadeInVariant = (delay = 0): Variants => ({
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { duration: 0.6, delay, ease },
  },
});

export const slideRightVariant = (delay = 0): Variants => ({
  hidden: { opacity: 0, x: -30, filter: 'blur(6px)' },
  show: {
    opacity: 1,
    x: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.7, delay, ease },
  },
});

export const staggerContainer: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};
