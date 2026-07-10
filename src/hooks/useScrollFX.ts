import type { RefObject } from 'react';
import { useScroll, useTransform, useSpring, type MotionValue } from 'motion/react';

/**
 * Hero exit choreography: as the user scrolls the hero out, drift it up and
 * fade it, so the section "leaves" instead of just disappearing.
 * Returns motion values to spread onto a motion element's `style`.
 */
export function useHeroScroll(ref: RefObject<HTMLElement | null>) {
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.96]);

  return { y, opacity, scale };
}

/**
 * A smoothed 0→1 progress value for an element passing through the viewport.
 * Spring-smoothed so anything bound to it (bars, counters) feels fluid.
 */
export function useSectionProgress(ref: RefObject<HTMLElement | null>): MotionValue<number> {
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  return useSpring(scrollYProgress, { stiffness: 160, damping: 34, mass: 0.35 });
}
