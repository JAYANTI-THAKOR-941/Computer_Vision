import { Link } from 'react-router-dom';
import { Icon } from '../components/TechUI.jsx';
export default function NotFound(){return <section className="container section not-found"><span className="error-number">404</span><h1>This page is not connected.</h1><p>The address may have changed or the page may no longer exist.</p><div className="actions"><Link className="btn btn-primary" to="/">Back to homepage <Icon name="arrow" size={18}/></Link><Link className="btn btn-outline" to="/contact">Contact page</Link></div></section>}
