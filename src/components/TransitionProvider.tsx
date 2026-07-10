import {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
  type ReactNode,
} from 'react';

interface TransitionState {
  /** Whether the wipe overlay is currently covering the screen. */
  active: boolean;
  /** Label shown on the overlay, e.g. the target section name. */
  label: string;
  /** The id of the section we most recently arrived at (under the wipe). */
  arrival: string | null;
  /** Bumps on every navigate so listeners can re-fire on repeat visits. */
  arrivalNonce: number;
  /** Fire the wipe, then smooth-scroll to `#id` at the covered midpoint. */
  navigate: (id: string, label?: string) => void;
}

const Ctx = createContext<TransitionState | null>(null);

/** How long the overlay stays fully covering before it lifts (ms). */
const HOLD = 260;

interface ProviderProps {
  children: ReactNode;
  /** Optional cue fired the moment a transition starts (e.g. a sound blip). */
  onTransitionStart?: () => void;
}

export function TransitionProvider({ children, onTransitionStart }: ProviderProps) {
  const [active, setActive] = useState(false);
  const [label, setLabel] = useState('');
  const [arrival, setArrival] = useState<string | null>(null);
  const [arrivalNonce, setArrivalNonce] = useState(0);
  const busy = useRef(false);
  const startRef = useRef(onTransitionStart);
  startRef.current = onTransitionStart;

  const navigate = useCallback((id: string, lbl = id) => {
    if (busy.current) return;
    const target = document.getElementById(id);
    if (!target) return;

    busy.current = true;
    setLabel(lbl);
    setActive(true);
    // Fire the cue exactly as the wipe begins to sweep in.
    startRef.current?.();

    // While the screen is covered: scroll, then announce arrival so the
    // section's heading re-decrypts underneath before the wipe lifts.
    window.setTimeout(() => {
      target.scrollIntoView({ behavior: 'auto', block: 'start' });
      setArrival(id);
      setArrivalNonce((n) => n + 1);
      window.setTimeout(() => {
        setActive(false);
        busy.current = false;
      }, HOLD);
    }, HOLD);
  }, []);

  return (
    <Ctx.Provider value={{ active, label, arrival, arrivalNonce, navigate }}>
      {children}
    </Ctx.Provider>
  );
}

export function useTransition() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useTransition must be used inside <TransitionProvider>');
  return ctx;
}

/** Non-throwing variant for components that may render without the provider. */
export function useTransitionSafe() {
  return useContext(Ctx);
}
