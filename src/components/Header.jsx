import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import Brand from './Brand.jsx';
import { navigation } from '../data/site.js';

export default function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    function onKey(event) { if (event.key === 'Escape') setOpen(false); }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <header className="site-header">
      <div className="topbar"><div className="container topbar-inner">
        <span>Technology &amp; Innovation</span><Link to="/contact">Contact us</Link>
      </div></div>
      <div className="container header-inner">
        <Brand />
        <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
        <nav id="main-navigation" aria-label="Main navigation" className={open ? 'nav nav-open' : 'nav'}>
          {navigation.map(({ label, to }) => (
            <NavLink key={to} to={to} end={to === '/'} onClick={() => setOpen(false)}>{label}</NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
