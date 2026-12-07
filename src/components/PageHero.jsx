import { Link } from 'react-router-dom';

export default function PageHero({ title, description }) {
  return (
    <section className="page-hero">
      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><span aria-hidden="true"> / </span><span>{title}</span></nav>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </section>
  );
}
