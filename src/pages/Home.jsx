import { Link } from 'react-router-dom';
import { services } from '../data/site.js';

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="eyebrow">Technology • Innovation • Excellence</span>
            <h1>Building a smarter <span>digital future.</span></h1>
            <p>Discover technology, IT infrastructure and digital solutions for a connected world.</p>
            <div className="actions"><Link className="btn btn-primary" to="/services">Explore services <span aria-hidden="true">→</span></Link><Link className="btn btn-outline" to="/about">About company</Link></div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="orbit orbit-one" /><div className="orbit orbit-two" />
            <img src="/favicon.svg" alt="" width="144" height="144" />
            <span className="art-label">COMPUTER VISION / 01</span>
          </div>
        </div>
      </section>
      <section className="section container">
        <span className="eyebrow">Explore our focus</span>
        <h2>Technology for a connected world.</h2>
        <div className="card-grid">{services.map(item => <article className="service-card" key={item.title}><span className="card-number">{item.symbol}</span><h3>{item.title}</h3><p>{item.description}</p></article>)}</div>
      </section>
      <section className="section container"><div className="cta"><div><h2>Start a conversation.</h2><p>Explore what comes next for your technology journey.</p></div><Link className="btn btn-primary" to="/contact">Contact us</Link></div></section>
    </>
  );
}
