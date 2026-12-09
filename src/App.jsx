import React, { useEffect } from "react";
import {
  Link,
  Routes,
  Route,
  useLocation
} from "react-router-dom";

// Components
import Header from "./components/Header";
import Footer from "./components/Footer";

// Pages
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import Solutions from "./pages/Solutions";

// Data
import { services } from "./data/offerings";

const App = () => {

  const { pathname } = useLocation();

  // Scroll to top when route changes
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant"
    });
  }, [pathname]);

  return (
    <>

      {/* Header */}

      <Header key={pathname} />

      {/* Main Content */}

      <main>

        <Routes>

          {/* Home Page */}

          <Route path="/" element={<Home />} />

          {/* About Page */}

          <Route path="/about" element={<About />} />

          {/* Services Page */}

          <Route path="/services" element={<Services />} />

          {/* Dynamic Service Detail Routes */}

          {services.map((service) => (
            <Route
              key={service.path}
              path={service.path}
              element={<Services service={service} />}
            />
          ))}

          {/* Solutions Page */}

          <Route
            path="/solutions"
            element={<Solutions />}
          />

          {/* Contact Page */}

          <Route
            path="/contact"
            element={<Contact />}
          />

          {/* 404 Page */}

          <Route
            path="*"
            element={
              <section className="cv-page cv-not-found">

                <h1>404</h1>

                <h2>Page Not Found</h2>

                <p>
                  The page you are looking for doesn't
                  exist or may have been moved.
                </p>

                <Link to="/">
                  Return to Home
                </Link>

              </section>
            }
          />

        </Routes>

      </main>

      {/* Footer */}

      <Footer />

    </>
  );
};

export default App;