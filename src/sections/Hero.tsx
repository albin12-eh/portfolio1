import { useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { useTypewriter } from '../hooks/useTypewriter';
import { useHeroScroll } from '../hooks/useScrollFX';
import { HERO_ROLES } from '../data/content';
import MagneticButton from '../components/MagneticButton';
import { Terminal, Mail, Download } from '../components/Icons';

interface Props {
  booted: boolean;
}

export default function Hero({ booted }: Props) {
  // Wait for the loader before the typewriter kicks off.
  const role = useTypewriter(HERO_ROLES, { enabled: booted });
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { y, opacity, scale } = useHeroScroll(ref);

  // Bind scroll-linked drift only when motion is allowed.
  const scrollStyle = reduced ? undefined : { y, opacity, scale };

  return (
    <motion.header className="hero" ref={ref} style={scrollStyle}>
      <div className="tag">
        Hi, my name is <b>Albin Johnson</b>. I build things for the web.
      </div>
      <h1>
        <span className="ln">
          <span style={{ animationDelay: '.05s' }}>Full-stack</span>
        </span>
        <span className="ln">
          <span style={{ animationDelay: '.18s' }}>
            developer <em>+ cloud.</em>
          </span>
        </span>
      </h1>
      <div className="role">
        {role}
        <span className="cur" />
      </div>
      <p className="lede">
        MERN-stack developer and AWS Cloud Practitioner out of Kerala. I build responsive web apps
        front to back: React interfaces, Express APIs, MongoDB, and deploy them on AWS. Fresh out of
        two internships and hungry for the next hard problem.
      </p>
      <div className="hero-cta">
        <MagneticButton href="#work" className="btn solid">
          <Terminal />view_work()
        </MagneticButton>
        <MagneticButton
          href={`${import.meta.env.BASE_URL}albinresume.pdf`}
          className="btn ghost"
          download="albinresume.pdf"
        >
          <Download />
          download_resume
        </MagneticButton>
        <MagneticButton href="#contact" className="btn ghost">
          <Mail />get_in_touch
        </MagneticButton>
      </div>
      <div className="scroll-hint">
        <span className="rail" />
        scroll to explore
      </div>
    </motion.header>
  );
}
