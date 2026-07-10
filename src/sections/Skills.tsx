import DecryptText from '../components/DecryptText';
import Reveal from '../components/Reveal';
import Parallax from '../components/Parallax';
import { SKILLS, MARQUEE } from '../data/content';

export default function Skills() {
  // Duplicate the list so the marquee loops seamlessly.
  const track = [...MARQUEE, ...MARQUEE];

  return (
    <section id="skills">
      <Reveal className="marquee">
        <div className="marquee-track">
          {track.map((item, i) => (
            <span key={`${item}-${i}`}>{item}</span>
          ))}
        </div>
      </Reveal>

      <Parallax distance={40}>
        <Reveal className="section-head">
          <div className="eyebrow"><span className="idx">02</span> capabilities</div>
          <DecryptText as="h2" text="What I actually do" sectionId="skills" />
          <p>Three things I do well enough to be dangerous, and the tools I reach for.</p>
        </Reveal>
      </Parallax>

      <div className="skill-grid">
        {SKILLS.map((s, i) => (
          <Reveal className="skill" index={i} sectionId="skills" key={s.title}>
            <div className="num">{s.num}</div>
            <h3>{s.title}</h3>
            <p>{s.body}</p>
            <div className="stack">
              {s.stack.map((t) => (
                <b key={t}>{t}</b>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
