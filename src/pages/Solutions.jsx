
import React, { useState } from "react";
import { Link } from "react-router-dom";

import {
  ArrowUpRight,
  ArrowRight,
  ChevronRight,
  Building2,
  ShieldCheck,
  BrainCircuit,
  Cloud,
  Globe2,
  ShoppingCart,
  GraduationCap,
  HeartPulse,
  Landmark,
  Factory,
  CheckCircle2,
  Network,
  Target,
  Lightbulb,
  CodeXml,
  Rocket,
  Layers,
  Zap,
  Headset
} from "lucide-react";

import "./Solutions.css";

/* =====================================
   ONLINE IMAGES
===================================== */

const images = {
  hero: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1600&q=85",

  enterprise: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=85",

  digital: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1000&q=85",

  security: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1000&q=85",

  automation: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1000&q=85",

  cloud: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1000&q=85",

  infrastructure: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1000&q=85",

  custom: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1400&q=85"
};

/* =====================================
   SOLUTION CATEGORIES
===================================== */

const categories = [
  "All Solutions",
  "Business",
  "Digital",
  "Security",
  "Infrastructure"
];

/* =====================================
   SOLUTIONS DATA
===================================== */

const solutions = [
  {
    id: "01",
    icon: Building2,
    title: "Enterprise Software",
    category: "Business",
    subtitle: "BUSINESS TECHNOLOGY",
    image: images.enterprise,

    description:
      "Streamline your business operations with customized software solutions that connect teams, processes and business information.",

    features: [
      "Enterprise Resource Planning",
      "Customer Relationship Management",
      "Inventory Management Systems",
      "Custom Business Applications"
    ]
  },
  {
    id: "02",
    icon: Globe2,
    title: "Digital Transformation",
    category: "Digital",
    subtitle: "DIGITAL INNOVATION",
    image: images.digital,

    description:
      "Modernize your traditional business processes with digital technologies designed to improve efficiency and customer experiences.",

    features: [
      "Business Process Digitization",
      "Digital Customer Experiences",
      "Legacy System Modernization",
      "Technology Integration"
    ]
  },
  {
    id: "03",
    icon: ShieldCheck,
    title: "Secure Infrastructure",
    category: "Security",
    subtitle: "SECURITY & PROTECTION",
    image: images.security,

    description:
      "Protect your critical business systems, networks and information with comprehensive security-focused technology solutions.",

    features: [
      "Network Security Solutions",
      "Security Risk Assessment",
      "Endpoint Protection",
      "Data Security & Recovery"
    ]
  },
  {
    id: "04",
    icon: BrainCircuit,
    title: "Business Automation",
    category: "Business",
    subtitle: "INTELLIGENT TECHNOLOGY",
    image: images.automation,

    description:
      "Reduce repetitive tasks, improve productivity and simplify complex workflows with intelligent automation and AI-powered solutions.",

    features: [
      "Workflow Automation",
      "AI-Powered Applications",
      "Intelligent Chatbots",
      "Automated Data Processing"
    ]
  },
  {
    id: "05",
    icon: Cloud,
    title: "Cloud & Data Solutions",
    category: "Infrastructure",
    subtitle: "CLOUD TECHNOLOGY",
    image: images.cloud,

    description:
      "Enable flexible business operations with scalable cloud environments, reliable data management and connected digital systems.",

    features: [
      "Cloud Infrastructure",
      "Cloud Application Deployment",
      "Database Management",
      "Backup & Disaster Recovery"
    ]
  },
  {
    id: "06",
    icon: Network,
    title: "Enterprise IT Infrastructure",
    category: "Infrastructure",
    subtitle: "CONNECTED SYSTEMS",
    image: images.infrastructure,

    description:
      "Build a reliable technology foundation with connected networks, professional server solutions and scalable IT infrastructure.",

    features: [
      "Enterprise Networking",
      "Server Infrastructure",
      "IT System Integration",
      "Infrastructure Management"
    ]
  }
];

/* =====================================
   INDUSTRIES
===================================== */

const industries = [
  {
    icon: ShoppingCart,
    title: "Retail & E-Commerce",
    description:
      "Online stores, inventory systems and digital customer experiences."
  },
  {
    icon: GraduationCap,
    title: "Education",
    description:
      "Learning platforms, student portals and institutional management."
  },
  {
    icon: HeartPulse,
    title: "Healthcare",
    description:
      "Appointment systems and secure healthcare management applications."
  },
  {
    icon: Landmark,
    title: "Banking & Finance",
    description:
      "Secure workflows, reporting systems and financial applications."
  },
  {
    icon: Factory,
    title: "Manufacturing",
    description:
      "Production management, inventory tracking and process automation."
  },
  {
    icon: Building2,
    title: "Corporate Business",
    description:
      "Enterprise applications, internal portals and connected IT systems."
  }
];

/* =====================================
   SOLUTION BENEFITS
===================================== */

const benefits = [
  {
    icon: Zap,
    title: "Operational Efficiency",
    description:
      "Simplify workflows and reduce unnecessary manual processes."
  },
  {
    icon: ShieldCheck,
    title: "Improved Security",
    description:
      "Build technology with security and reliability in mind."
  },
  {
    icon: Layers,
    title: "Business Scalability",
    description:
      "Flexible systems designed to support changing business requirements."
  },
  {
    icon: Headset,
    title: "Technology Support",
    description:
      "Ongoing technical assistance aligned with your service agreement."
  }
];

/* =====================================
   IMPLEMENTATION PROCESS
===================================== */

const steps = [
  {
    icon: Target,
    title: "Understand",
    description:
      "Analyze your business challenges and identify requirements."
  },
  {
    icon: Lightbulb,
    title: "Strategize",
    description:
      "Design a suitable technology solution and implementation plan."
  },
  {
    icon: CodeXml,
    title: "Implement",
    description:
      "Develop, integrate and test your customized solution."
  },
  {
    icon: Rocket,
    title: "Optimize",
    description:
      "Deploy, evaluate and continuously improve the solution."
  }
];

/* =====================================
   SOLUTIONS COMPONENT
===================================== */

const Solutions = () => {

  const [activeCategory, setActiveCategory] =
    useState("All Solutions");

  const filteredSolutions =
    activeCategory === "All Solutions"
      ? solutions
      : solutions.filter(
          (item) => item.category === activeCategory
        );

  return (
    <div className="cvsl-page">

      {/* ==============================
          HERO SECTION
      =============================== */}

      <section className="cvsl-hero">

        <div className="cvsl-hero-pattern"></div>

        <div className="cvsl-container">

          <nav
            className="cvsl-breadcrumb"
            aria-label="Breadcrumb"
          >
            <Link to="/">Home</Link>

            <ChevronRight size={15} />

            <span aria-current="page">
              Solutions
            </span>
          </nav>

          <div className="cvsl-hero-grid">

            <div className="cvsl-hero-content">

              <div className="cvsl-label">
                <span></span>
                BUSINESS TECHNOLOGY SOLUTIONS
              </div>

              <h1>
                Solving challenges.
                <span>
                  Creating opportunities.
                </span>
              </h1>

              <p>
                Intelligent, secure and scalable technology
                solutions designed to transform your
                business challenges into meaningful
                digital opportunities.
              </p>

              <div className="cvsl-hero-actions">

                <a
                  href="#business-solutions"
                  className="cvsl-primary-btn"
                >
                  Explore Solutions
                  <ArrowUpRight size={19} />
                </a>

                <Link
                  to="/contact"
                  className="cvsl-outline-btn"
                >
                  Talk to Our Team
                  <ArrowRight size={18} />
                </Link>

              </div>

              <div className="cvsl-hero-points">

                <div>
                  <CheckCircle2 size={17} />
                  Business Focused
                </div>

                <div>
                  <CheckCircle2 size={17} />
                  Technology Driven
                </div>

              </div>

            </div>

            {/* Hero Image */}

            <div className="cvsl-hero-visual">

              <div className="cvsl-hero-image">

                <img
                  src={images.hero}
                  alt="Technology professionals working together"
                  fetchPriority="high"
                  decoding="async"
                />

                <div className="cvsl-hero-overlay"></div>

                <div className="cvsl-hero-caption">
                  <Globe2 size={29} />

                  <div>
                    <strong>Connected Technology</strong>
                    <small>BUILT FOR BUSINESS GROWTH</small>
                  </div>
                </div>

              </div>

              <div className="cvsl-floating-card">

                <div className="cvsl-floating-icon">
                  <Layers size={25} />
                </div>

                <div>
                  <strong>Integrated Solutions</strong>
                  <small>Designed around your business</small>
                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* ==============================
          SOLUTIONS DIRECTORY
      =============================== */}

      <section
        id="business-solutions"
        className="cvsl-section cvsl-directory"
      >

        <div className="cvsl-container">

          <div className="cvsl-section-heading">

            <div>

              <div className="cvsl-label">
                <span></span>
                OUR BUSINESS SOLUTIONS
              </div>

              <h2>
                Built for your
                <span> business needs.</span>
              </h2>

            </div>

            <p>
              Explore technology solutions designed to
              improve operations, solve business
              challenges and support digital growth.
            </p>

          </div>

          {/* Category Filter */}

          <div
            className="cvsl-filters"
            aria-label="Filter business solutions"
          >

            {categories.map((category) => (

              <button
                type="button"
                key={category}
                className={`cvsl-filter ${
                  activeCategory === category
                    ? "active"
                    : ""
                }`}
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>

            ))}

          </div>

          <p
            className="cvsl-results"
            aria-live="polite"
          >
            Showing {filteredSolutions.length} solutions
          </p>

          {/* Solutions Grid */}

          <div className="cvsl-solutions-grid">

            {filteredSolutions.map((solution) => {

              const Icon = solution.icon;

              return (

                <article
                  className="cvsl-solution-card"
                  key={solution.id}
                >

                  <div className="cvsl-card-image">

                    <img
                      src={solution.image}
                      alt={solution.title}
                      loading="lazy"
                      decoding="async"
                    />

                    <div className="cvsl-card-overlay"></div>

                    <span className="cvsl-card-number">
                      {solution.id}
                    </span>

                    <div className="cvsl-card-icon">
                      <Icon size={29} strokeWidth={1.7} />
                    </div>

                  </div>

                  <div className="cvsl-card-content">

                    <div className="cvsl-card-category">
                      {solution.subtitle}
                    </div>

                    <h3>{solution.title}</h3>

                    <p>{solution.description}</p>

                    <div className="cvsl-card-features">

                      {solution.features.map((feature) => (

                        <div key={feature}>
                          <CheckCircle2 size={17} />
                          <span>{feature}</span>
                        </div>

                      ))}

                    </div>

                    <Link
                      to={`/contact?solution=${encodeURIComponent(
                        solution.title
                      )}`}
                      className="cvsl-card-link"
                    >
                      Discuss This Solution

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
          CUSTOM BUSINESS SOLUTIONS
      =============================== */}

      <section className="cvsl-section cvsl-custom-section">

        <div className="cvsl-container cvsl-custom-grid">

          <div className="cvsl-custom-content">

            <div className="cvsl-label">
              <span></span>
              CUSTOMIZED TECHNOLOGY
            </div>

            <h2>
              Your business is unique.
              <span> Your technology should be too.</span>
            </h2>

            <p>
              Every organization has different workflows,
              objectives and technology requirements.
              Computer Vision focuses on developing
              solutions that fit your business rather
              than forcing your business to fit technology.
            </p>

            <div className="cvsl-custom-features">

              {[
                "Customized business applications",
                "Flexible system architecture",
                "Existing system integration",
                "Security-focused development",
                "Scalable technology solutions"
              ].map((item) => (

                <div key={item}>
                  <CheckCircle2 size={20} />
                  {item}
                </div>

              ))}

            </div>

            <Link
              to="/contact"
              className="cvsl-primary-btn"
            >
              Discuss Your Requirements
              <ArrowUpRight size={19} />
            </Link>

          </div>

          <div className="cvsl-custom-visual">

            <img
              src={images.custom}
              alt="Business technology planning and collaboration"
              loading="lazy"
              decoding="async"
            />

            <div className="cvsl-custom-overlay"></div>

            <div className="cvsl-custom-caption">

              <Lightbulb size={35} strokeWidth={1.6} />

              <h3>
                Technology designed
                <br />
                around your goals.
              </h3>

              <p>
                Think smarter. Build better.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* ==============================
          INDUSTRIES SECTION
      =============================== */}

      <section className="cvsl-section cvsl-industries-section">

        <div className="cvsl-container">

          <div className="cvsl-center-heading">

            <div className="cvsl-label">
              <span></span>
              INDUSTRY-FOCUSED SOLUTIONS
            </div>

            <h2>
              Technology for
              <span> every industry.</span>
            </h2>

            <p>
              Adaptable technology solutions for diverse
              business environments and operational needs.
            </p>

          </div>

          <div className="cvsl-industries-grid">

            {industries.map((industry, index) => {

              const Icon = industry.icon;

              return (

                <article
                  className="cvsl-industry-card"
                  key={industry.title}
                >

                  <div className="cvsl-industry-top">

                    <div className="cvsl-industry-icon">
                      <Icon size={31} strokeWidth={1.7} />
                    </div>

                    <span>0{index + 1}</span>

                  </div>

                  <h3>{industry.title}</h3>

                  <p>{industry.description}</p>

                  <Link
                    to={`/contact?industry=${encodeURIComponent(
                      industry.title
                    )}`}
                  >
                    Discuss Requirements
                    <ArrowUpRight size={16} />
                  </Link>

                </article>

              );
            })}

          </div>

        </div>

      </section>

      {/* ==============================
          BUSINESS BENEFITS
      =============================== */}

      <section className="cvsl-section cvsl-benefits-section">

        <div className="cvsl-container cvsl-benefits-layout">

          <div className="cvsl-benefits-intro">

            <div className="cvsl-label">
              <span></span>
              BUSINESS ADVANTAGES
            </div>

            <h2>
              Better technology.
              <span> Better outcomes.</span>
            </h2>

            <p>
              Our technology solutions are designed to
              support business objectives, improve
              operational efficiency and create
              long-term value.
            </p>

            <Link
              to="/services"
              className="cvsl-outline-btn"
            >
              Discover Our Services
              <ArrowUpRight size={18} />
            </Link>

          </div>

          <div className="cvsl-benefits-grid">

            {benefits.map((benefit) => {

              const Icon = benefit.icon;

              return (

                <article
                  key={benefit.title}
                  className="cvsl-benefit-card"
                >

                  <Icon size={33} strokeWidth={1.7} />

                  <h3>{benefit.title}</h3>

                  <p>{benefit.description}</p>

                </article>

              );
            })}

          </div>

        </div>

      </section>

      {/* ==============================
          IMPLEMENTATION PROCESS
      =============================== */}

      <section className="cvsl-section cvsl-process-section">

        <div className="cvsl-container">

          <div className="cvsl-center-heading">

            <div className="cvsl-label">
              <span></span>
              OUR SOLUTION APPROACH
            </div>

            <h2>
              Turning challenges
              <span> into solutions.</span>
            </h2>

            <p>
              A structured approach to understanding,
              developing and implementing technology.
            </p>

          </div>

          <div className="cvsl-process-grid">

            {steps.map((step, index) => {

              const Icon = step.icon;

              return (

                <article
                  className="cvsl-process-card"
                  key={step.title}
                >

                  <div className="cvsl-process-top">

                    <div className="cvsl-process-icon">
                      <Icon size={31} strokeWidth={1.7} />
                    </div>

                    <span>STEP 0{index + 1}</span>

                  </div>

                  <h3>{step.title}</h3>

                  <p>{step.description}</p>

                </article>

              );
            })}

          </div>

        </div>

      </section>

      {/* ==============================
          FINAL CTA SECTION
      =============================== */}

      <section className="cvsl-cta-section">

        <div className="cvsl-container">

          <div className="cvsl-cta">

            <div className="cvsl-cta-pattern"></div>

            <div className="cvsl-cta-content">

              <small>
                LET'S SOLVE YOUR NEXT CHALLENGE
              </small>

              <h2>
                Your challenges.
                <br />
                Our technology solutions.
              </h2>

              <p>
                Let's discuss your business requirements
                and explore a technology solution built
                around your goals.
              </p>

            </div>

            <Link
              to="/contact"
              className="cvsl-cta-button"
            >
              Discuss Your Project
              <ArrowUpRight size={20} />
            </Link>

          </div>

        </div>

      </section>

    </div>
  );
};

export default Solutions;
