import { useEffect, useRef } from 'react';
import { motion, useAnimationControls, useReducedMotion } from 'motion/react';
import type { CSSProperties, ReactNode } from 'react';
import { useTransitionSafe } from './TransitionProvider';

/** Soft, no-overshoot spring. Tune stiffness/damping to taste. */
const SPRING = { type: 'spring', stiffness: 90, damping: 18, mass: 0.9 } as const;

const HIDDEN = { opacity: 0, y: 28 };
const SHOWN = { opacity: 1, y: 0 };

interface Props {
  children: ReactNode;
  className?: string;
  /** Stagger index: each step adds ~70ms of delay. */
  index?: number;
  /** Render as a motion div (default) or anchor. */
  as?: 'div' | 'a';
  href?: string;
  style?: CSSProperties;
  /**
   * If set, this element re-animates (re-staggers) whenever a wipe transition
   * arrives at the matching section id.
   */
  sectionId?: string;
  /** Passthrough for the custom-cursor hover hook. */
  'data-hot'?: boolean;
}

/**
 * Reveals children with a spring on first scroll into view. When `sectionId`
 * is provided, the same spring replays (with stagger) each time a section
 * wipe lands on that id. Respects reduced-motion.
 *
 * Without `sectionId`, this uses the simple `whileInView` path.
 * With `sectionId`, animation is driven imperatively so it can be replayed:
 * it fires once on first view, then again on every matching arrival.
 */
export default function Reveal({
  children,
  className,
  index = 0,
  as = 'div',
  sectionId,
  ...rest
}: Props) {
  const reduced = useReducedMotion();
  const controls = useAnimationControls();
  const transition = useTransitionSafe();
  const seen = useRef(false);
  const Comp = as === 'a' ? motion.a : motion.div;

  const delay = index * 0.07;
  const driven = Boolean(sectionId) && !reduced;

  // Replay the spring when a wipe arrives at this section.
  useEffect(() => {
    if (!driven || !transition) return;
    if (transition.arrival !== sectionId) return;

    let cancelled = false;
    controls.set(HIDDEN);
    requestAnimationFrame(() => {
      if (!cancelled) controls.start({ ...SHOWN, transition: { ...SPRING, delay } });
    });
    return () => {
      cancelled = true;
    };
    // arrivalNonce makes repeat visits to the same section replay too.
  }, [transition?.arrival, transition?.arrivalNonce, sectionId, driven, controls, delay, transition]);

  // First scroll-into-view for driven elements (whileInView is disabled when
  // we're driving via controls, so fire the initial entrance here).
  const onEnter = () => {
    if (!driven || seen.current) return;
    seen.current = true;
    controls.start({ ...SHOWN, transition: { ...SPRING, delay } });
  };

  return (
    <Comp
      className={className}
      initial={reduced ? false : HIDDEN}
      animate={driven ? controls : undefined}
      whileInView={driven || reduced ? undefined : SHOWN}
      onViewportEnter={driven ? onEnter : undefined}
      viewport={{ once: !driven, amount: 0.12, margin: '0px 0px -8% 0px' }}
      transition={{ ...SPRING, delay }}
      {...rest}
    >
      {children}
    </Comp>
  );
}
