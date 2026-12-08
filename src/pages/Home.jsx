
import React, { useEffect, useState } from "react";
import { services, solutions } from "../data/offerings";
import { Link } from "react-router-dom";

import {
  ArrowUpRight,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  Cloud,
  BrainCircuit,
  CheckCircle2,
  Users,
  Headset,
  Zap,
  Target,
  Lightbulb,
  CodeXml,
  Rocket,
  Building2,
  ShoppingBag,
  GraduationCap,
  HeartPulse,
  Landmark,
  Factory,
  Plus,
  Minus,
  Layers,
  Globe2,
  Database,
  Server,
  Cpu
} from "lucide-react";

import "./Home.css";

/* =====================================
   HERO SLIDES
===================================== */

const slides = [
  {
    badge: "YOUR TRUSTED TECHNOLOGY PARTNER",
    title: "Technology That Powers Your",
    highlight: "Business Forward.",
    description:
      "We build innovative software, secure infrastructure and scalable digital solutions that help businesses thrive in the digital world.",

    image: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=1600&q=90",

    button: "Explore Services",
    path: "/services"
  },
  {
    badge: "INNOVATION MEETS TECHNOLOGY",
    title: "Transform Your Ideas Into",
    highlight: "Digital Reality.",
    description:
      "From modern websites to intelligent business applications, we deliver technology solutions designed around your business goals.",

   image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1600&q=90",

    button: "Discover Solutions",
    path: "/solutions"
  },
  {
    badge: "SECURE. SCALABLE. RELIABLE.",
    title: "Build a Smarter and More",
    highlight: "Secure Future.",
    description:
      "Protect your digital assets, modernize your infrastructure and accelerate business growth with reliable IT solutions.",

    image: "https://images.unsplash.com/photo-1510511459019-5dda7724fd87?auto=format&fit=crop&w=1600&q=90",

    button: "Get in Touch",
    path: "/contact"
  }
];

/* =====================================
   TECHNOLOGIES
===================================== */

const technologies = [
  { name: "React", color: "#149eca", icon: CodeXml },
  { name: "Python", color: "#3776ab", icon: CodeXml },
  { name: "Node.js", color: "#43853d", icon: Server },
  { name: "MongoDB", color: "#13aa52", icon: Database },
  { name: "Cloud", color: "#2496ed", icon: Cloud },
  { name: "Docker", color: "#2496ed", icon: Layers }
];

/* =====================================
   WHY CHOOSE US
===================================== */

const features = [
  {
    icon: Users,
    title: "Technology Expertise",
    description:
      "A technology-focused approach built around your business requirements."
  },
  {
    icon: ShieldCheck,
    title: "Security First",
    description:
      "Security and reliability are considered throughout our development process."
  },
  {
    icon: Zap,
    title: "Agile Development",
    description:
      "Flexible development workflows that adapt to changing requirements."
  },
  {
    icon: Headset,
    title: "Dedicated Support",
    description:
      "Technology assistance to help maintain and improve your digital solutions."
  }
];

/* =====================================
   WORK PROCESS
===================================== */

const process = [
  {
    number: "01",
    icon: Target,
    title: "Discover",
    description:
      "Understand your business, requirements and project objectives."
  },
  {
    number: "02",
    icon: Lightbulb,
    title: "Design",
    description:
      "Create a strategic roadmap and intuitive solution architecture."
  },
  {
    number: "03",
    icon: CodeXml,
    title: "Develop",
    description:
      "Build, integrate and test your solution using suitable technologies."
  },
  {
    number: "04",
    icon: Rocket,
    title: "Deliver",
    description:
      "Launch your solution and plan ongoing maintenance and improvements."
  }
];

/* =====================================
   INDUSTRIES
===================================== */

const industries = [
  { icon: ShoppingBag, title: "Retail & E-Commerce" },
  { icon: GraduationCap, title: "Education" },
  { icon: HeartPulse, title: "Healthcare" },
  { icon: Landmark, title: "Banking & Finance" },
  { icon: Factory, title: "Manufacturing" },
  { icon: Building2, title: "Corporate Business" }
];

/* =====================================
   FAQ
===================================== */

const faqs = [
  {
    question: "What services does Computer Vision provide?",
    answer:
      "We focus on web development, mobile application development, cyber security, cloud solutions, AI automation and IT infrastructure."
  },
  {
    question: "Do you develop custom software?",
    answer:
      "Yes. Custom software solutions can be designed according to your business requirements, workflow and technology needs."
  },
  {
    question: "How much does an IT project cost?",
    answer:
      "Project cost depends on requirements, features, complexity and delivery timelines. Contact our team to discuss your project and request a quotation."
  },
  {
    question: "Do you provide maintenance and technical support?",
    answer:
      "Maintenance and technical support can be included according to the requirements and service agreement of your project."
  },
  {
    question: "How can I start a project with Computer Vision?",
    answer:
      "Visit our Contact page and share your project requirements. We can then discuss your goals, technical requirements and possible solutions."
  }
];

/* =====================================
   HOME COMPONENT
===================================== */

const Home = () => {

  const [activeSlide, setActiveSlide] = useState(0);
  const [activeFaq, setActiveFaq] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const currentSlide = slides[activeSlide];

  useEffect(() => {

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (isPaused || reducedMotion) return;

    const timer = setInterval(() => {
      setActiveSlide((previous) =>
        (previous + 1) % slides.length
      );
    }, 6000);

    return () => clearInterval(timer);

  }, [isPaused, activeSlide]);

  const nextSlide = () => {
    setActiveSlide((previous) =>
      (previous + 1) % slides.length
    );
  };

  const previousSlide = () => {
    setActiveSlide((previous) =>
      (previous - 1 + slides.length) % slides.length
    );
  };

  return (
    <div className="cv-home">

      {/* ==============================
          HERO SECTION
      =============================== */}

      <section
        className="cv-hero"
        aria-label="Company highlights"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocusCapture={() => setIsPaused(true)}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            setIsPaused(false);
          }
        }}
      >

        <div className="cv-hero-pattern"></div>

        <div className="cv-home-container cv-hero-grid">

          <div
            className="cv-hero-content"
            key={`content-${activeSlide}`}
          >

            <div className="cv-home-label">
              <span></span>
              {currentSlide.badge}
            </div>

            <h1>
              {currentSlide.title}
              <span>{currentSlide.highlight}</span>
            </h1>

            <p>{currentSlide.description}</p>

            <div className="cv-hero-buttons">

              <Link
                to={currentSlide.path}
                className="cv-home-primary-btn"
              >
                {currentSlide.button}
                <ArrowUpRight size={20} />
              </Link>

              <Link
                to="/projects"
                className="cv-home-outline-btn"
              >
                Our Projects
                <ArrowRight size={19} />
              </Link>

            </div>

            <div className="cv-hero-trust">

              <div>
                <CheckCircle2 size={17} />
                Innovation Driven
              </div>

              <div>
                <CheckCircle2 size={17} />
                Security Focused
              </div>

            </div>

          </div>

          {/* Hero Visual */}
          <div className="cv-hero-visual">

            <div className="cv-hero-image">

              <img
                key={`image-${activeSlide}`}
                src={currentSlide.image}
                alt="Modern technology infrastructure"
                onError={(event) => {
                  event.currentTarget.style.visibility = "hidden";
                }}
              />

              <div className="cv-hero-image-overlay"></div>

              <div className="cv-hero-image-caption">
                <Cpu size={23} />
                <span>ENGINEERING THE FUTURE</span>
              </div>

            </div>

            <div className="cv-hero-float cv-float-top">

              <div className="cv-float-icon">
                <BrainCircuit size={24} />
              </div>

              <div>
                <strong>Smart Technology</strong>
                <small>Built for performance</small>
              </div>

            </div>

            <div className="cv-hero-float cv-float-bottom">

              <div className="cv-float-icon">
                <ShieldCheck size={24} />
              </div>

              <div>
                <strong>Secure Solutions</strong>
                <small>Designed for growth</small>
              </div>

            </div>

            <div className="cv-hero-controls">

              <button
                type="button"
                onClick={previousSlide}
                aria-label="Previous slide"
              >
                <ArrowLeft size={19} />
              </button>

              <span>
                0{activeSlide + 1}
                <small> / 0{slides.length}</small>
              </span>

              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next slide"
              >
                <ArrowRight size={19} />
              </button>

            </div>

          </div>

        </div>

        <div className="cv-home-container cv-slider-bottom">

          <div className="cv-slider-dots">

            {slides.map((slide, index) => (
              <button
                key={slide.badge}
                type="button"
                className={activeSlide === index ? "active" : ""}
                onClick={() => setActiveSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
                aria-current={activeSlide === index}
              />
            ))}

          </div>

          <button
            type="button"
            className="cv-slider-pause"
            onClick={() => setIsPaused(true)}
          >
            Pause slideshow
          </button>

        </div>

      </section>

      {/* ==============================
          TECHNOLOGY STRIP
      =============================== */}

      <section className="cv-technologies">

        <div className="cv-home-container">

          <p>MODERN TECHNOLOGIES. POWERFUL SOLUTIONS.</p>

          <div className="cv-technology-grid">

            {technologies.map((technology) => {

              const Icon = technology.icon;

              return (
                <div
                  className="cv-technology"
                  key={technology.name}
                >
                  <Icon
                    size={29}
                    color={technology.color}
                    strokeWidth={2}
                  />

                  <span>{technology.name}</span>

                </div>
              );
            })}

          </div>

        </div>

      </section>

      {/* ==============================
          OUR SERVICES
      =============================== */}

      <section className="cv-home-section cv-services-section">

        <div className="cv-home-container">

          <div className="cv-section-header">

            <div>
              <div className="cv-section-label">
                <span></span>
                WHAT WE DO
              </div>

              <h2>
                Solutions for a
                <br />
                <span>digital world.</span>
              </h2>
            </div>

            <div className="cv-section-header-right">

              <p>
                We deliver technology solutions that simplify
                operations, improve efficiency and help
                businesses achieve their digital goals.
              </p>

              <Link to="/services" className="cv-text-link">
                View All Services
                <ArrowUpRight size={18} />
              </Link>

            </div>

          </div>

          <div className="cv-services-grid">

            {services.map((service) => {

              const Icon = service.icon;

              return (
                <Link
                  to={service.path}
                  className="cv-service-card"
                  key={service.number}
                >

                  <div className="cv-service-card-top">

                    <div className="cv-service-card-icon">
                      <Icon size={30} strokeWidth={1.7} />
                    </div>

                    <span>{service.number}</span>

                  </div>

                  <h3>{service.title}</h3>

                  <p>{service.description}</p>

                  <div className="cv-service-card-bottom">

                    <span>Explore Service</span>

                    <div className="cv-service-card-arrow">
                      <ArrowUpRight size={19} />
                    </div>

                  </div>

                </Link>
              );
            })}

          </div>

        </div>

      </section>

      {/* ==============================
          ABOUT COMPANY
      =============================== */}

      <section className="cv-home-section cv-about-section">

        <div className="cv-home-container cv-about-grid">

          <div className="cv-about-visual">

            <img
              src="/images/home/about-company.jpg"
              alt="Computer systems and modern IT workspace"
              loading="lazy"
              onError={(event) => {
                event.currentTarget.style.visibility = "hidden";
              }}
            />

            <div className="cv-about-image-badge">

              <Globe2 size={31} />

              <div>
                <strong>Digital Innovation</strong>
                <span>Technology for tomorrow.</span>
              </div>

            </div>

          </div>

          <div className="cv-about-content">

            <div className="cv-section-label">
              <span></span>
              ABOUT COMPUTER VISION
            </div>

            <h2>
              More than technology.
              <span>Your growth partner.</span>
            </h2>

            <p>
              Computer Vision is an IT solutions company
              focused on transforming business challenges
              into meaningful digital opportunities.
            </p>

            <p>
              We bring together modern technologies,
              thoughtful design and secure development
              practices to create solutions that support
              sustainable business growth.
            </p>

            <div className="cv-about-checks">

              {[
                "Business-focused technology solutions",
                "Modern and scalable development",
                "Security-oriented infrastructure",
                "Long-term technology partnerships"
              ].map((item) => (
                <div key={item}>
                  <CheckCircle2 size={20} />
                  {item}
                </div>
              ))}

            </div>

            <Link to="/about" className="cv-home-primary-btn">
              Discover Our Company
              <ArrowUpRight size={19} />
            </Link>

          </div>

        </div>

      </section>

      {/* ==============================
          WHY CHOOSE US
      =============================== */}

      <section className="cv-home-section cv-why-section">

        <div className="cv-home-container cv-why-grid">

          <div className="cv-why-intro">

            <div className="cv-section-label">
              <span></span>
              WHY COMPUTER VISION
            </div>

            <h2>
              Built on innovation.
              <span>Driven by excellence.</span>
            </h2>

            <p>
              We believe technology should empower
              businesses, solve real challenges and
              create meaningful value.
            </p>

            <Link to="/contact" className="cv-text-link">
              Let's Work Together
              <ArrowUpRight size={19} />
            </Link>

          </div>

          <div className="cv-feature-grid">

            {features.map((feature) => {

              const Icon = feature.icon;

              return (
                <article
                  key={feature.title}
                  className="cv-feature-card"
                >

                  <Icon size={32} strokeWidth={1.7} />

                  <h3>{feature.title}</h3>

                  <p>{feature.description}</p>

                </article>
              );
            })}

          </div>

        </div>

      </section>

      {/* ==============================
          WORK PROCESS
      =============================== */}

      <section className="cv-home-section cv-process-section">

        <div className="cv-home-container">

          <div className="cv-centered-header">

            <div className="cv-section-label">
              <span></span>
              HOW WE WORK
            </div>

            <h2>
              From concept to <span>completion.</span>
            </h2>

            <p>
              A structured approach to delivering
              successful digital solutions.
            </p>

          </div>

          <div className="cv-process-grid">

            {process.map((step) => {

              const Icon = step.icon;

              return (
                <article
                  className="cv-process-card"
                  key={step.number}
                >

                  <div className="cv-process-icon">

                    <Icon size={32} strokeWidth={1.7} />

                    <span>{step.number}</span>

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
          BUSINESS SOLUTIONS
      =============================== */}

      <section className="cv-home-section cv-solutions-section">

        <div className="cv-home-container">

          <div className="cv-section-header">

            <div>

              <div className="cv-section-label">
                <span></span>
                BUSINESS SOLUTIONS
              </div>

              <h2>
                Technology built for
                <br />
                <span>real-world challenges.</span>
              </h2>

            </div>

            <Link to="/solutions" className="cv-text-link">
              Explore Solutions
              <ArrowUpRight size={18} />
            </Link>

          </div>

          <div className="cv-solutions-grid">

            {solutions.map((solution) => {

              const Icon = solution.icon;

              return (
                <article
                  className="cv-solution-card"
                  key={solution.title}
                >

                  <div className="cv-solution-image">

                    <img
                      src={solution.image}
                      alt={solution.title}
                      loading="lazy"
                      onError={(event) => {
                        event.currentTarget.style.visibility = "hidden";
                      }}
                    />

                    <div className="cv-solution-icon">
                      <Icon size={24} />
                    </div>

                  </div>

                  <div className="cv-solution-content">

                    <small>{solution.category}</small>

                    <h3>{solution.title}</h3>

                    <p>{solution.description}</p>

                    <Link to="/solutions">
                      Learn More
                      <ArrowUpRight size={17} />
                    </Link>

                  </div>

                </article>
              );
            })}

          </div>

        </div>

      </section>

      {/* ==============================
          INDUSTRIES
      =============================== */}

      <section className="cv-home-section cv-industries-section">

        <div className="cv-home-container">

          <div className="cv-centered-header">

            <div className="cv-section-label">
              <span></span>
              INDUSTRY SOLUTIONS
            </div>

            <h2>
              Technology for <span>every industry.</span>
            </h2>

            <p>
              Adaptable digital solutions for diverse
              business environments.
            </p>

          </div>

          <div className="cv-industries-grid">

            {industries.map((industry) => {

              const Icon = industry.icon;

              return (
                <div
                  className="cv-industry-card"
                  key={industry.title}
                >

                  <Icon size={32} strokeWidth={1.6} />

                  <h3>{industry.title}</h3>

                </div>
              );
            })}

          </div>

        </div>

      </section>

      {/* ==============================
          FAQ SECTION
      =============================== */}

      <section className="cv-home-section cv-faq-section">

        <div className="cv-home-container cv-faq-grid">

          <div className="cv-faq-intro">

            <div className="cv-section-label">
              <span></span>
              HAVE QUESTIONS?
            </div>

            <h2>
              Frequently asked
              <span>questions.</span>
            </h2>

            <p>
              Find answers to common questions about our
              IT services and development process.
            </p>

            <Link to="/contact" className="cv-home-outline-btn">
              Ask Our Team
              <ArrowUpRight size={18} />
            </Link>

          </div>

          <div className="cv-faq-list">

            {faqs.map((faq, index) => (

              <div
                className={`cv-faq-item ${
                  activeFaq === index ? "active" : ""
                }`}
                key={faq.question}
              >

                <button
                  type="button"
                  className="cv-faq-question"
                  aria-expanded={activeFaq === index}
                  aria-controls={`cv-faq-answer-${index}`}
                  onClick={() =>
                    setActiveFaq(
                      activeFaq === index ? -1 : index
                    )
                  }
                >

                  <span>{faq.question}</span>

                  {activeFaq === index
                    ? <Minus size={20} />
                    : <Plus size={20} />
                  }

                </button>

                <div
                  id={`cv-faq-answer-${index}`}
                  className="cv-faq-answer"
                  hidden={activeFaq !== index}
                >
                  <p>{faq.answer}</p>
                </div>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* ==============================
          FINAL CTA
      =============================== */}

      <section className="cv-home-cta-section">

        <div className="cv-home-container">

          <div className="cv-home-cta">

            <div className="cv-cta-pattern"></div>

            <div className="cv-home-cta-content">

              <span>LET'S BUILD SOMETHING GREAT</span>

              <h2>
                Ready to take your
                <br />
                business to the next level?
              </h2>

              <p>
                Let's discuss your ideas and create
                the right technology solution together.
              </p>

            </div>

            <Link to="/contact" className="cv-home-cta-button">
              Start Your Project
              <ArrowUpRight size={21} />
            </Link>

          </div>

        </div>

      </section>

    </div>
  );
};

export default Home;