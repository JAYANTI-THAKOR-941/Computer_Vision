import { Link } from 'react-router-dom';
import Brand from './Brand.jsx';
import { navigation, site } from '../data/site.js';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div><Brand /><p>A corporate technology website focused on innovation and digital possibilities.</p></div>
        <div><h2>Explore</h2><div className="footer-links">{navigation.slice(1, 5).map(({ label, to }) => <Link key={to} to={to}>{label}</Link>)}</div></div>
        <div><h2>Company</h2><div className="footer-links">{navigation.slice(5).map(({ label, to }) => <Link key={to} to={to}>{label}</Link>)}</div></div>
      </div>
      <div className="container footer-bottom">© {new Date().getFullYear()} {site.name}. All rights reserved.</div>
    </footer>
  );
}
