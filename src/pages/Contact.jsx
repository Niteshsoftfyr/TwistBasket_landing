import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram } from "react-icons/fa";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Clock3,
  Globe,
  HeartHandshake,
  Mail,
  MapPin,
  MessageCircle,
  PhoneCall,
  Send,
  ShieldCheck,
  Sparkles,
  ThumbsUp,
} from "lucide-react";
import "./Home.css";
import "./Contact.css";

const appUrl = "https://play.google.com/store/apps";

const contactChannels = [
  {
    icon: <Mail size={22} strokeWidth={2} aria-hidden="true" />,
    title: "Email Support",
    value: "Coming soon",
    sub: "Official email will be added soon",
    link: "#contact-form",
  },
  {
    icon: <PhoneCall size={22} strokeWidth={2} aria-hidden="true" />,
    title: "Phone Support",
    value: "Coming soon",
    sub: "Helpline number will be added soon",
    link: "#contact-form",
  },
  {
    icon: <Clock3 size={22} strokeWidth={2} aria-hidden="true" />,
    title: "Support Desk",
    value: "24/7 Always Active",
    sub: "Dedicated grocery & cloud kitchen support",
    link: "#contact-form",
  },
];

const quickFacts = [
  {
    icon: <Clock3 size={18} strokeWidth={2} aria-hidden="true" />,
    title: "Response Time",
    desc: "Replies typically within 24 hours",
  },
  {
    icon: <ThumbsUp size={18} strokeWidth={2} aria-hidden="true" />,
    title: "Customer Rating",
    desc: "4.9★ positive experience score",
  },
  {
    icon: <Globe size={18} strokeWidth={2} aria-hidden="true" />,
    title: "Multi-Language",
    desc: "Assistance in English, Hindi & regional languages",
  },
  {
    icon: <ShieldCheck size={18} strokeWidth={2} aria-hidden="true" />,
    title: "Secure Communication",
    desc: "All messages and data are encrypted",
  },
];

const faqs = [
  {
    q: "How quickly does Twist Basket support respond?",
    a: "Our customer service team typically answers emails and messages within 24 hours, seven days a week.",
  },
  {
    q: "Can I track my grocery or cloud kitchen order live?",
    a: "Yes! As soon as your items are prepared, packed, and dispatched, a live tracking link activates in your Twist Basket app.",
  },
  {
    q: "Is customer care really available around the clock?",
    a: "Yes, our operational desk runs 24/7 to help resolve order adjustments, cancellations, and delivery updates without delays.",
  },
  {
    q: "How can cloud kitchens or local stores partner with Twist Basket?",
    a: "Simply send us an inquiry through this form or reach out to our onboarding team. We'll connect with you within 24 hours.",
  },
];

const socialLinks = [
  {
    icon: <FaFacebookF />,
    name: "Facebook",
    link: "#/",
  },
  {
    icon: <FaInstagram />,
    name: "Instagram",
    link: "#/",
  },
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;

    const name = formData.name.trim();
    const email = formData.email.trim();
    const phone = formData.phone.trim();
    const subject = formData.subject.trim();
    const message = formData.message.trim();

    if (!name || !email || !message) {
      setErrorMsg("Please fill in your name, email, and message.");
      return;
    }

    setSubmitting(true);
    setSubmitted(false);
    setErrorMsg("");

    try {
      const apiBase =
        import.meta.env.VITE_BACKEND_URL ||
        import.meta.env.VITE_API_BASE_URL ||
        "";
      if (!apiBase) {
        setErrorMsg(
          "Contact backend is not configured yet. Please check back soon!"
        );
        return;
      }
      const response = await fetch(`${apiBase}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, subject, message }),
      });

      let payload = null;
      try {
        payload = await response.json();
      } catch {
        payload = null;
      }

      if (!response.ok) {
        if (response.status === 429) {
          setErrorMsg(
            payload?.error || "Too many contact submissions. Please try again later."
          );
          return;
        }
        const validationErrors = Array.isArray(payload?.errors)
          ? payload.errors.map((item) => item?.msg).filter(Boolean).join(", ")
          : "";
        setErrorMsg(
          validationErrors ||
            payload?.error ||
            payload?.message ||
            "Unable to send your message. Please try again."
        );
        return;
      }

      setSubmitted(true);
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });
    } catch {
      setErrorMsg("Network error. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="home-page contact-page">
      <ContactHeroSection />
      <ContactChannelsSection />
      <ContactMainSection
        formData={formData}
        handleChange={handleChange}
        handleSubmit={handleSubmit}
        submitted={submitted}
        submitting={submitting}
        errorMsg={errorMsg}
      />
      <FaqSection />
      <CallToActionSection />
    </main>
  );
}

function ContactHeroSection() {
  return (
    <section className="home-hero">
      <div className="home-shell home-hero-grid">
        <div className="home-hero-copy">
          <span className="home-eyebrow">
            <span className="home-eyebrow-dot" />
            Contact Twist Basket team
          </span>
          <h1>
            We're here to help.
            <br />
            <span>Get in touch today.</span>
          </h1>
          <p className="home-hero-description">
            Have a question about an order, want to list your cloud kitchen or
            grocery store on Twist Basket, or need quick support? Our friendly
            team is always ready to assist you.
          </p>
          <div className="home-hero-actions">
            <a className="home-button home-button-primary" href="#contact-form">
              Send a message <ArrowRight size={18} aria-hidden="true" />
            </a>
            <Link className="home-button home-button-secondary" to="/services">
              Explore services
            </Link>
          </div>
          <div className="home-trust-note">
            <Check size={17} aria-hidden="true" />
            <span>Quick replies. Dedicated team. 24/7 care.</span>
          </div>
        </div>

        {/* HERO SHOWCASE (Image Removed & Rich Content Added) */}
        <div className="contact-hero-showcase">
          <div className="contact-showcase-header">
            <span className="contact-showcase-icon">
              <Sparkles size={22} strokeWidth={2.2} aria-hidden="true" />
            </span>
            <div>
              <span className="contact-showcase-badge">Always Ready to Help</span>
              <h3>Fast & Dedicated Assistance</h3>
            </div>
          </div>

          <div className="contact-showcase-grid">
            <div className="contact-showcase-card">
              <span className="contact-showcase-card-icon">
                <Clock3 size={20} strokeWidth={2} aria-hidden="true" />
              </span>
              <div>
                <strong>24-Hour Replies</strong>
                <p>Prompt attention to all inquiries & orders.</p>
              </div>
            </div>

            <div className="contact-showcase-card">
              <span className="contact-showcase-card-icon">
                <HeartHandshake size={20} strokeWidth={2} aria-hidden="true" />
              </span>
              <div>
                <strong>Dedicated Care</strong>
                <p>Real support from people who care about your shop.</p>
              </div>
            </div>

            <div className="contact-showcase-card">
              <span className="contact-showcase-card-icon">
                <ShieldCheck size={20} strokeWidth={2} aria-hidden="true" />
              </span>
              <div>
                <strong>Order Resolution</strong>
                <p>Instant help with replacements & refunds.</p>
              </div>
            </div>

            <div className="contact-showcase-card">
              <span className="contact-showcase-card-icon">
                <MessageCircle size={20} strokeWidth={2} aria-hidden="true" />
              </span>
              <div>
                <strong>Multi-Channel</strong>
                <p>Reach us by email, phone, or in-app support.</p>
              </div>
            </div>
          </div>

          <div className="contact-showcase-footer">
            <div className="contact-status-pill">
              <span className="contact-status-dot" />
              <span>Customer desk active 24/7 across local wards</span>
            </div>
            <span className="contact-rating-badge">★ 4.9 Rating</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactChannelsSection() {
  return (
    <section className="contact-channels-section">
      <div className="home-shell">
        <div className="contact-channels-grid">
          {contactChannels.map(({ icon, title, value, sub, link }) => (
            <a className="contact-channel-card" href={link} key={title}>
              <span className="contact-channel-icon">{icon}</span>
              <div>
                <span className="contact-channel-title">{title}</span>
                <strong className="contact-channel-val">{value}</strong>
                <span className="contact-channel-sub">{sub}</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactMainSection({
  formData,
  handleChange,
  handleSubmit,
  submitted,
  submitting,
  errorMsg,
}) {
  return (
    <section className="contact-main-section" id="contact-form">
      <div className="home-shell contact-main-grid">
        {/* Form Container */}
        <div className="contact-form-card">
          <p className="home-kicker">Send a message</p>
          <h2>Tell us how we can help.</h2>
          <p>
            Whether you have order feedback, general inquiries, or merchant
            partnership proposals, leave us a note below.
          </p>

          {errorMsg && (
            <div
              className="contact-error-banner"
              role="alert"
              style={{
                backgroundColor: "#FEF2F2",
                color: "#B91C1C",
                border: "1px solid #FECACA",
                borderRadius: "12px",
                padding: "12px 16px",
                marginBottom: "16px",
                fontSize: "0.95rem",
              }}
            >
              <span>{errorMsg}</span>
            </div>
          )}

          {submitted && (
            <div className="contact-success-banner" role="alert">
              <CheckCircle2 size={20} aria-hidden="true" />
              <span>Thank you! Your message has been sent successfully. We'll reply shortly.</span>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="contact-form-row">
              <div className="contact-form-group">
                <label className="contact-form-label" htmlFor="contact-name">
                  Full Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  className="contact-form-input"
                  required
                />
              </div>
              <div className="contact-form-group">
                <label className="contact-form-label" htmlFor="contact-phone">
                  Phone Number
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 XXXXX XXXXX"
                  className="contact-form-input"
                />
              </div>
            </div>

            <div className="contact-form-row">
              <div className="contact-form-group">
                <label className="contact-form-label" htmlFor="contact-email">
                  Email Address *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="name@example.com"
                  className="contact-form-input"
                  required
                />
              </div>
              <div className="contact-form-group">
                <label className="contact-form-label" htmlFor="contact-subject">
                  Subject *
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="How can we assist you?"
                  className="contact-form-input"
                  required
                />
              </div>
            </div>

            <div className="contact-form-group">
              <label className="contact-form-label" htmlFor="contact-message">
                Message *
              </label>
              <textarea
                id="contact-message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Share more details about your inquiry..."
                className="contact-form-textarea"
                rows={5}
                required
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="contact-submit-btn"
            >
              <Send size={18} aria-hidden="true" />
              {submitting ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>

        {/* Sidebar Info */}
        <aside className="contact-sidebar">
          {/* Location Card (Placeholder) */}
          <div className="contact-side-card">
            <h3>Find Our Operations Hub</h3>
            <div className="rounded-xl border border-line bg-canvas p-8 text-center">
              <MapPin
                size={28}
                className="mx-auto text-fresh-dark mb-2"
                aria-hidden="true"
              />
              <p className="text-sm font-bold text-ink">Location Coming Soon</p>
              <p className="text-xs text-muted mt-1">
                Office address and map details will be added here soon.
              </p>
            </div>
          </div>

          {/* Quick Facts */}
          <div className="contact-side-card">
            <h3>Quick Facts</h3>
            <div>
              {quickFacts.map(({ icon, title, desc }) => (
                <div className="contact-fact-item" key={title}>
                  <span className="contact-fact-icon">{icon}</span>
                  <div>
                    <strong className="contact-fact-title">{title}</strong>
                    <span className="contact-fact-desc">{desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Social Channels */}
          <div className="contact-side-card">
            <h3>Follow Twist Basket</h3>
            <div className="contact-social-row">
              {socialLinks.map(({ icon, name, link }) => (
                <a
                  key={name}
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-social-btn"
                  aria-label={name}
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}

function FaqSection() {
  return (
    <section className="contact-faq-section">
      <div className="home-shell">
        <div className="home-section-heading home-centered-heading">
          <p className="home-kicker">Got questions?</p>
          <h2>Frequently asked questions.</h2>
          <p>Quick answers to common questions about shopping and cloud kitchen delivery with Twist Basket.</p>
        </div>
        <div className="contact-faq-grid">
          {faqs.map(({ q, a }) => (
            <article className="contact-faq-card" key={q}>
              <h4>{q}</h4>
              <p>{a}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function CallToActionSection() {
  return (
    <section className="home-cta-section">
      <div className="home-shell home-cta-content">
        <div>
          <p className="home-kicker">Make room for what matters</p>
          <h2>Your next grocery &amp; meal order starts with Twist Basket.</h2>
          <p>Fresh finds and hot cloud kitchen meals are just a few taps away.</p>
        </div>
        <a className="home-button home-button-dark" href={appUrl}>
          Get the Twist Basket app <ArrowRight size={18} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
