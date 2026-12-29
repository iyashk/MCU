import { useEffect } from 'react';
import { Route, Routes, useLocation, useNavigate, useNavigationType } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import { DossierDrawer } from './components/DossierDrawer.tsx';
import { Preloader } from './components/Preloader.tsx';
import { Footer, Header } from './components/Shell.tsx';
import { ScrollTrigger, scrollToTop, useGlow, useSmoothScroll } from './lib/motion.ts';
import { patch } from './lib/store.ts';
import { Archive } from './pages/Archive.tsx';
import { Gateway } from './pages/Gateway.tsx';
import { Journey } from './pages/Journey.tsx';
import { Nexus } from './pages/Nexus.tsx';
import { NotFound } from './pages/NotFound.tsx';
import { Settings } from './pages/Settings.tsx';
import { Storyline } from './pages/Storyline.tsx';
import { TimelineCanvas } from './three/TimelineCanvas.tsx';

const TITLES: Record<string, string> = {
  '/': 'Marvelathon: MCU Archive and Watch-Order Command Center',
  '/journey': 'The Journey / Marvelathon',
  '/archive': 'The Archive / Marvelathon',
  '/nexus': 'The Nexus / Marvelathon',
  '/storyline': 'The Storyline / Marvelathon',
  '/settings': 'Command Settings / Marvelathon',
};

/** The first version of the site used #release, #story and #storyline. Those links keep working. */
function useLegacyLinks() {
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();
  useEffect(() => {
    if (pathname !== '/') return;
    if (hash === '#storyline') navigate('/storyline', { replace: true });
    if (hash === '#release' || hash === '#story') {
      patch({ order: hash === '#story' ? 'story' : 'release' });
      navigate('/journey', { replace: true });
    }
  }, [pathname, hash, navigate]);
}

function useRouteEffects() {
  const { pathname, hash, key } = useLocation();
  const type = useNavigationType();
  useEffect(() => {
    document.title = TITLES[pathname] ?? 'Not found / Marvelathon';
    // Back and forward keep the browser's own scroll position.
    if (type !== 'POP') scrollToTop();
    const id = window.setTimeout(() => {
      ScrollTrigger.refresh();
      // React Router gives the very first entry the key "default": a shared link should still reach its section.
      if (hash && (type !== 'POP' || key === 'default')) document.getElementById(hash.slice(1))?.scrollIntoView();
    }, 60);
    return () => window.clearTimeout(id);
    // Only a real page change should move the scroll position, not a dossier opening in the query string.
  }, [pathname]);
}

export function App() {
  const { pathname } = useLocation();
  useSmoothScroll();
  useGlow();
  useLegacyLinks();
  useRouteEffects();

  return (
    <>
      <TimelineCanvas mode={pathname === '/' ? 'lead' : pathname === '/journey' ? 'ride' : 'ambient'} />
      <Header />
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Gateway />} />
          <Route path="/journey" element={<Journey />} />
          <Route path="/archive" element={<Archive />} />
          <Route path="/nexus" element={<Nexus />} />
          <Route path="/storyline" element={<Storyline />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <DossierDrawer />
      <Preloader />
      <Analytics />
    </>
  );
}
