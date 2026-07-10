import { useEffect, useRef, useState } from 'react';
import { useTransitionSound } from '../hooks/useTransitionSound';

interface Props {
  onDone: () => void;
}

const STEPS: [string, string][] = [
  ['mounting filesystem', 'ok'],
  ['loading modules [react@19, motion, three]', 'ok'],
  ['compiling shaders', 'ok'],
  ['spawning constellation net', 'ok'],
  ['calibrating scanlines', 'ok'],
  ['injecting personality', 'done'],
];

const TOTAL = 1600;

/** Fake boot sequence with live progress. Calls `onDone` after it clears. */
export default function Loader({ onDone }: Props) {
  const [lines, setLines] = useState<number>(0);
  const playCue = useTransitionSound(false);
  const [pct, setPct] = useState(0);
  const [status, setStatus] = useState('booting');
  const [done, setDone] = useState(false);
  const firedRef = useRef(false);

  useEffect(() => {
    playCue();

    const t0 = performance.now();
    let raf = 0;
    let nextLine = 0;

    const loop = (now: number) => {
      const p = Math.min(1, (now - t0) / TOTAL);
      const percent = Math.floor(p * 100);
      setPct(percent);

      if (p >= nextLine / STEPS.length) {
        nextLine++;
        setLines((n) => Math.min(STEPS.length, n + 1));
      }
      if (percent > 85) setStatus('finalizing');

      if (p < 1) {
        raf = requestAnimationFrame(loop);
      } else {
        setStatus('ready');
        setTimeout(() => {
          setDone(true);
          if (!firedRef.current) {
            firedRef.current = true;
            onDone();
          }
        }, 420);
      }
    };

    raf = requestAnimationFrame(loop);

    // Safety net in case rAF is throttled in a background tab.
    const safety = setTimeout(() => {
      if (!firedRef.current) {
        firedRef.current = true;
        setDone(true);
        onDone();
      }
    }, 3000);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(safety);
    };
  }, [onDone, playCue]);

  return (
    <div id="loader" className={done ? 'done' : undefined}>
      <div className="boot">
        <div className="boot-brand">AJ // system init</div>
        <div id="bootlines">
          {STEPS.slice(0, lines).map(([txt, tag]) => (
            <div className="boot-line" key={txt}>
              <b>&gt;</b> {txt} <span className="ok">[{tag}]</span>
            </div>
          ))}
        </div>
        <div className="boot-bar">
          <i style={{ right: `${100 - pct}%` }} />
        </div>
        <div className="boot-pct">
          <span>{status}</span>
          <span>{pct}%</span>
        </div>
      </div>
    </div>
  );
}
