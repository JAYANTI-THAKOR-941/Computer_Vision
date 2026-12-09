
import React, { useState } from "react";
import { Link } from "react-router-dom";

import {
  ArrowUpRight,
  ArrowRight,
  ChevronRight,
  Mail,
  PhoneCall,
  MapPin,
  Clock3,
  UserRound,
  Building2,
  MessageSquare,
  Send,
  CheckCircle2,
  ShieldCheck,
  Headset,
  Globe2,
  Plus,
  Minus
} from "lucide-react";

import "./Contact.css";

/* =====================================
   COMPANY CONTACT INFORMATION
===================================== */

const company = {
  email: "",
  phone: "",
  address: "",
  workingHours: ""
};

/* =====================================
   ONLINE IMAGES
===================================== */

const images = {
  hero: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1400&q=85",

  contact: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=85"
};

/* =====================================
   SERVICE OPTIONS
===================================== */

const serviceOptions = [
  "Web Development",
  "App Development",
  "Cyber Security",
  "Cloud Solutions",
  "AI & Automation",
  "IT Infrastructure",
  "Custom Software Development",
  "Technical Support",
  "Other Services"
];

/* =====================================
   PROJECT BUDGET
===================================== */

const budgetOptions = [
  "Below ₹25,000",
  "₹25,000 - ₹50,000",
  "₹50,000 - ₹1,00,000",
  "₹1,00,000 - ₹5,00,000",
  "Above ₹5,00,000",
  "Need a Consultation"
];

/* =====================================
   FAQ DATA
===================================== */

const faqs = [
  {
    question: "How can I request a project quotation?",
    answer:
      "Fill out the project enquiry form with your contact details, preferred service and project requirements. Our team can then discuss your requirements and prepare a suitable quotation."
  },
  {
    question: "What information should I provide?",
    answer:
      "Please share your business objectives, required features, preferred technologies, estimated budget and expected project timeline, if available."
  },
  {
    question: "Do you offer custom IT solutions?",
    answer:
      "Yes. Technology solutions can be planned and developed according to your specific business requirements and operational workflows."
  },
  {
    question: "Do you provide ongoing technical support?",
    answer:
      "Technical support and maintenance can be included depending on the project requirements and agreed service plan."
  },
  {
    question: "Can I discuss my idea before starting a project?",
    answer:
      "Absolutely. You can contact our team to discuss your ideas, explore suitable technologies and understand the possible implementation approach."
  }
];

/* =====================================
   INITIAL FORM DATA
===================================== */

const initialForm = {
  name: "",
  email: "",
  phone: "",
  company: "",
  service: "",
  budget: "",
  subject: "",
  message: ""
};

/* =====================================
   CONTACT COMPONENT
===================================== */

const Contact = () => {

  const [formData, setFormData] = useState(initialForm);
  const [activeFaq, setActiveFaq] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

  const contactOptions = [
    {
      icon: Mail,
      title: "Email Us",
      description: "For business and project enquiries",
      value: company.email || "Use our enquiry form",
      href: company.email
        ? `mailto:${company.email}`
        : "#contact-form",
      action: "Send an Email"
    },
    {
      icon: PhoneCall,
      title: "Call Us",
      description: "Discuss your technology requirements",
      value: company.phone || "Request a callback",
      href: company.phone
        ? `tel:${company.phone}`
        : "#contact-form",
      action: company.phone
        ? "Make a Call"
        : "Request a Callback"
    },
    {
      icon: MapPin,
      title: "Visit Us",
      description: "Connect with our team",
      value: company.address || "Contact us for office details",
      href: "#contact-form",
      action: "Get in Touch"
    }
  ];

  /* Handle Input Change */

  const handleChange = (event) => {

    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));

    setStatus(null);
  };

  /* Handle Form Submission */

  const handleSubmit = async (event) => {

    event.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.service ||
      !formData.message.trim()
    ) {
      setStatus({
        type: "error",
        message: "Please complete all required fields."
      });

      return;
    }

    setIsSubmitting(true);
    setStatus(null);

    try {

      const response = await fetch("/api/contact", {
        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify(formData)
      });

      const data = await response.json().catch(() => null);

      if (!response.ok || data?.success !== true) {
        throw new Error(
          data?.message || "Unable to send your enquiry."
        );
      }

      setStatus({
        type: "success",
        message:
          "Thank you! Your enquiry has been submitted successfully."
      });

      setFormData(initialForm);

    } catch (error) {

      setStatus({
        type: "error",
        message:
          error.message ||
          "Something went wrong. Please try again."
      });

    } finally {

      setIsSubmitting(false);

    }
  };

  return (
    <div className="cvc-page">

      {/* ==============================
          HERO SECTION
      =============================== */}

      <section className="cvc-hero">

        <div className="cvc-hero-pattern"></div>

        <div className="cvc-container">

          <nav
            className="cvc-breadcrumb"
            aria-label="Breadcrumb"
          >

            <Link to="/">Home</Link>

            <ChevronRight size={15} />

            <span aria-current="page">
              Contact Us
            </span>

          </nav>

          <div className="cvc-hero-grid">

            <div className="cvc-hero-content">

              <div className="cvc-label">
                <span></span>
                LET'S CONNECT
              </div>

              <h1>
                Great ideas begin
                with a
                <span> conversation.</span>
              </h1>

              <p>
                Have a project in mind? Looking for a
                reliable technology partner? Let's discuss
                your requirements and build something
                extraordinary together.
              </p>

              <div className="cvc-hero-actions">

                <a
                  href="#contact-form"
                  className="cvc-primary-btn"
                >
                  Start a Conversation
                  <ArrowUpRight size={19} />
                </a>

                <Link
                  to="/services"
                  className="cvc-outline-btn"
                >
                  Explore Services
                  <ArrowRight size={18} />
                </Link>

              </div>

              <div className="cvc-hero-trust">

                <div>
                  <CheckCircle2 size={17} />
                  Business-focused approach
                </div>

                <div>
                  <CheckCircle2 size={17} />
                  Technology expertise
                </div>

              </div>

            </div>

            {/* Hero Image */}

            <div className="cvc-hero-visual">

              <div className="cvc-hero-image">

                <img
                  src={images.hero}
                  alt="Modern corporate workspace"
                  fetchPriority="high"
                  decoding="async"
                />

                <div className="cvc-hero-overlay"></div>

                <div className="cvc-image-caption">

                  <Globe2 size={30} />

                  <div>
                    <strong>Computer Vision</strong>
                    <small>
                      CONNECT. COLLABORATE. CREATE.
                    </small>
                  </div>

                </div>

              </div>

              <div className="cvc-hero-floating">

                <div className="cvc-floating-icon">
                  <MessageSquare size={24} />
                </div>

                <div>
                  <strong>Let's Talk Technology</strong>
                  <small>Your ideas, our expertise.</small>
                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* ==============================
          CONTACT OPTIONS
      =============================== */}

      <section className="cvc-contact-options">

        <div className="cvc-container cvc-options-grid">

          {contactOptions.map((option) => {

            const Icon = option.icon;

            return (
              <article
                className="cvc-option-card"
                key={option.title}
              >

                <div className="cvc-option-top">

                  <div className="cvc-option-icon">
                    <Icon size={27} strokeWidth={1.8} />
                  </div>

                  <ArrowUpRight
                    size={21}
                    className="cvc-option-arrow"
                  />

                </div>

                <h3>{option.title}</h3>

                <p>{option.description}</p>

                <strong className="cvc-option-value">
                  {option.value}
                </strong>

                <a href={option.href}>
                  {option.action}
                  <ArrowRight size={16} />
                </a>

              </article>
            );
          })}

        </div>

      </section>

      {/* ==============================
          PROJECT ENQUIRY FORM
      =============================== */}

      <section
        id="contact-form"
        className="cvc-section cvc-form-section"
      >

        <div className="cvc-container">

          <div className="cvc-section-heading">

            <div className="cvc-label">
              <span></span>
              START YOUR PROJECT
            </div>

            <h2>
              Let's turn your ideas
              <span> into reality.</span>
            </h2>

            <p>
              Share your project requirements with us.
              Together, we can explore the right
              technology solution for your business.
            </p>

          </div>

          <div className="cvc-form-layout">

            {/* Left Information Panel */}

            <aside className="cvc-information">

              <div className="cvc-info-pattern"></div>

              <div className="cvc-info-label">
                <span></span>
                YOUR NEXT BIG IDEA
              </div>

              <h2>
                Let's build your digital future.
              </h2>

              <p>
                Whether you're launching a new business,
                modernizing your systems or developing
                a digital product, we're here to help
                you explore the possibilities.
              </p>

              <div className="cvc-info-services">

                {[
                  "Custom Software Development",
                  "Web & Mobile Applications",
                  "Cyber Security Solutions",
                  "Cloud & IT Infrastructure",
                  "AI & Business Automation"
                ].map((service) => (

                  <div key={service}>
                    <CheckCircle2 size={19} />
                    <span>{service}</span>
                  </div>

                ))}

              </div>

              <div className="cvc-info-image">

                <img
                  src={images.contact}
                  alt="Contemporary business workspace"
                  loading="lazy"
                  decoding="async"
                />

              </div>

              {company.workingHours && (

                <div className="cvc-working-hours">

                  <Clock3 size={24} />

                  <div>
                    <strong>Business Hours</strong>
                    <span>{company.workingHours}</span>
                  </div>

                </div>

              )}

              <div className="cvc-info-support">

                <Headset size={27} />

                <div>
                  <strong>Technology Consultation</strong>
                  <small>
                    Discuss your business requirements.
                  </small>
                </div>

              </div>

            </aside>

            {/* Right Contact Form */}

            <div className="cvc-form-card">

              <div className="cvc-form-heading">

                <span>PROJECT ENQUIRY</span>

                <h3>Tell us about your project.</h3>

                <p>
                  Fill in the details below to get started.
                  Fields marked * are required.
                </p>

              </div>

              {status && (

                <div
                  className={`cvc-form-status ${status.type}`}
                  role={status.type === "error"
                    ? "alert"
                    : "status"}
                >
                  {status.message}
                </div>

              )}

              <form onSubmit={handleSubmit}>

                <div className="cvc-form-grid">

                  {/* Full Name */}

                  <div className="cvc-form-group">

                    <label htmlFor="cvc-name">
                      Full Name *
                    </label>

                    <div className="cvc-input-wrapper">

                      <UserRound size={18} />

                      <input
                        id="cvc-name"
                        type="text"
                        name="name"
                        placeholder="Enter your full name"
                        value={formData.name}
                        onChange={handleChange}
                        autoComplete="name"
                        maxLength={100}
                        required
                      />

                    </div>

                  </div>

                  {/* Email */}

                  <div className="cvc-form-group">

                    <label htmlFor="cvc-email">
                      Email Address *
                    </label>

                    <div className="cvc-input-wrapper">

                      <Mail size={18} />

                      <input
                        id="cvc-email"
                        type="email"
                        name="email"
                        placeholder="Enter your email"
                        value={formData.email}
                        onChange={handleChange}
                        autoComplete="email"
                        required
                      />

                    </div>

                  </div>

                  {/* Phone Number */}

                  <div className="cvc-form-group">

                    <label htmlFor="cvc-phone">
                      Phone Number
                    </label>

                    <div className="cvc-input-wrapper">

                      <PhoneCall size={18} />

                      <input
                        id="cvc-phone"
                        type="tel"
                        name="phone"
                        placeholder="Enter phone number"
                        value={formData.phone}
                        onChange={handleChange}
                        autoComplete="tel"
                        maxLength={20}
                      />

                    </div>

                  </div>

                  {/* Company Name */}

                  <div className="cvc-form-group">

                    <label htmlFor="cvc-company">
                      Company Name
                    </label>

                    <div className="cvc-input-wrapper">

                      <Building2 size={18} />

                      <input
                        id="cvc-company"
                        type="text"
                        name="company"
                        placeholder="Your company name"
                        value={formData.company}
                        onChange={handleChange}
                        autoComplete="organization"
                        maxLength={150}
                      />

                    </div>

                  </div>

                  {/* Service */}

                  <div className="cvc-form-group">

                    <label htmlFor="cvc-service">
                      Interested Service *
                    </label>

                    <select
                      id="cvc-service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      required
                    >

                      <option value="">
                        Select a service
                      </option>

                      {serviceOptions.map((service) => (

                        <option
                          key={service}
                          value={service}
                        >
                          {service}
                        </option>

                      ))}

                    </select>

                  </div>

                  {/* Budget */}

                  <div className="cvc-form-group">

                    <label htmlFor="cvc-budget">
                      Estimated Budget
                    </label>

                    <select
                      id="cvc-budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                    >

                      <option value="">
                        Select your budget
                      </option>

                      {budgetOptions.map((budget) => (

                        <option
                          key={budget}
                          value={budget}
                        >
                          {budget}
                        </option>

                      ))}

                    </select>

                  </div>

                  {/* Subject */}

                  <div className="cvc-form-group cvc-full-width">

                    <label htmlFor="cvc-subject">
                      Subject
                    </label>

                    <input
                      id="cvc-subject"
                      type="text"
                      name="subject"
                      placeholder="Briefly describe your enquiry"
                      value={formData.subject}
                      onChange={handleChange}
                      maxLength={200}
                    />

                  </div>

                  {/* Project Message */}

                  <div className="cvc-form-group cvc-full-width">

                    <label htmlFor="cvc-message">
                      Project Requirements *
                    </label>

                    <textarea
                      id="cvc-message"
                      name="message"
                      rows="6"
                      placeholder="Tell us about your project, goals, required features and expected timeline..."
                      value={formData.message}
                      onChange={handleChange}
                      maxLength={5000}
                      required
                    />

                    <small className="cvc-character-count">
                      {formData.message.length} / 5000
                    </small>

                  </div>

                </div>

                <div className="cvc-privacy-note">

                  <ShieldCheck size={19} />

                  <p>
                    Please avoid including passwords or
                    confidential business credentials in
                    your enquiry. Read our{" "}
                    <Link to="/privacy-policy">
                      Privacy Policy.
                    </Link>
                  </p>

                </div>

                <button
                  type="submit"
                  className="cvc-submit-btn"
                  disabled={isSubmitting}
                >

                  {isSubmitting
                    ? "Sending Enquiry..."
                    : "Send Project Enquiry"}

                  {!isSubmitting && <Send size={19} />}

                </button>

              </form>

            </div>

          </div>

        </div>

      </section>

      {/* ==============================
          FAQ SECTION
      =============================== */}

      <section className="cvc-section cvc-faq-section">

        <div className="cvc-container cvc-faq-layout">

          <div className="cvc-faq-intro">

            <div className="cvc-label">
              <span></span>
              NEED MORE INFORMATION?
            </div>

            <h2>
              Before we
              <span> get started.</span>
            </h2>

            <p>
              Find answers to common questions about
              our IT services, project enquiries and
              technology development process.
            </p>

            <Link
              to="/services"
              className="cvc-outline-btn"
            >
              Discover Our Services
              <ArrowUpRight size={18} />
            </Link>

          </div>

          <div className="cvc-faq-list">

            {faqs.map((faq, index) => (

              <div
                key={faq.question}
                className={`cvc-faq-item ${
                  activeFaq === index ? "active" : ""
                }`}
              >

                <button
                  type="button"
                  className="cvc-faq-question"
                  aria-expanded={activeFaq === index}
                  aria-controls={`cvc-faq-answer-${index}`}
                  onClick={() =>
                    setActiveFaq(
                      activeFaq === index ? -1 : index
                    )
                  }
                >

                  <span className="cvc-faq-number">
                    0{index + 1}
                  </span>

                  <span>{faq.question}</span>

                  <div className="cvc-faq-icon">
                    {activeFaq === index
                      ? <Minus size={18} />
                      : <Plus size={18} />}
                  </div>

                </button>

                <div
                  id={`cvc-faq-answer-${index}`}
                  className="cvc-faq-answer"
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
          BOTTOM MESSAGE
      =============================== */}

      <section className="cvc-bottom-section">

        <div className="cvc-container">

          <div className="cvc-bottom-banner">

            <div className="cvc-bottom-icon">
              <Globe2 size={38} strokeWidth={1.5} />
            </div>

            <div className="cvc-bottom-content">

              <h3>
                Technology without boundaries.
              </h3>

              <p>
                Connecting businesses with innovative,
                secure and scalable digital solutions.
              </p>

            </div>

            <Link to="/about" className="cvc-text-link">
              More About Us
              <ArrowUpRight size={19} />
            </Link>

          </div>

        </div>

      </section>

    </div>
  );
};

export default Contact;
