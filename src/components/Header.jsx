import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import Brand from './Brand.jsx';
import { Icon } from './TechUI.jsx';
import '../styles/header.css';

const groups = [
  { id: 'technology', label: 'Technology', items: [
    { to: '/services', label: 'IT Services', description: 'Infrastructure, security and support', icon: 'settings' },
    { to: '/products', label: 'Products', description: 'Computing and network equipment', icon: 'monitor' },
    { to: '/solutions', label: 'Business Solutions', description: 'Technology for different industries', icon: 'layers' },
  ] },
  { id: 'resources', label: 'Resources', items: [
    { to: '/training', label: 'Technical Training', description: 'Explore practical learning pathways', icon: 'book' },
    { to: '/blog', label: 'Knowledge Hub', description: 'Technology articles and insights', icon: 'code' },
  ] },
];

function Chevron() {
  return <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>;
}

export default function Header() {
  const { pathname, search, hash } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expanded, setExpanded] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef(null);
  const toggleRef = useRef(null);
  const groupRefs = useRef({});

  const close = () => { setMobileOpen(false); setExpanded(null); };

  useEffect(() => { close(); }, [pathname, search, hash]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onPointer = event => {
      if (!headerRef.current?.contains(event.target)) close();
    };
    document.addEventListener('pointerdown', onPointer);
    return () => document.removeEventListener('pointerdown', onPointer);
  }, []);

  useEffect(() => {
    const media = window.matchMedia('(max-width: 1050px)');
    const onChange = () => close();
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  function onKeyDown(event) {
    if (event.key !== 'Escape') return;
    if (expanded) {
      setExpanded(null);
      groupRefs.current[expanded]?.focus();
    } else if (mobileOpen) {
      setMobileOpen(false);
      toggleRef.current?.focus();
    } else return;
    event.stopPropagation();
  }

  function renderGroup(group) {
    const isOpen = expanded === group.id;
    const isActive = group.items.some(item => pathname === item.to);
    return (
      <div className="mh-group" key={group.id}>
        <button ref={el => { groupRefs.current[group.id] = el; }}
          type="button" className={'mh-nav-link mh-dropdown-trigger' + (isActive ? ' mh-active' : '')}
          aria-expanded={isOpen} aria-controls={'mh-panel-' + group.id}
          onClick={() => setExpanded(isOpen ? null : group.id)}>
          {group.label}<Chevron/>
        </button>
        <div id={'mh-panel-' + group.id} className="mh-dropdown" hidden={!isOpen}>
          <p className="mh-dropdown-label">{group.label} / Explore</p>
          {group.items.map(item => (
            <NavLink to={item.to} key={item.to} className="mh-drop-link" onClick={close}>
              <span className="mh-drop-icon"><Icon name={item.icon} size={21}/></span>
              <span className="mh-drop-copy"><strong>{item.label}</strong><small>{item.description}</small></span>
              <Icon name="arrow" size={16}/>
            </NavLink>
          ))}
        </div>
      </div>
    );
  }

  return (
    <header ref={headerRef} onKeyDown={onKeyDown}
      className={'modern-header' + (scrolled ? ' mh-scrolled' : '')}
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) close(); }}>
      <a href="#main-content" className="mh-skip">Skip to content</a>
      <div className="mh-topbar">
        <div className="container mh-top-inner">
          <span className="mh-top-message"><span className="mh-signal" aria-hidden="true"/> Technology. Innovation. Excellence.</span>
          <div className="mh-top-links">
            <Link to="/training" onClick={close}>Training</Link>
            <Link to="/blog" onClick={close}>Knowledge Hub</Link>
            <Link to="/contact" onClick={close}><Icon name="mail" size={14}/> Contact Us</Link>
          </div>
        </div>
      </div>
      <div className="container mh-main">
        <div className="mh-brand"><Brand/></div>
        <button ref={toggleRef} type="button" className="mh-mobile-toggle"
          aria-expanded={mobileOpen} aria-controls="mh-navigation"
          aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
          onClick={() => { setMobileOpen(!mobileOpen); setExpanded(null); }}>
          <span className={'mh-menu-icon' + (mobileOpen ? ' is-open' : '')} aria-hidden="true"><span/><span/><span/></span>
        </button>
        <nav id="mh-navigation" aria-label="Main navigation" className={'mh-nav' + (mobileOpen ? ' mh-mobile-open' : '')}>
          <div className="mh-nav-center">
            <NavLink end to="/" className="mh-nav-link" onClick={close}>Home</NavLink>
            <NavLink to="/about" className="mh-nav-link" onClick={close}>About Us</NavLink>
            {groups.map(renderGroup)}
            <NavLink to="/careers" className="mh-nav-link" onClick={close}>Careers</NavLink>
          </div>
          <div className="mh-nav-end">
            <Link className="mh-contact-button" to="/contact" onClick={close}>Get in touch <span><Icon name="arrow" size={17}/></span></Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
