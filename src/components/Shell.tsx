import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Archive, BookOpen, Compass, Network, Route, Search, UserRound } from 'lucide-react';
import { useStore } from '../lib/store.ts';
import { SearchPalette } from './SearchPalette.tsx';
import { ICON, ShieldSwitch } from './ui.tsx';

const NAV = [
  { to: '/', label: 'Gateway', Icon: Compass },
  { to: '/journey', label: 'Journey', Icon: Route },
  { to: '/archive', label: 'Archive', Icon: Archive },
  { to: '/nexus', label: 'Nexus', Icon: Network },
  { to: '/storyline', label: 'Storyline', Icon: BookOpen },
];

function Mark() {
  return (
    <svg viewBox="0 0 32 32" className="brand-mark" aria-hidden="true">
      <path d="M2 16 H30" />
      <path d="M11 16 C16 16 17 6 25 5" />
      <path d="M15 16 C20 16 21 26 28 27" />
      <circle cx="11" cy="16" r="2.6" />
    </svg>
  );
}

export function Header() {
  const { codename } = useStore();
  const [searching, setSearching] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = e.target instanceof Element && e.target.closest('input, textarea, dialog');
      if ((e.key === '/' && !typing) || (e.key.toLowerCase() === 'k' && (e.metaKey || e.ctrlKey))) {
        e.preventDefault();
        setSearching(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="top">
        <Link to="/" className="brand" aria-label="Marvelathon, home">
          <Mark />
          <span>Marvelathon</span>
        </Link>
        <nav className="top-nav" aria-label="Main">
          {NAV.map(({ to, label }) => (
            <NavLink key={to} to={to} end={to === '/'}>
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="top-tools">
          <button type="button" className="tool" onClick={() => setSearching(true)} aria-label="Search the archive">
            <Search {...ICON} />
            <kbd>/</kbd>
          </button>
          <ShieldSwitch />
          <NavLink to="/settings" className="tool agent" aria-label="Command settings">
            <UserRound {...ICON} />
            <span>{codename || 'Set codename'}</span>
          </NavLink>
        </div>
      </header>
      <nav className="tabbar" aria-label="Main">
        {NAV.map(({ to, label, Icon }) => (
          <NavLink key={to} to={to} end={to === '/'}>
            <Icon size={19} strokeWidth={1.5} />
            {label}
          </NavLink>
        ))}
      </nav>
      <SearchPalette open={searching} onClose={() => setSearching(false)} />
    </>
  );
}

export function Footer() {
  return (
    <footer className="foot">
      <p>
        Unofficial fan project, not affiliated with Marvel or Disney. Your progress stays in this browser. Posters come from
        Wikipedia.
      </p>
      <Link to="/settings#sources">Sources and method</Link>
    </footer>
  );
}
