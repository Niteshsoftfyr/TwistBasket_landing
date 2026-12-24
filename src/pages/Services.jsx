import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BarChart3,
  Check,
  Clock3,
  CreditCard,
  HeartHandshake,
  Leaf,
  MapPin,
  PackageCheck,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Store,
  Truck,
  UtensilsCrossed,
  Zap,
} from "lucide-react";
import "./Home.css";
import "./Services.css";

const appUrl = "https://play.google.com/store/apps";

const featurePillars = [
  {
    icon: <Clock3 size={22} strokeWidth={2} aria-hidden="true" />,
    title: "Quick Delivery",
    sub: "Prompt doorstep handoff",
  },
  {
    icon: <ShieldCheck size={22} strokeWidth={2} aria-hidden="true" />,
    title: "Verified Freshness",
    sub: "Quality checked produce",
  },
  {
    icon: <MapPin size={22} strokeWidth={2} aria-hidden="true" />,
    title: "Live GPS Tracking",
    sub: "Real-time rider updates",
  },
  {
    icon: <CreditCard size={22} strokeWidth={2} aria-hidden="true" />,
    title: "Secure Payments",
    sub: "UPI, cards & COD accepted",
  },
];

const servicesList = [
  {
    icon: <UtensilsCrossed size={24} strokeWidth={2} aria-hidden="true" />,
    title: "Cloud Kitchen Food Delivery",
    description:
      "Order hot meals, biryanis, pizzas, burgers, tiffins, and desserts prepared fresh in hygiene-checked cloud kitchens — delivered fast right to your table.",
    tags: ["Hot & Fresh", "Cloud Kitchens"],
  },
  {
    icon: <Store size={24} strokeWidth={2} aria-hidden="true" />,
    title: "Cloud Kitchen & Store Onboarding",
    description:
      "Cloud kitchen operators and local grocery shops can list their menus or products on Twist Basket, accept real-time orders from the vendor portal, and reach nearby customers effortlessly.",
    tags: ["Menu Listing", "Vendor Portal"],
  },
  {
    icon: <Truck size={24} strokeWidth={2} aria-hidden="true" />,
    title: "Doorstep Grocery Delivery",
    description:
      "Get fresh vegetables, seasonal fruits, dairy essentials, and pantry staples delivered directly to your doorstep on a schedule that fits your life.",
    tags: ["Same-Day Delivery", "Contactless Option"],
  },
  {
    icon: <Store size={24} strokeWidth={2} aria-hidden="true" />,
    title: "Local Storefront Network",
    description:
      "Empowering trusted neighbourhood grocery shops with modern digital storefronts, catalog tools, and instant connection to local shoppers.",
    tags: ["Local Merchants", "Community First"],
  },
  {
    icon: <PackageCheck size={24} strokeWidth={2} aria-hidden="true" />,
    title: "Smart Inventory & Stock Alerts",
    description:
      "Real-time product availability tracking, smart low-stock notifications, and automated restocking tools keep your favourite items in stock.",
    tags: ["Real-Time Stock", "No Stockouts"],
  },
  {
    icon: <Smartphone size={24} strokeWidth={2} aria-hidden="true" />,
    title: "Intuitive Shopper & Driver App",
    description:
      "A seamless mobile experience with rapid product search, live order updates, scheduled orders, and clear delivery directions for drivers.",
    tags: ["Easy Ordering", "Live Updates"],
  },
  {
    icon: <CreditCard size={24} strokeWidth={2} aria-hidden="true" />,
    title: "Flexible & Safe Payments",
    description:
      "Encrypted transactions with zero hidden charges. Support for UPI, debit & credit cards, net banking, mobile wallets, and cash on delivery.",
    tags: ["Encrypted", "Zero Hidden Fees"],
  },
  {
    icon: <BarChart3 size={24} strokeWidth={2} aria-hidden="true" />,
    title: "Merchant Insights & Analytics",
    description:
      "Clear, actionable sales reports, demand forecasting, and inventory analysis that help local store owners optimize and grow their business.",
    tags: ["Growth Insights", "Daily Reports"],
  },
];

const processSteps = [
  {
    number: "01",
    title: "Choose groceries or food",
    description:
      "Browse fresh vegetables, fruits, dairy, pantry items, or hot meals from trusted cloud kitchens.",
  },
  {
    number: "02",
    title: "Place order in taps",
    description:
      "Review your basket, pick your preferred delivery time, and check out with multiple secure payment methods.",
  },
  {
    number: "03",
    title: "Freshly prepared & packed",
    description:
      "Our cloud kitchen and store partners prepare or handpick your order with clean, hygienic packaging.",
  },
  {
    number: "04",
    title: "Prompt doorstep arrival",
    description:
      "Track your order live as our courteous delivery rider brings your fresh groceries straight to your home.",
  },
];

const whyChooseList = [
  {
    icon: <Leaf size={24} strokeWidth={2} aria-hidden="true" />,
    title: "Uncompromised Freshness",
    description:
      "Every single batch of greens and produce is verified daily for freshness, crispness, and taste.",
  },
  {
    icon: <Store size={24} strokeWidth={2} aria-hidden="true" />,
    title: "Hyper-Local Partnering",
    description:
      "We source from your immediate neighbourhood, ensuring the shortest transit distance and fastest arrival.",
  },
  {
    icon: <HeartHandshake size={24} strokeWidth={2} aria-hidden="true" />,
    title: "Helpful Human Support",
    description:
      "Our friendly support team is always just a tap away for quick queries, order updates, or replacements.",
  },
  {
    icon: <ShieldCheck size={24} strokeWidth={2} aria-hidden="true" />,
    title: "Fair & Honest Pricing",
    description:
      "No inflated prices or hidden surge fees. You get reliable, transparent neighbourhood grocery rates.",
  },
];

export default function Services() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="home-page services-page">
      <ServicesHeroSection />
      <FeaturesStripSection />
      <ServicesGridSection />
      <ProcessSection />
      <WhyChooseSection />
      <CallToActionSection />
    </main>
  );
}

function ServicesHeroSection() {
  return (
    <section className="home-hero">
      <div className="home-shell home-hero-grid">
        <div className="home-hero-copy">
          <span className="home-eyebrow">
            <span className="home-eyebrow-dot" />
            Our services & solutions
          </span>
          <h1>
            Smart grocery &amp; kitchen services.
            <br />
            <span>From cloud kitchen to doorstep.</span>
          </h1>
          <p className="home-hero-description">
            Discover how Twist Basket connects cloud kitchens, local grocery
            stores, delivery riders, and households with reliable technology,
            daily freshness, and instant care at every step.
          </p>
          <div className="home-hero-actions">
            <a className="home-button home-button-primary" href="#services-grid">
              Explore services <ArrowRight size={18} aria-hidden="true" />
            </a>
            <Link className="home-button home-button-secondary" to="/contact">
              Partner with us
            </Link>
          </div>
          <div className="home-trust-note">
            <Check size={17} aria-hidden="true" />
            <span>Real-time tracking. Verified freshness. Seamless ordering.</span>
          </div>
        </div>

        {/* HERO SHOWCASE (Image Removed & Rich Content Added) */}
        <div className="services-hero-showcase">
          <div className="services-showcase-header">
            <span className="services-showcase-icon">
              <Sparkles size={22} strokeWidth={2.2} aria-hidden="true" />
            </span>
            <div>
              <span className="services-showcase-badge">Live Platform Services</span>
              <h3>Grocery &amp; Cloud Kitchen Solutions</h3>
            </div>
          </div>

          <div className="services-showcase-grid">
            <div className="services-showcase-card">
              <span className="services-showcase-card-icon">
                <UtensilsCrossed size={20} strokeWidth={2} aria-hidden="true" />
              </span>
              <div>
                <strong>Cloud Kitchen Delivery</strong>
                <p>Launch your delivery-only menu &amp; reach nearby homes.</p>
              </div>
            </div>

            <div className="services-showcase-card">
              <span className="services-showcase-card-icon">
                <Truck size={20} strokeWidth={2} aria-hidden="true" />
              </span>
              <div>
                <strong>Express Dispatch</strong>
                <p>Instant delivery routing straight to your home.</p>
              </div>
            </div>

            <div className="services-showcase-card">
              <span className="services-showcase-card-icon">
                <Store size={20} strokeWidth={2} aria-hidden="true" />
              </span>
              <div>
                <strong>Merchant Network</strong>
                <p>Digital tools for neighbourhood grocers to thrive.</p>
              </div>
            </div>

            <div className="services-showcase-card">
              <span className="services-showcase-card-icon">
                <PackageCheck size={20} strokeWidth={2} aria-hidden="true" />
              </span>
              <div>
                <strong>Live Inventory</strong>
                <p>Real-time item availability with zero guesswork.</p>
              </div>
            </div>

            <div className="services-showcase-card">
              <span className="services-showcase-card-icon">
                <CreditCard size={20} strokeWidth={2} aria-hidden="true" />
              </span>
              <div>
                <strong>Secure Checkout</strong>
                <p>Instant UPI, cards, and cash on delivery options.</p>
              </div>
            </div>
          </div>

          <div className="services-showcase-footer">
            <div className="services-status-pill">
              <span className="services-status-dot" />
              <span>All grocery systems active & operational</span>
            </div>
            <span className="services-rating-badge">★ 4.9 Rating</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function FeaturesStripSection() {
  return (
    <section className="services-features-strip">
      <div className="home-shell">
        <div className="services-features-grid">
          {featurePillars.map(({ icon, title, sub }) => (
            <div className="services-feature-item" key={title}>
              <span className="services-feature-icon">{icon}</span>
              <div>
                <span className="services-feature-title">{title}</span>
                <span className="services-feature-sub">{sub}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServicesGridSection() {
  return (
    <section className="services-grid-section" id="services-grid">
      <div className="home-shell">
        <div className="home-section-heading home-centered-heading">
          <p className="home-kicker">What we offer</p>
          <h2>Comprehensive solutions for everyday shopping.</h2>
          <p>
            From daily household essentials to merchant management, explore
            everything Twist Basket brings to your neighbourhood.
          </p>
        </div>
        <div className="services-cards-grid">
          {servicesList.map(({ icon, title, description, tags }) => (
            <article className="services-card" key={title}>
              <span className="services-card-icon">{icon}</span>
              <h3>{title}</h3>
              <p>{description}</p>
              <div className="services-card-tags">
                {tags.map((tag) => (
                  <span className="services-tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProcessSection() {
  return (
    <section className="services-process-section">
      <div className="home-shell">
        <div className="home-section-heading home-centered-heading">
          <p className="home-kicker">Simple process</p>
          <h2>From your screen to your kitchen in 4 steps.</h2>
          <p>
            A clear, dependable routine that takes the effort out of grocery shopping.
          </p>
        </div>
        <div className="services-process-grid">
          {processSteps.map(({ number, title, description }) => (
            <article className="services-process-card" key={number}>
              <div className="services-process-header">
                <span className="services-process-number">{number}</span>
                <ShoppingBag size={20} strokeWidth={2} color="#5a657a" />
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyChooseSection() {
  return (
    <section className="services-why-section">
      <div className="home-shell">
        <div className="home-section-heading home-centered-heading">
          <p className="home-kicker">Why choose us</p>
          <h2>The Twist Basket advantage.</h2>
          <p>
            Quality produce, local community care, and modern grocery convenience.
          </p>
        </div>
        <div className="services-why-grid">
          {whyChooseList.map(({ icon, title, description }) => (
            <article className="home-benefit-card" key={title}>
              <span className="home-benefit-icon">{icon}</span>
              <h3>{title}</h3>
              <p>{description}</p>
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
