import { useRef } from 'react';
import { motion, useTransform } from 'motion/react';
import DecryptText from '../components/DecryptText';
import Reveal from '../components/Reveal';
import Parallax from '../components/Parallax';
import { TIMELINE } from '../data/content';
import { useSectionProgress } from '../hooks/useScrollFX';

export default function Path() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const progress = useSectionProgress(timelineRef);
  const markerTop = useTransform(progress, (v) => `${v * 100}%`);

  return (
    <section id="path">
      <Parallax distance={40}>
        <Reveal className="section-head">
          <div className="eyebrow"><span className="idx">04</span> the path</div>
          <DecryptText as="h2" text="Where I've been" sectionId="path" />
        </Reveal>
      </Parallax>

      <div className="timeline" ref={timelineRef}>
        <motion.div
          className="timeline-progress"
          style={{ scaleY: progress, opacity: progress, x: '-50%', transformOrigin: 'top' }}
        />
        <motion.div
          className="timeline-marker"
          aria-hidden="true"
          style={{ top: markerTop, opacity: progress }}
        >
          <span className="timeline-marker-ring" />
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="12" height="12">
            <path d="m6 9 6 6 6-6" />
          </svg>
        </motion.div>
        {TIMELINE.map((role, i) => (
          <Reveal className="tl" index={i} key={role.title}>
            <div className="when">{role.when}</div>
            <div className="tl-card">
              <h3>{role.title}</h3>
              <div className="co">{role.company}</div>
              <p>{role.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
