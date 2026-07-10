import { useState } from 'react';
import Reveal from '../components/Reveal';
import Parallax from '../components/Parallax';
import MagneticButton from '../components/MagneticButton';
import { Send, SOCIAL_ICONS } from '../components/Icons';
import { SOCIALS, EMAIL } from '../data/content';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (typeof navigator === 'undefined' || !navigator.clipboard) return;

    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch (error) {
      console.error('Failed to copy email', error);
    }
  };

  return (
    <section id="contact" className="contact">
      <Parallax distance={50} fade>
        <Reveal>
          <div className="eyebrow" style={{ justifyContent: 'center' }}>
            <span className="idx">05</span> say hello
          </div>
          <h2>
            Let&rsquo;s build
            <br />
            something <em>real.</em>
          </h2>
          <p>
            I&rsquo;m currently open to select freelance work and full-time roles. If you&rsquo;ve got
            an idea that deserves great engineering, my inbox is open.
          </p>
          <div className="contact-actions">
            <MagneticButton href={`mailto:${EMAIL}`} className="btn solid">
              <Send />
              {EMAIL}
            </MagneticButton>
            <button
              type="button"
              className="contact-copy"
              onClick={handleCopy}
              aria-label={`Copy ${EMAIL}`}
              title={copied ? 'Email copied' : 'Copy email'}
            >
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
          <div className="socials">
            {SOCIALS.map((s) => {
              const Icon = SOCIAL_ICONS[s.label];
              return (
                <a key={s.label} href={s.href} data-hot>
                  {Icon && <Icon />}
                  {s.label}
                </a>
              );
            })}
          </div>
        </Reveal>
      </Parallax>
    </section>
  );
}
