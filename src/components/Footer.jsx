
import React from "react";
import { Link } from "react-router-dom";

import {
  CodeXml,
  ArrowUpRight,
  ArrowRight,
  ArrowUp,
  Mail,
  ExternalLink
} from "lucide-react";

import "./Footer.css";

const companyLinks = [
  { name: "About Us", path: "/about" },
  { name: "Our Services", path: "/services" },
  { name: "Solutions", path: "/solutions" },
  { name: "Projects", path: "/projects" },
  { name: "Contact Us", path: "/contact" }
];

const serviceLinks = [
  { name: "Web Development", path: "/services/web-development" },
  { name: "App Development", path: "/services/app-development" },
  { name: "Cyber Security", path: "/services/cyber-security" },
  { name: "Cloud Solutions", path: "/services/cloud-solutions" },
  { name: "AI & Automation", path: "/services/ai-automation" },
  { name: "IT Infrastructure", path: "/services/it-infrastructure" }
];

// Add official company social media URLs.
const socialLinks = [
  { name: "Facebook", url: "" },
  { name: "Instagram", url: "" },
  { name: "LinkedIn", url: "" },
  { name: "GitHub", url: "" }
];

const year = new Date().getFullYear();

const Footer = () => {

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? "auto" : "smooth"
    });
  };

  return (
    <footer className="cv-footer">

      <div className="cv-footer-container">

        {/* CTA Section */}
        <div className="cv-footer-cta">

          <div className="cv-footer-cta-content">

            <div className="cv-footer-eyebrow">
              <span></span>
              LET'S CREATE SOMETHING AMAZING
            </div>

            <h2>
              Your vision. <span>Our expertise.</span>
            </h2>

            <p>
              Building innovative solutions for a smarter
              digital future.
            </p>

          </div>

          <Link to="/contact" className="cv-footer-cta-btn">
            Start a Project
            <ArrowUpRight size={19} />
          </Link>

        </div>

        {/* Main Footer Grid */}
        <div className="cv-footer-grid">

          {/* Brand Column */}
          <div className="cv-footer-brand">

            <Link to="/" className="cv-footer-logo">

              <div className="cv-footer-logo-icon">
                <CodeXml size={28} strokeWidth={2.2} />
              </div>

              <div className="cv-footer-logo-content">

                <div className="cv-footer-logo-name">
                  Computer<span>Vision</span>
                </div>

                <div className="cv-footer-logo-tagline">
                  INNOVATE. DEVELOP. TRANSFORM.
                </div>

              </div>

            </Link>

            <p className="cv-footer-description">
              Your trusted technology partner for innovative
              software, secure IT infrastructure, and scalable
              digital transformation solutions.
            </p>

            <div className="cv-footer-brand-message">
              <span className="cv-footer-status-dot"></span>
              Let's build the future together.
            </div>

            {/* Social Media Links */}
            {socialLinks.some((item) => item.url) && (
              <div className="cv-footer-socials">

                {socialLinks
                  .filter((item) => item.url)
                  .map((item) => (
                    <a
                      key={item.name}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.name}
                      title={item.name}
                    >
                      <ExternalLink size={18} strokeWidth={1.8} />
                    </a>
                  ))}

              </div>
            )}

          </div>

          {/* Company Column */}
          <div className="cv-footer-column">

            <h3>Company</h3>

            <ul className="cv-footer-links">

              {companyLinks.map((item) => (
                <li key={item.path}>

                  <Link to={item.path}>
                    <span>{item.name}</span>
                    <ArrowUpRight size={13} />
                  </Link>

                </li>
              ))}

            </ul>

          </div>

          {/* Services Column */}
          <div className="cv-footer-column">

            <h3>Our Services</h3>

            <ul className="cv-footer-links">

              {serviceLinks.map((item) => (
                <li key={item.path}>

                  <Link to={item.path}>
                    <span>{item.name}</span>
                    <ArrowUpRight size={13} />
                  </Link>

                </li>
              ))}

            </ul>

          </div>

          {/* Contact Column */}
          <div className="cv-footer-column cv-footer-contact">

            <h3>Get in Touch</h3>

            <p>
              Have a business idea or need a technology
              solution? Connect with our team.
            </p>

            <Link
              to="/contact"
              className="cv-footer-contact-card"
            >

              <div className="cv-footer-contact-icon">
                <Mail size={21} strokeWidth={1.8} />
              </div>

              <div className="cv-footer-contact-info">
                <small>Let's connect</small>
                <strong>Contact Our Team</strong>
              </div>

              <ArrowUpRight
                size={16}
                className="cv-footer-contact-arrow"
              />

            </Link>

            <Link
              to="/services"
              className="cv-footer-explore"
            >
              Explore our expertise
              <ArrowRight size={15} />
            </Link>

          </div>

        </div>

      </div>

      {/* Bottom Footer */}
      <div className="cv-footer-bottom">

        <div className="cv-footer-container cv-footer-bottom-inner">

          <p className="cv-footer-copyright">
            © {year} <strong>Computer Vision.</strong>{" "}
            All rights reserved.
          </p>

          <div className="cv-footer-legal">

            <Link to="/privacy-policy">
              Privacy Policy
            </Link>

            <span className="cv-footer-divider"></span>

            <Link to="/terms-and-conditions">
              Terms of Service
            </Link>

          </div>

          <button
            type="button"
            className="cv-footer-scroll"
            onClick={scrollToTop}
            aria-label="Back to top"
            title="Back to top"
          >
            <ArrowUp size={19} />
          </button>

        </div>

      </div>

    </footer>
  );
};

export default Footer;
