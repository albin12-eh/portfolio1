import { useTypewriter } from '../hooks/useTypewriter';
import DecryptText from '../components/DecryptText';
import Reveal from '../components/Reveal';
import Parallax from '../components/Parallax';
import { TERMINAL_ROWS, TERMINAL_COMMANDS } from '../data/content';

export default function About() {
  const cmd = useTypewriter(TERMINAL_COMMANDS, { typeSpeed: 70, hold: 1800 });

  return (
    <section id="about">
      <Parallax distance={40}>
        <Reveal className="section-head">
          <div className="eyebrow"><span className="idx">01</span> whoami</div>
          <DecryptText as="h2" text="A bit about me" sectionId="about" />
        </Reveal>
      </Parallax>

      <div className="about-grid">
        <Reveal className="about-body" index={1}>
          <p>
            I&rsquo;m a <strong>full-stack developer</strong> from Kerala, fresh off a BCA and two
            internships. I build web apps end to end: React on the front, Express and MongoDB on the
            back, and I&rsquo;m <strong>AWS Cloud Practitioner certified</strong> so I can ship them
            to the cloud too.
          </p>
          <p>
            Outside internships I ship my own things: a MERN job portal, a realtime chat over
            Socket.io, a Flutter supermarket app on Firebase. I learn fastest by building, and
            I&rsquo;m looking for a team where I can keep doing exactly that.
          </p>
        </Reveal>

        <Parallax distance={70}>
          <Reveal className="term" index={2}>
            <div className="term-bar">
              <i /><i /><i /><span>~/albin — zsh</span>
            </div>
            <div className="term-body">
              <div className="row comment">// current status</div>
              {TERMINAL_ROWS.map((r) => (
                <div className="row" key={r.k}>
                  <span className="k">{r.k}</span> : <span className="v">{r.v}</span>
                </div>
              ))}
              <div className="row prompt">
                $ {cmd}
                <span className="cur" />
              </div>
            </div>
          </Reveal>
        </Parallax>
      </div>
    </section>
  );
}
