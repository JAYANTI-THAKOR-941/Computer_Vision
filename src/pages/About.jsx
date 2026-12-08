
import React from "react";
import { Link } from "react-router-dom";

import {
  ArrowUpRight,
  ArrowRight,
  ChevronRight,
  Target,
  Eye,
  Lightbulb,
  ShieldCheck,
  Award,
  Users,
  CodeXml,
  Handshake,
  Globe2,
  CheckCircle2,
  Layers,
  Headset,
  Zap,
  BrainCircuit,
  Network
} from "lucide-react";

import "./About.css";

/* =====================================
   ONLINE IMAGES
===================================== */

const images = {
  hero: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1920&q=90",

  story: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=85",

  workspace: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1000&q=85",

  technology: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1000&q=85",

  development: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=85",

  approach: "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1200&q=85"
};

/* =====================================
   BRAND PRINCIPLES
===================================== */

const principles = [
  {
    icon: CodeXml,
    title: "Innovation Driven",
    description: "Technology with purpose"
  },
  {
    icon: ShieldCheck,
    title: "Security Focused",
    description: "Built around reliability"
  },
  {
    icon: Handshake,
    title: "Client Centric",
    description: "Your goals come first"
  }
];

/* =====================================
   CORE VALUES
===================================== */

const values = [
  {
    number: "01",
    icon: Lightbulb,
    title: "Innovation",
    description:
      "We embrace new ideas and emerging technologies to create meaningful solutions for modern business challenges."
  },
  {
    number: "02",
    icon: ShieldCheck,
    title: "Integrity",
    description:
      "We believe in transparency, responsible technology practices and honest business relationships."
  },
  {
    number: "03",
    icon: Award,
    title: "Excellence",
    description:
      "We focus on quality, thoughtful design and continuous improvement in every technology solution."
  },
  {
    number: "04",
    icon: Users,
    title: "Collaboration",
    description:
      "We work together with clients and technology teams to achieve shared business objectives."
  }
];

/* =====================================
   OUR CAPABILITIES
===================================== */

const capabilities = [
  {
    icon: CodeXml,
    title: "Software Engineering",
    description:
      "Modern web applications and custom software solutions."
  },
  {
    icon: ShieldCheck,
    title: "Digital Security",
    description:
      "Security-focused systems and reliable digital infrastructure."
  },
  {
    icon: BrainCircuit,
    title: "Intelligent Automation",
    description:
      "AI-powered solutions and smarter business workflows."
  },
  {
    icon: Network,
    title: "IT Infrastructure",
    description:
      "Scalable networks, systems and cloud technologies."
  }
];

/* =====================================
   WHY CHOOSE US
===================================== */

const advantages = [
  {
    icon: Target,
    title: "Business-Oriented Approach",
    description:
      "We focus on understanding your business objectives before recommending technology."
  },
  {
    icon: Layers,
    title: "Scalable Solutions",
    description:
      "Flexible technology architecture designed to support future requirements."
  },
  {
    icon: Zap,
    title: "Modern Technologies",
    description:
      "Suitable development tools and frameworks for efficient digital solutions."
  },
  {
    icon: Headset,
    title: "Long-Term Partnership",
    description:
      "Technology guidance and support aligned with your project requirements."
  }
];

/* =====================================
   GALLERY
===================================== */

const gallery = [
  {
    image: images.workspace,
    title: "Connected Workspaces",
    category: "COLLABORATION",
    alt: "Contemporary corporate office interior"
  },
  {
    image: images.technology,
    title: "Technology & Innovation",
    category: "INNOVATION",
    alt: "Technology team collaborating on a project"
  },
  {
    image: images.development,
    title: "Building Digital Experiences",
    category: "DEVELOPMENT",
    alt: "Professionals working with digital technology"
  }
];

/* =====================================
   ABOUT COMPONENT
===================================== */

const About = () => {
  return (
    <div className="cva-page">

      {/* ==============================
          HERO SECTION
      =============================== */}

      <section className="cva-hero">

        <div className="cva-hero-pattern"></div>

        <div className="cva-container">

          <nav
            className="cva-breadcrumb"
            aria-label="Breadcrumb"
          >
            <Link to="/">Home</Link>

            <ChevronRight size={15} />

            <span aria-current="page">
              About Us
            </span>
          </nav>

          <div className="cva-hero-heading">

            <div>

              <div className="cva-label">
                <span></span>
                WHO WE ARE
              </div>

              <h1>
                Building technology.
                <span>Creating possibilities.</span>
              </h1>

            </div>

            <div className="cva-hero-description">

              <p>
                We bring ideas, innovation and technology
                together to create meaningful digital
                solutions for businesses.
              </p>

              <Link
                to="/services"
                className="cva-text-link"
              >
                Discover Our Expertise
                <ArrowUpRight size={19} />
              </Link>

            </div>

          </div>

          {/* Full Width Hero Image */}

          <div className="cva-hero-image">

            <img
              src={images.hero}
              alt="Modern corporate technology workspace"
              fetchPriority="high"
              decoding="async"
            />

            <div className="cva-hero-overlay"></div>

            <div className="cva-image-caption">

              <Globe2 size={29} />

              <div>
                <strong>Computer Vision</strong>
                <span>INNOVATE. DEVELOP. TRANSFORM.</span>
              </div>

            </div>

            <div className="cva-image-index">
              ESTABLISHING DIGITAL POSSIBILITIES
            </div>

          </div>

          {/* Company Principles */}

          <div className="cva-principles">

            {principles.map((item) => {

              const Icon = item.icon;

              return (
                <div
                  className="cva-principle"
                  key={item.title}
                >

                  <div className="cva-principle-icon">
                    <Icon size={27} strokeWidth={1.8} />
                  </div>

                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>

                </div>
              );
            })}

          </div>

        </div>

      </section>

      {/* ==============================
          OUR STORY
      =============================== */}

      <section className="cva-section cva-story-section">

        <div className="cva-container cva-story-grid">

          <div className="cva-story-visual">

            <div className="cva-story-image">

              <img
                src={images.story}
                alt="Technology professionals collaborating"
                loading="lazy"
                decoding="async"
              />

            </div>

            <div className="cva-story-decoration"></div>

            <div className="cva-story-badge">

              <div className="cva-story-badge-icon">
                <Lightbulb size={29} />
              </div>

              <div>
                <strong>Innovation with Purpose</strong>
                <small>Creating meaningful solutions.</small>
              </div>

            </div>

          </div>

          <div className="cva-story-content">

            <div className="cva-label">
              <span></span>
              OUR STORY
            </div>

            <h2>
              More than an IT company.
              <span>Your digital growth partner.</span>
            </h2>

            <p>
              Computer Vision is a technology solutions
              company focused on helping businesses navigate
              the evolving digital landscape.
            </p>

            <p>
              Our approach combines software development,
              cyber security, intelligent automation and
              IT infrastructure to address real-world
              business requirements.
            </p>

            <p>
              We believe technology should not simply
              support a business. It should help businesses
              innovate, operate efficiently and prepare
              for future opportunities.
            </p>

            <div className="cva-story-checks">

              {[
                "Business-focused digital solutions",
                "Modern software development practices",
                "Secure and scalable IT infrastructure",
                "Collaborative technology partnerships"
              ].map((item) => (

                <div key={item}>
                  <CheckCircle2 size={19} />
                  <span>{item}</span>
                </div>

              ))}

            </div>

            <Link
              to="/contact"
              className="cva-primary-btn"
            >
              Connect With Us
              <ArrowUpRight size={19} />
            </Link>

          </div>

        </div>

      </section>

      {/* ==============================
          MISSION AND VISION
      =============================== */}

      <section className="cva-section cva-purpose-section">

        <div className="cva-container">

          <div className="cva-center-heading">

            <div className="cva-label">
              <span></span>
              OUR PURPOSE
            </div>

            <h2>
              A clear mission.
              <span> A bold vision.</span>
            </h2>

            <p>
              The principles that guide our technology,
              decisions and relationships.
            </p>

          </div>

          <div className="cva-purpose-grid">

            {/* Mission */}

            <article className="cva-purpose-card cva-mission">

              <div className="cva-purpose-top">

                <div className="cva-purpose-icon">
                  <Target size={39} strokeWidth={1.6} />
                </div>

                <span>01 / PURPOSE</span>

              </div>

              <h3>Our Mission</h3>

              <p>
                To empower businesses with innovative,
                reliable and secure technology solutions
                that simplify operations, enhance digital
                experiences and support sustainable growth.
              </p>

              <div className="cva-purpose-tags">
                <span>Innovation</span>
                <span>Reliability</span>
                <span>Growth</span>
              </div>

              <Target
                size={220}
                strokeWidth={0.6}
                className="cva-purpose-watermark"
              />

            </article>

            {/* Vision */}

            <article className="cva-purpose-card cva-vision">

              <div className="cva-purpose-top">

                <div className="cva-purpose-icon">
                  <Eye size={39} strokeWidth={1.6} />
                </div>

                <span>02 / FUTURE</span>

              </div>

              <h3>Our Vision</h3>

              <p>
                To become a trusted technology partner
                recognized for meaningful innovation,
                responsible digital transformation and
                solutions that create long-term business value.
              </p>

              <div className="cva-purpose-tags">
                <span>Technology</span>
                <span>Trust</span>
                <span>Future</span>
              </div>

              <Eye
                size={220}
                strokeWidth={0.6}
                className="cva-purpose-watermark"
              />

            </article>

          </div>

        </div>

      </section>

      {/* ==============================
          CORE VALUES
      =============================== */}

      <section className="cva-section cva-values-section">

        <div className="cva-container">

          <div className="cva-section-heading">

            <div>

              <div className="cva-label">
                <span></span>
                OUR CORE VALUES
              </div>

              <h2>
                What defines us.
                <span> What drives us.</span>
              </h2>

            </div>

            <p>
              Our values shape the way we work, build
              technology and develop relationships
              with businesses.
            </p>

          </div>

          <div className="cva-values-grid">

            {values.map((value) => {

              const Icon = value.icon;

              return (
                <article
                  className="cva-value-card"
                  key={value.number}
                >

                  <div className="cva-value-top">

                    <div className="cva-value-icon">
                      <Icon size={30} strokeWidth={1.7} />
                    </div>

                    <span>{value.number}</span>

                  </div>

                  <h3>{value.title}</h3>

                  <p>{value.description}</p>

                  <div className="cva-value-line"></div>

                </article>
              );
            })}

          </div>

        </div>

      </section>

      {/* ==============================
          TECHNOLOGY CAPABILITIES
      =============================== */}

      <section className="cva-section cva-capabilities-section">

        <div className="cva-container cva-capabilities-grid">

          <div className="cva-capabilities-intro">

            <div className="cva-label">
              <span></span>
              OUR CAPABILITIES
            </div>

            <h2>
              Expertise across
              <span>the digital landscape.</span>
            </h2>

            <p>
              We bring together multiple technology
              disciplines to help businesses build,
              secure and modernize their digital systems.
            </p>

            <Link
              to="/services"
              className="cva-primary-btn"
            >
              Explore All Services
              <ArrowUpRight size={19} />
            </Link>

          </div>

          <div className="cva-capabilities-list">

            {capabilities.map((item, index) => {

              const Icon = item.icon;

              return (
                <article
                  className="cva-capability-item"
                  key={item.title}
                >

                  <div className="cva-capability-number">
                    0{index + 1}
                  </div>

                  <div className="cva-capability-icon">
                    <Icon size={29} strokeWidth={1.7} />
                  </div>

                  <div className="cva-capability-content">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>

                  <ArrowUpRight
                    size={20}
                    className="cva-capability-arrow"
                  />

                </article>
              );
            })}

          </div>

        </div>

      </section>

      {/* ==============================
          TECHNOLOGY CULTURE
      =============================== */}

      <section className="cva-section cva-culture-section">

        <div className="cva-container">

          <div className="cva-center-heading">

            <div className="cva-label">
              <span></span>
              OUR TECHNOLOGY CULTURE
            </div>

            <h2>
              Technology. People.
              <span> Progress.</span>
            </h2>

            <p>
              A culture centered around creativity,
              collaboration and continuous innovation.
            </p>

          </div>

          <div className="cva-gallery-grid">

            {gallery.map((item) => (

              <article
                className="cva-gallery-card"
                key={item.title}
              >

                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                />

                <div className="cva-gallery-overlay"></div>

                <div className="cva-gallery-content">

                  <small>{item.category}</small>

                  <h3>{item.title}</h3>

                </div>

              </article>

            ))}

          </div>

        </div>

      </section>

      {/* ==============================
          WHY COMPUTER VISION
      =============================== */}

      <section className="cva-section cva-why-section">

        <div className="cva-container cva-why-grid">

          <div className="cva-why-content">

            <div className="cva-label">
              <span></span>
              WHY COMPUTER VISION
            </div>

            <h2>
              A better approach.
              <span>Better possibilities.</span>
            </h2>

            <p className="cva-why-description">
              Our focus is on creating technology that
              delivers meaningful value, aligns with
              business requirements and supports growth.
            </p>

            <div className="cva-advantage-list">

              {advantages.map((item) => {

                const Icon = item.icon;

                return (
                  <article
                    className="cva-advantage"
                    key={item.title}
                  >

                    <div className="cva-advantage-icon">
                      <Icon size={24} strokeWidth={1.8} />
                    </div>

                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>

                  </article>
                );
              })}

            </div>

          </div>

          <div className="cva-why-visual">

            <img
              src={images.approach}
              alt="Business technology planning and collaboration"
              loading="lazy"
              decoding="async"
            />

            <div className="cva-why-overlay"></div>

            <div className="cva-why-image-content">

              <Handshake size={42} strokeWidth={1.5} />

              <h3>
                Built on trust.
                <br />
                Driven by technology.
              </h3>

              <p>
                Creating value through collaboration.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* ==============================
          FINAL CTA
      =============================== */}

      <section className="cva-cta-section">

        <div className="cva-container">

          <div className="cva-cta">

            <div className="cva-cta-pattern"></div>

            <div className="cva-cta-content">

              <small>LET'S WORK TOGETHER</small>

              <h2>
                Your vision.
                <br />
                Our technology expertise.
              </h2>

              <p>
                Share your business goals with us and
                discover how the right technology can
                help bring your ideas to life.
              </p>

            </div>

            <div className="cva-cta-actions">

              <Link
                to="/contact"
                className="cva-cta-primary"
              >
                Start a Project
                <ArrowUpRight size={20} />
              </Link>

              <Link
                to="/services"
                className="cva-cta-secondary"
              >
                Discover Services
                <ArrowRight size={18} />
              </Link>

            </div>

          </div>

        </div>

      </section>

    </div>
  );
};

export default About;
