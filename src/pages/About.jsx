import { Link } from "react-router-dom";

export default function About() {
  return (
    <section className="cv-page">
      <h1>About Computer Vision</h1>
      <p>
        Computer Vision helps businesses build websites and applications, secure
        their networks, and manage the infrastructure their teams rely on.
      </p>
      <Link to="/services">Explore our services</Link>
    </section>
  );
}
