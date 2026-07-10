import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import type { CSSProperties, ReactNode } from 'react';

interface Props {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  /**
   * How far the element drifts as it travels through the viewport, in px.
   * Positive = moves up (slower than scroll); negative = moves down.
   */
  distance?: number;
  /** Optional opacity fade-in at the edges of the viewport. */
  fade?: boolean;
}

/**
 * Scroll-LINKED parallax: the child drifts continuously as it passes through
 * the viewport, tied 1:1 to scroll position (not a one-shot reveal).
 * Uses a spring-free transform so it tracks the scrollbar exactly.
 * Respects reduced motion by rendering static.
 */
export default function Parallax({
  children,
  className,
  style,
  distance = 60,
  fade = false,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  // 0 when the element's top hits the bottom of the viewport,
  // 1 when its bottom leaves the top. A full pass through the screen.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.2, 0.8, 1],
    [0.3, 1, 1, 0.3],
  );

  if (reduced) {
    return (
      <div ref={ref} className={className} style={style}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ ...style, y, opacity: fade ? opacity : undefined, willChange: 'transform' }}
    >
      {children}
    </motion.div>
  );
}
