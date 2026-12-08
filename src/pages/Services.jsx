
import React, { useState } from "react";
import { Link } from "react-router-dom";

import {
  ArrowUpRight,
  ArrowRight,
  ChevronRight,
  Monitor,
  Smartphone,
  ShieldCheck,
  Cloud,
  BrainCircuit,
  Network,
  CheckCircle2,
  Layers,
  CodeXml,
  Target,
  Lightbulb,
  Rocket,
  Headset,
  Globe2,
  Sparkles
} from "lucide-react";

import "./Services.css";

/* =====================================
   SERVICE CATEGORIES
===================================== */

const categories = [
  "All Services",
  "Development",
  "Security",
  "Infrastructure",
  "AI & Cloud"
];

/* =====================================
   SERVICE DATA
===================================== */

const services = [
  {
    id: "01",
    icon: Monitor,
    category: "Development",
    title: "Web Development",
    description:
      "Build a powerful online presence with modern, responsive and scalable websites designed for your business.",

    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=85",

    features: [
      "Custom Website Development",
      "E-Commerce Development",
      "Full Stack Web Applications",
      "API Development & Integration"
    ],

    technologies: ["React", "Node.js", "Django"],

    path: "/services/web-development"
  },
  {
    id: "02",
    icon: Smartphone,
    category: "Development",
    title: "App Development",
    description:
      "Create intuitive mobile applications that deliver seamless experiences and connect your business with customers.",

    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=900&q=85",

    features: [
      "Android Applications",
      "Cross-Platform Development",
      "Business Mobile Applications",
      "Application Maintenance"
    ],

    technologies: ["Flutter", "React Native", "Firebase"],

    path: "/services/app-development"
  },
  {
    id: "03",
    icon: ShieldCheck,
    category: "Security",
    title: "Cyber Security",
    description:
      "Protect your digital assets and technology infrastructure with proactive security solutions.",

    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=900&q=85",

    features: [
      "Vulnerability Assessment",
      "Authorized Penetration Testing",
      "Network Security",
      "Security Risk Assessment"
    ],

    technologies: ["Kali Linux", "Wireshark", "OWASP"],

    path: "/services/cyber-security"
  },
  {
    id: "04",
    icon: Cloud,
    category: "AI & Cloud",
    title: "Cloud Solutions",
    description:
      "Modernize your business with flexible, reliable and scalable cloud-based technology infrastructure.",

    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=900&q=85",

    features: [
      "Cloud Deployment",
      "Cloud Migration",
      "Server Management",
      "Backup & Disaster Recovery"
    ],

    technologies: ["AWS", "Azure", "Docker"],

    path: "/services/cloud-solutions"
  },
  {
    id: "05",
    icon: BrainCircuit,
    category: "AI & Cloud",
    title: "AI & Automation",
    description:
      "Improve productivity and simplify business workflows using intelligent automation and AI-powered applications.",

    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=85",

    features: [
      "AI-Powered Applications",
      "Business Process Automation",
      "Intelligent Chatbots",
      "Data Processing Solutions"
    ],

    technologies: ["Python", "OpenAI API", "TensorFlow"],

    path: "/services/ai-automation"
  },
  {
    id: "06",
    icon: Network,
    category: "Infrastructure",
    title: "IT Infrastructure",
    description:
      "Build a reliable technology foundation with professional networking, hardware and infrastructure solutions.",

    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=85",

    features: [
      "Network Design & Implementation",
      "Hardware & Server Solutions",
      "IT System Management",
      "Infrastructure Maintenance"
    ],

    technologies: ["Cisco", "Linux", "Windows Server"],

    path: "/services/it-infrastructure"
  }
];

/* =====================================
   SERVICE BENEFITS
===================================== */

const benefits = [
  {
    icon: Target,
    title: "Business-Focused Solutions",
    description:
      "Technology designed around your business goals and operational requirements."
  },
  {
    icon: ShieldCheck,
    title: "Security & Reliability",
    description:
      "Secure development practices and reliable technology architecture."
  },
  {
    icon: Layers,
    title: "Scalable Architecture",
    description:
      "Flexible solutions designed to evolve as your business grows."
  },
  {
    icon: Headset,
    title: "Technical Support",
    description:
      "Maintenance and technology support based on your project requirements."
  }
];

/* =====================================
   WORK PROCESS
===================================== */

const workProcess = [
  {
    id: "01",
    icon: Target,
    title: "Consultation",
    description:
      "Understand your requirements, challenges and business objectives."
  },
  {
    id: "02",
    icon: Lightbulb,
    title: "Strategy & Planning",
    description:
      "Define the project scope, technology stack and implementation roadmap."
  },
  {
    id: "03",
    icon: CodeXml,
    title: "Implementation",
    description:
      "Develop, integrate and test the technology solution."
  },
  {
    id: "04",
    icon: Rocket,
    title: "Deployment & Support",
    description:
      "Launch the solution and establish a suitable maintenance plan."
  }
];

/* =====================================
   SERVICES COMPONENT
===================================== */

const Services = () => {

  const [activeCategory, setActiveCategory] =
    useState("All Services");

  const filteredServices =
    activeCategory === "All Services"
      ? services
      : services.filter(
          (service) => service.category === activeCategory
        );

  return (
    <div className="cvs-page">

      {/* ==============================
          HERO SECTION
      =============================== */}

      <section className="cvs-hero">

        <div className="cvs-hero-pattern"></div>

        <div className="cvs-container">

          {/* Breadcrumb */}
          <nav
            className="cvs-breadcrumb"
            aria-label="Breadcrumb"
          >

            <Link to="/">Home</Link>

            <ChevronRight size={15} />

            <span aria-current="page">Our Services</span>

          </nav>

          <div className="cvs-hero-grid">

            <div className="cvs-hero-content">

              <div className="cvs-label">
                <span></span>
                OUR TECHNOLOGY EXPERTISE
              </div>

              <h1>
                Powerful IT Solutions.
                <span>Real Business Impact.</span>
              </h1>

              <p>
                Transform your business with innovative
                software, secure infrastructure and
                intelligent digital solutions designed
                for the modern world.
              </p>

              <div className="cvs-hero-actions">

                <a
                  href="#our-services"
                  className="cvs-primary-btn"
                >
                  Explore Our Services
                  <ArrowRight size={19} />
                </a>

                <Link
                  to="/contact"
                  className="cvs-outline-btn"
                >
                  Talk to Our Team
                  <ArrowUpRight size={19} />
                </Link>

              </div>

            </div>

            {/* Hero Image */}
            <div className="cvs-hero-visual">

              <div className="cvs-hero-image">

                <img
                  src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=85"
                  alt="Modern enterprise IT infrastructure"
                  onError={(event) => {
                    event.currentTarget.style.visibility =
                      "hidden";
                  }}
                />

                <div className="cvs-image-overlay"></div>

                <div className="cvs-hero-image-text">
                  <Globe2 size={25} />
                  <span>CONNECTED BY TECHNOLOGY</span>
                </div>

              </div>

              <div className="cvs-hero-floating">

                <div className="cvs-floating-icon">
                  <Layers size={27} />
                </div>

                <div>
                  <strong>Integrated Solutions</strong>
                  <small>Technology without limits</small>
                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* ==============================
          SERVICES DIRECTORY
      =============================== */}

      <section
        id="our-services"
        className="cvs-section cvs-directory"
      >

        <div className="cvs-container">

          <div className="cvs-section-heading">

            <div>

              <div className="cvs-label">
                <span></span>
                EXPLORE OUR SERVICES
              </div>

              <h2>
                Expertise that
                <span> drives growth.</span>
              </h2>

            </div>

            <p>
              Discover a comprehensive range of IT
              services designed to address your business
              challenges and technology requirements.
            </p>

          </div>

          {/* Category Filters */}
          <div
            className="cvs-filters"
            aria-label="Filter services"
          >

            {categories.map((category) => (

              <button
                type="button"
                key={category}
                className={
                  activeCategory === category
                    ? "cvs-filter-btn active"
                    : "cvs-filter-btn"
                }
                onClick={() => setActiveCategory(category)}
                aria-pressed={activeCategory === category}
              >
                {category}
              </button>

            ))}

          </div>

          <div
            className="cvs-results"
            aria-live="polite"
          >
            Showing {filteredServices.length} services
          </div>

          {/* Services Grid */}
          <div className="cvs-service-grid">

            {filteredServices.map((service) => {

              const Icon = service.icon;

              return (
                <article
                  className="cvs-service-card"
                  key={service.id}
                >

                  {/* Service Image */}
                  <div className="cvs-service-image">

                    <img
                      src={service.image}
                      alt={service.title}
                      loading="lazy"
                      onError={(event) => {
                        event.currentTarget.style.visibility =
                          "hidden";
                      }}
                    />

                    <div className="cvs-card-overlay"></div>

                    <span className="cvs-card-number">
                      {service.id}
                    </span>

                    <div className="cvs-card-icon">
                      <Icon size={28} strokeWidth={1.8} />
                    </div>

                  </div>

                  {/* Service Content */}
                  <div className="cvs-card-content">

                    <span className="cvs-card-category">
                      {service.category}
                    </span>

                    <h3>{service.title}</h3>

                    <p>{service.description}</p>

                    <div className="cvs-service-features">

                      {service.features.map((feature) => (

                        <div key={feature}>
                          <CheckCircle2 size={16} />
                          <span>{feature}</span>
                        </div>

                      ))}

                    </div>

                    {/* Technologies */}
                    <div className="cvs-tech-tags">

                      {service.technologies.map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}

                    </div>

                    <Link
                      to={service.path}
                      className="cvs-service-link"
                    >
                      Explore Service

                      <span>
                        <ArrowUpRight size={19} />
                      </span>

                    </Link>

                  </div>

                </article>
              );
            })}

          </div>

        </div>

      </section>

      {/* ==============================
          CUSTOM SOLUTIONS
      =============================== */}

      <section className="cvs-section cvs-custom-section">

        <div className="cvs-container cvs-custom-grid">

          <div className="cvs-custom-image">

            <img
              src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85"
              alt="Enterprise software and technology systems"
              loading="lazy"
              onError={(event) => {
                event.currentTarget.style.visibility =
                  "hidden";
              }}
            />

            <div className="cvs-custom-badge">
              <Sparkles size={25} />

              <div>
                <strong>Designed for Business</strong>
                <small>Customized technology solutions</small>
              </div>

            </div>

          </div>

          <div className="cvs-custom-content">

            <div className="cvs-label">
              <span></span>
              CUSTOM TECHNOLOGY SOLUTIONS
            </div>

            <h2>
              Your challenges.
              <span>Our technology.</span>
            </h2>

            <p>
              Every business is different. That's why
              Computer Vision focuses on technology
              solutions that align with your unique
              requirements, workflows and growth objectives.
            </p>

            <p>
              Whether you need a custom application,
              secure network infrastructure or intelligent
              automation, we can help you plan the right
              digital solution.
            </p>

            <div className="cvs-custom-features">

              {[
                "Tailored Software Solutions",
                "Business Process Integration",
                "Scalable Technology Architecture",
                "Flexible Implementation Approach"
              ].map((item) => (

                <div key={item}>
                  <CheckCircle2 size={19} />
                  {item}
                </div>

              ))}

            </div>

            <Link
              to="/contact"
              className="cvs-primary-btn"
            >
              Discuss Your Requirements
              <ArrowUpRight size={18} />
            </Link>

          </div>

        </div>

      </section>

      {/* ==============================
          SERVICE BENEFITS
      =============================== */}

      <section className="cvs-section cvs-benefits-section">

        <div className="cvs-container">

          <div className="cvs-center-heading">

            <div className="cvs-label">
              <span></span>
              THE COMPUTER VISION ADVANTAGE
            </div>

            <h2>
              More value.
              <span> Better technology.</span>
            </h2>

            <p>
              Our approach focuses on delivering
              meaningful and reliable digital solutions.
            </p>

          </div>

          <div className="cvs-benefits-grid">

            {benefits.map((benefit) => {

              const Icon = benefit.icon;

              return (
                <article
                  className="cvs-benefit-card"
                  key={benefit.title}
                >

                  <div className="cvs-benefit-icon">
                    <Icon size={30} strokeWidth={1.7} />
                  </div>

                  <h3>{benefit.title}</h3>

                  <p>{benefit.description}</p>

                </article>
              );
            })}

          </div>

        </div>

      </section>

      {/* ==============================
          DELIVERY PROCESS
      =============================== */}

      <section className="cvs-section cvs-process-section">

        <div className="cvs-container cvs-process-layout">

          <div className="cvs-process-intro">

            <div className="cvs-label">
              <span></span>
              OUR DELIVERY PROCESS
            </div>

            <h2>
              From your idea
              <span>to implementation.</span>
            </h2>

            <p>
              A structured technology delivery process
              focused on understanding requirements,
              quality development and reliable deployment.
            </p>

            <Link
              to="/contact"
              className="cvs-outline-btn"
            >
              Start a Discussion
              <ArrowUpRight size={18} />
            </Link>

          </div>

          <div className="cvs-process-list">

            {workProcess.map((step) => {

              const Icon = step.icon;

              return (
                <article
                  className="cvs-process-item"
                  key={step.id}
                >

                  <span className="cvs-step-number">
                    {step.id}
                  </span>

                  <div className="cvs-step-icon">
                    <Icon size={26} strokeWidth={1.8} />
                  </div>

                  <div className="cvs-step-content">
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>

                </article>
              );
            })}

          </div>

        </div>

      </section>

      {/* ==============================
          FINAL CTA
      =============================== */}

      <section className="cvs-cta-section">

        <div className="cvs-container">

          <div className="cvs-cta">

            <div className="cvs-cta-decoration"></div>

            <div className="cvs-cta-content">

              <small>
                LET'S BUILD SOMETHING GREAT
              </small>

              <h2>
                Need a solution for your business?
              </h2>

              <p>
                Connect with our team to discuss your
                technology requirements and explore
                the right solution.
              </p>

            </div>

            <Link
              to="/contact"
              className="cvs-cta-button"
            >
              Talk to Our Team
              <ArrowUpRight size={21} />
            </Link>

          </div>

        </div>

      </section>

    </div>
  );
};

export default Services;