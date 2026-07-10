import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useTransition } from './TransitionProvider';

const EASE_EXPO = [0.16, 1, 0.3, 1] as const;
const EASE_IN = [0.7, 0, 0.84, 0] as const;

/**
 * A CRT-style wipe that covers the screen while the target section scrolls
 * into place. Enters from the bottom, exits upward, with scanline texture
 * and a status readout to match the terminal aesthetic.
 */
export default function TransitionOverlay() {
  const { active, label } = useTransition();
  const reduced = useReducedMotion();

  // Reduced motion: a plain, quick fade instead of the sweep.
  if (reduced) {
    return (
      <AnimatePresence>
        {active && (
          <motion.div
            key="wipe"
            className="wipe wipe-reduced"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
          />
        )}
      </AnimatePresence>
    );
  }

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          key="wipe"
          className="wipe"
          initial={{ y: '100%' }}
          animate={{ y: '0%' }}
          exit={{ y: '-100%' }}
          transition={{
            duration: 0.5,
            ease: active ? EASE_EXPO : EASE_IN,
          }}
        >
          <div className="wipe-scan" />
          <motion.div
            className="wipe-label"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ delay: 0.12, duration: 0.3, ease: EASE_EXPO }}
          >
            <span className="wipe-caret">&gt;</span> cd ~/{label}
            <span className="wipe-blink" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
