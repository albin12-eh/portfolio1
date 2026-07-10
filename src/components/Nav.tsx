import { useEffect, useState, type MouseEvent } from 'react';
import { NAV_ITEMS } from '../data/content';
import { useTransition } from './TransitionProvider';

interface Props {
  muted: boolean;
  onToggleSound: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  playCue: () => void;
}

/** Fixed nav that gains a backdrop on scroll and tracks the active section. */
export default function Nav({ muted, onToggleSound, theme, onToggleTheme, playCue }: Props) {
  const [stuck, setStuck] = useState(false);
  const [active, setActive] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const { navigate } = useTransition();

  useEffect(() => {
    const sections = NAV_ITEMS.map((n) => document.getElementById(n.id));

    const onScroll = () => {
      setStuck(window.scrollY > 40);
      let current = 0;
      sections.forEach((s, idx) => {
        if (s && s.getBoundingClientRect().top < window.innerHeight * 0.4) current = idx;
      });
      setActive(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Route anchor clicks through the wipe transition instead of a raw jump.
  const go = (id: string, label: string) => (e: MouseEvent) => {
    e.preventDefault();
    setMenuOpen(false);
    navigate(id, label);
  };

  return (
    <>
      <nav className={stuck ? 'stuck' : undefined}>
        <a className="logo" href="#top" onClick={go('top', 'home')}>
          A<b>J</b>_<span className="blink" />
        </a>
        <div className="nav-links">
          {NAV_ITEMS.map((item, idx) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={idx === active ? 'active' : undefined}
              onClick={go(item.id, item.label)}
            >
              <span>{item.idx}</span>
              {item.label}
            </a>
          ))}
        </div>
        <div className="nav-actions">
          <button
            type="button"
            className="theme-toggle"
            onClick={() => {
              onToggleTheme();
              playCue();
            }}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            title={`theme: ${theme}`}
          >
            <span>{theme === 'dark' ? '●' : '○'}</span>
            <span>{theme === 'dark' ? 'dark' : 'light'}</span>
          </button>
          <button
            type="button"
            className="sound-toggle"
            data-hot
            onClick={onToggleSound}
            aria-pressed={!muted}
            aria-label={muted ? 'Enable interface sound' : 'Mute interface sound'}
            title={muted ? 'sound off' : 'sound on'}
          >
            {muted ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" width="15" height="15">
                <path d="M11 5 6 9H2v6h4l5 4V5Z" />
                <line x1="22" y1="9" x2="16" y2="15" />
                <line x1="16" y1="9" x2="22" y2="15" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" width="15" height="15">
                <path d="M11 5 6 9H2v6h4l5 4V5Z" />
                <path d="M15.5 8.5a5 5 0 0 1 0 7" />
                <path d="M18.5 5.5a9 9 0 0 1 0 13" />
              </svg>
            )}
            <span>{muted ? 'snd_off' : 'snd_on'}</span>
          </button>
        </div>
        <button className="menu-btn" onClick={() => setMenuOpen(true)}>[ menu ]</button>
      </nav>

      <div id="mobmenu" className={menuOpen ? 'open' : undefined}>
        <button className="close" onClick={() => setMenuOpen(false)}>[ close ]</button>
        {NAV_ITEMS.map((item) => (
          <a key={item.id} href={`#${item.id}`} onClick={go(item.id, item.label)}>
            <span>{item.idx}</span>
            {item.label}
          </a>
        ))}
      </div>

      {/*
        Persistent floating toggles: on screens <=760px the inline
        nav-actions pair is hidden (see CSS), so these mirror them as
        fixed, always-reachable pill buttons — no need to open the
        hamburger menu just to flip dark mode or mute sound.
      */}
      <div className="floating-toggles">
        <button
          type="button"
          className="theme-toggle"
          onClick={() => {
            onToggleTheme();
            playCue();
          }}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          title={`theme: ${theme}`}
        >
          <span>{theme === 'dark' ? '●' : '○'}</span>
          <span>{theme === 'dark' ? 'dark' : 'light'}</span>
        </button>
        <button
          type="button"
          className="sound-toggle"
          data-hot
          onClick={onToggleSound}
          aria-pressed={!muted}
          aria-label={muted ? 'Enable interface sound' : 'Mute interface sound'}
          title={muted ? 'sound off' : 'sound on'}
        >
          {muted ? (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" width="15" height="15">
              <path d="M11 5 6 9H2v6h4l5 4V5Z" />
              <line x1="22" y1="9" x2="16" y2="15" />
              <line x1="16" y1="9" x2="22" y2="15" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" width="15" height="15">
              <path d="M11 5 6 9H2v6h4l5 4V5Z" />
              <path d="M15.5 8.5a5 5 0 0 1 0 7" />
              <path d="M18.5 5.5a9 9 0 0 1 0 13" />
            </svg>
          )}
          <span>{muted ? 'snd_off' : 'snd_on'}</span>
        </button>
      </div>
    </>
  );
}
