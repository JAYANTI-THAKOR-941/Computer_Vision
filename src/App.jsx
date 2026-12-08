import React from "react";
import { Link, Routes, Route, useLocation } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import { services, solutions } from "./data/offerings";

const App = () => {
  const { pathname } = useLocation();

  return (
    <>
      <Header key={pathname} />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          {services.map((service) => (
            <Route key={service.path} path={service.path} element={<Services service={service} />} />
          ))}
          <Route path="/solutions" element={
            <section className="cv-page">
              <h1>Business solutions</h1>
              {solutions.map((solution) => (
                <article key={solution.title}>
                  <h2>{solution.title}</h2>
                  <p>{solution.description}</p>
                </article>
              ))}
              <Link to="/contact">Discuss your requirements</Link>
            </section>
          } />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={
            <section className="cv-page">
              <h1>Page not found</h1>
              <Link to="/">Return to the home page</Link>
            </section>
          } />
        </Routes>
      </main>

      <Footer />
    </>
  );
};

export default App;
