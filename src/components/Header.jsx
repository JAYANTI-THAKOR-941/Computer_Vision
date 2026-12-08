
import React, { useState, useEffect, useRef } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

import {
  CodeXml,
  ArrowUpRight,
  ChevronDown,
  Menu,
  X,
  Mail,
  Globe2,
  Monitor,
  Smartphone,
  ShieldCheck,
  Cloud,
  BrainCircuit,
  Network,
  ArrowRight,
  Sparkles
} from "lucide-react";

import "./Header.css";

const services = [
  {
    title: "Web Development",
    description: "Modern and scalable websites",
    icon: Monitor,
    path: "/services/web-development"
  },
  {
    title: "App Development",
    description: "Powerful mobile applications",
    icon: Smartphone,
    path: "/services/app-development"
  },
  {
    title: "Cyber Security",
    description: "Protect your digital infrastructure",
    icon: ShieldCheck,
    path: "/services/cyber-security"
  },
  {
    title: "Cloud Solutions",
    description: "Reliable cloud infrastructure",
    icon: Cloud,
    path: "/services/cloud-solutions"
  },
  {
    title: "AI & Automation",
    description: "Intelligent business solutions",
    icon: BrainCircuit,
    path: "/services/ai-automation"
  },
  {
    title: "IT Infrastructure",
    description: "Enterprise networking solutions",
    icon: Network,
    path: "/services/it-infrastructure"
  }
];

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const dropdownRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    const handleOutsideClick = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setServicesOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setServicesOpen(false);
      }
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);
    document.addEventListener("pointerdown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("pointerdown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <header className={`cv-header ${scrolled ? "cv-scrolled" : ""}`}>

      {/* Topbar */}
      <div className="cv-topbar">
        <div className="cv-container cv-topbar-inner">

          <div className="cv-topbar-left">
            <Globe2 size={15} />
            <span>Innovative IT & Digital Solutions</span>
          </div>

          <div className="cv-topbar-right">

            <Link to="/contact" className="cv-topbar-link">
              <Mail size={14} />
              Contact Us
            </Link>

            <span className="cv-topbar-divider"></span>

            <Link to="/contact" className="cv-topbar-link">
              Let's Work Together
              <ArrowUpRight size={15} />
            </Link>

          </div>

        </div>
      </div>

      {/* Main Header */}
      <div className="cv-main-header">

        <div className="cv-container cv-header-inner">

          {/* Logo */}
          <Link to="/" className="cv-logo">

            <div className="cv-logo-icon">
              <CodeXml size={29} strokeWidth={2.2} />
            </div>

            <div className="cv-logo-content">

              <div className="cv-logo-name">
                Computer<span>Vision</span>
              </div>

              <div className="cv-logo-tagline">
                INNOVATE. DEVELOP. TRANSFORM.
              </div>

            </div>

          </Link>

          {/* Navigation */}
          <nav
            id="cv-main-navigation"
            aria-label="Main navigation"
            className={`cv-nav ${menuOpen ? "cv-nav-open" : ""}`}
          >

            <NavLink to="/" end className="cv-nav-link">
              Home
            </NavLink>

            <NavLink to="/about" className="cv-nav-link">
              About
            </NavLink>

            {/* Services Dropdown */}
            <div className="cv-dropdown" ref={dropdownRef}>

              <button
                type="button"
                className={`cv-nav-link cv-dropdown-trigger ${
                  location.pathname.startsWith("/services")
                    ? "active"
                    : ""
                }`}
                onClick={() => setServicesOpen(!servicesOpen)}
                aria-expanded={servicesOpen}
                aria-controls="cv-services-menu"
              >
                Services

                <ChevronDown
                  size={15}
                  className={servicesOpen ? "cv-rotate" : ""}
                />

              </button>

              {servicesOpen && (
                <div
                  className="cv-mega-menu"
                  id="cv-services-menu"
                >

                  <div className="cv-mega-intro">

                    <div className="cv-mega-badge">
                      <Sparkles size={14} />
                      OUR EXPERTISE
                    </div>

                    <h3>
                      Technology built for
                      <span> your business.</span>
                    </h3>

                    <p>
                      Discover innovative IT solutions designed
                      to help your business grow and succeed.
                    </p>

                    <Link to="/services" className="cv-view-services">
                      All Services
                      <ArrowRight size={16} />
                    </Link>

                  </div>

                  <div className="cv-service-grid">

                    {services.map((service) => {
                      const Icon = service.icon;

                      return (
                        <Link
                          key={service.path}
                          to={service.path}
                          className="cv-service-item"
                        >

                          <div className="cv-service-icon">
                            <Icon size={22} strokeWidth={1.8} />
                          </div>

                          <div className="cv-service-content">
                            <h4>{service.title}</h4>
                            <p>{service.description}</p>
                          </div>

                          <ArrowUpRight
                            size={15}
                            className="cv-service-arrow"
                          />

                        </Link>
                      );
                    })}

                  </div>

                </div>
              )}

            </div>

            <NavLink to="/solutions" className="cv-nav-link">
              Solutions
            </NavLink>

            <NavLink to="/projects" className="cv-nav-link">
              Projects
            </NavLink>

            <NavLink to="/contact" className="cv-nav-link">
              Contact
            </NavLink>

            {/* Mobile CTA */}
            <Link to="/contact" className="cv-quote-btn cv-mobile-cta">
              Get a Quote
              <ArrowUpRight size={18} />
            </Link>

          </nav>

          {/* Desktop Actions */}
          <div className="cv-header-actions">

            <Link to="/contact" className="cv-quote-btn">
              Get a Quote
              <ArrowUpRight size={18} />
            </Link>

          </div>

          {/* Mobile Menu */}
          <button
            type="button"
            className="cv-menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-controls="cv-main-navigation"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {menuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>

        </div>

      </div>

    </header>
  );
};

export default Header;
