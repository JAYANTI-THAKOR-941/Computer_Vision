import { Link } from 'react-router-dom';
import Brand from './Brand.jsx';
import { site } from '../data/site.js';
import { Icon } from './TechUI.jsx';

const groups=[{title:'Company',items:[['About us','/about'],['Solutions','/solutions'],['Careers','/careers'],['Contact us','/contact']]},{title:'Technology',items:[['Services','/services'],['Products','/products'],['Training','/training'],['Knowledge hub','/blog']]}];

export default function Footer(){return <footer className="site-footer cv-footer"><div className="container footer-grid cv-footer-grid"><div><Brand/><p>Explore computing, connectivity, security and technical learning for a smarter digital future.</p></div>{groups.map(g=><div key={g.title}><h2>{g.title}</h2><div className="footer-links">{g.items.map(([label,to])=><Link key={to} to={to}>{label}</Link>)}</div></div>)}<div><h2>Start a conversation</h2><p>Have a technology requirement?</p><Link to="/contact" className="footer-cta">Prepare an enquiry <Icon name="arrow" size={17}/></Link></div></div><div className="container footer-bottom cv-footer-bottom"><span>© {new Date().getFullYear()} {site.name}. All rights reserved.</span><span>Technology. Innovation. Excellence.</span></div></footer>}
