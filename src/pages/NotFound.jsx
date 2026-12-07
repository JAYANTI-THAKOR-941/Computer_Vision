import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';

export default function NotFound() {
  return <><PageHero title="Page not found" description="The requested page does not exist." /><section className="container section"><Link className="btn btn-primary" to="/">Back to home</Link></section></>;
}
