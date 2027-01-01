import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';

// Mirrors public/wrapped-shell.js (used by the static Bittle and Playbook pages). Keep the two lists in sync.
const NAV: { label: string; href: string; note: string; external?: boolean }[] = [
  { label: 'Projects', href: '/projects', note: 'Library' },
  { label: 'Experience', href: '/#experience', note: 'Work history' },
  { label: 'Open source', href: '/contributions', note: 'Merged PRs' },
  { label: 'Resume', href: '/Prajval_Arora_Resume.pdf', note: 'PDF', external: true },
  { label: 'Contact', href: '/#connect', note: 'Email' },
  { label: 'Building', href: '/building-stuff', note: 'Making' },
  { label: 'Lab Assistant', href: '/lab-assistant', note: 'Lab' },
  { label: 'AXIS', href: '/axis', note: 'Airspace' },
  { label: 'Get Done', href: '/get-it-done', note: 'Focus' },
  { label: 'Bittle', href: '/projects/bittle', note: 'Robot dog', external: true },
  { label: 'Playbook', href: '/playbook', note: 'Robotics', external: true },
  { label: 'Archive', href: '/v1', note: 'Earlier site' },
];

export const WrappedHeader: React.FC = () => {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    document.body.classList.toggle('wh-lock', open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => { window.removeEventListener('keydown', onKey); document.body.classList.remove('wh-lock'); };
  }, [open]);

  const cur = (href: string) => (href.split('#')[0] === pathname ? 'page' : undefined);
  const item = (n: (typeof NAV)[number], cls: string, children: React.ReactNode) =>
    n.href.startsWith('/#') ? (
      <a key={n.href} href={n.href} className={cls}>{children}</a>
    ) : n.external ? (
      <a key={n.href} href={n.href} className={cls} aria-current={cur(n.href)}>{children}</a>
    ) : (
      <Link key={n.href} to={n.href} className={cls} aria-current={cur(n.href)}>{children}</Link>
    );

  return (
    <header className={`wh${open ? ' wh-open' : ''}`}>
      <div className="wh-in">
        <Link to="/" className="wh-logo">Prajval<i>.</i></Link>
        <nav className="wh-nav" aria-label="Site">
          {NAV.slice(0, 5).map((n) => item(n, '', n.label))}
        </nav>
        <div className="wh-tools">
          <ThemeToggle />
          <button type="button" className="wh-btn wh-burger" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)}>
            <Menu size={18} />
          </button>
        </div>
      </div>
      <div className="wh-scrim" onClick={() => setOpen(false)} />
      <aside className="wh-panel" role="dialog" aria-label="Site menu">
        <div className="wh-panel-top">
          <Link to="/" className="wh-logo">Prajval<i>.</i></Link>
          <button type="button" className="wh-btn" aria-label="Close menu" onClick={() => setOpen(false)}><X size={18} /></button>
        </div>
        {NAV.map((n) => item(n, 'wh-link', <>{n.label}<small>{n.note}</small></>))}
      </aside>
    </header>
  );
};
