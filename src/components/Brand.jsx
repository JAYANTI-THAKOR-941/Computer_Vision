import { Link } from 'react-router-dom';
import { site } from '../data/site.js';

export default function Brand() {
  return (
    <Link className="brand" to="/" aria-label={site.name + ' home'}>
      <img src="/favicon.svg" alt="" width="44" height="44" />
      <span>COMPUTER <strong>VISION</strong><small>{site.tagline}</small></span>
    </Link>
  );
}
