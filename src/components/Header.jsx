import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import Brand from './Brand.jsx';
import { navigation } from '../data/site.js';
import { Icon } from './TechUI.jsx';

export default function Header(){
 const [open,setOpen]=useState(false);const {pathname}=useLocation();
 useEffect(()=>{setOpen(false)},[pathname]);
 useEffect(()=>{const onKey=e=>{if(e.key==='Escape')setOpen(false)};window.addEventListener('keydown',onKey);return()=>window.removeEventListener('keydown',onKey)},[]);
 return <header className="site-header cv-header"><div className="topbar"><div className="container topbar-inner"><span><span className="status-dot"/>Technology &amp; Innovation</span><div className="topbar-links"><Link to="/blog">Knowledge hub</Link><Link to="/careers">Careers</Link><Link to="/contact">Contact us</Link></div></div></div><div className="container header-inner"><Brand/><button className="menu-toggle" type="button" aria-expanded={open} aria-controls="main-navigation" onClick={()=>setOpen(p=>!p)}><span aria-hidden="true">{open?'✕':'☰'}</span> {open?'Close':'Menu'}</button><nav id="main-navigation" aria-label="Main navigation" className={open?'nav nav-open':'nav'}>{navigation.filter(n=>n.to!='/contact'&&n.to!='/careers'&&n.to!='/blog').map(({label,to})=><NavLink key={to} to={to} end={to==='/'} onClick={()=>setOpen(false)}>{label}</NavLink>)}<NavLink to="/careers" onClick={()=>setOpen(false)}>Careers</NavLink><NavLink to="/blog" onClick={()=>setOpen(false)}>Blog</NavLink><NavLink to="/contact" className="header-cta" onClick={()=>setOpen(false)}>Get in touch <Icon name="arrow" size={15}/></NavLink></nav></div></header>
}
