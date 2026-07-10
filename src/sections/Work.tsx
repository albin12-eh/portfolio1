import DecryptText from '../components/DecryptText';
import Reveal from '../components/Reveal';
import Parallax from '../components/Parallax';
import { ArrowUpRight } from '../components/Icons';
import { PROJECTS } from '../data/content';

export default function Work() {
  return (
    <section id="work" className="projects">
      <Parallax distance={40}>
        <Reveal className="section-head">
          <div className="eyebrow"><span className="idx">03</span> selected work</div>
          <DecryptText as="h2" text="Things I've shipped" sectionId="work" />
          <p>A few projects I&rsquo;m proud of. Ask me about the ones I&rsquo;m not.</p>
        </Reveal>
      </Parallax>

      {PROJECTS.map((p, i) => (
        <Reveal as="a" className="proj" href={p.href} data-hot index={i} sectionId="work" key={p.num}>
          <div className="pnum">{p.num}</div>
          <div className="pmain">
            <h3>
              {p.title}
              <ArrowUpRight />
            </h3>
            <p>{p.body}</p>
            <div className="ptags">
              {p.tags.map((t, ti) => (
                <span key={t} style={{ display: 'contents' }}>
                  <b>{t}</b>
                  {ti < p.tags.length - 1 && <b>·</b>}
                </span>
              ))}
            </div>
          </div>
          <div className="pmeta">
            <b>{p.metaValue}</b>
            {p.metaLabel}
            <br />
            {p.year}
          </div>
        </Reveal>
      ))}
    </section>
  );
}
