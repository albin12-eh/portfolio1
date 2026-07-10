import { useState } from 'react';
import { TransitionProvider } from './components/TransitionProvider';
import TransitionOverlay from './components/TransitionOverlay';
import Loader from './components/Loader';
import ConstellationBackground from './components/ConstellationBackground';
import Overlays from './components/Overlays';
import Cursor from './components/Cursor';
import ScrollProgress from './components/ScrollProgress';
import Nav from './components/Nav';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Work from './sections/Work';
import Path from './sections/Path';
import Contact from './sections/Contact';
import Footer from './components/Footer';
import { useSoundPref } from './hooks/useSoundPref';
import { useThemePref } from './hooks/useThemePref';
import { useTransitionSound } from './hooks/useTransitionSound';

export default function App() {
  // `booted` flips to true when the loader finishes, gating hero animations.
  const [booted, setBooted] = useState(false);

  // Interface sound: off by default, persisted, synthesized (no audio files).
  const { muted, toggle } = useSoundPref();
  const { theme, toggle: toggleTheme } = useThemePref();
  const playCue = useTransitionSound(muted);

  return (
    <TransitionProvider onTransitionStart={playCue}>
      <ConstellationBackground />
      <Overlays />
      <Cursor />
      <ScrollProgress />
      <TransitionOverlay />

      <Loader onDone={() => setBooted(true)} />

      <Nav
        muted={muted}
        onToggleSound={toggle}
        theme={theme}
        onToggleTheme={() => {
          toggleTheme();
          playCue();
        }}
        playCue={playCue}
      />

      <main id="top">
        <Hero booted={booted} />
        <About />
        <Skills />
        <Work />
        <Path />
        <Contact />
        <Footer />
      </main>
    </TransitionProvider>
  );
}
