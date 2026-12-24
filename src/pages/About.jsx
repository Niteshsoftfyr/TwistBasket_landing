import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Check,
  Clock3,
  HeartHandshake,
  Leaf,
  PackageCheck,
  Rocket,
  ShieldCheck,
  ShoppingBasket,
  Sparkles,
  Store,
  Target,
  TrendingUp,
  Zap,
} from "lucide-react";
import "./Home.css";
import "./About.css";

const appUrl = "https://play.google.com/store/apps";

const stats = [
  {
    icon: <ShoppingBasket size={23} strokeWidth={2} aria-hidden="true" />,
    number: "10K+",
    label: "Orders delivered",
  },
  {
    icon: <PackageCheck size={23} strokeWidth={2} aria-hidden="true" />,
    number: "2,500+",
    label: "Products listed",
  },
  {
    icon: <Clock3 size={23} strokeWidth={2} aria-hidden="true" />,
    number: "99%",
    label: "On-time delivery",
  },
  {
    icon: <ShieldCheck size={23} strokeWidth={2} aria-hidden="true" />,
    number: "4.9★",
    label: "Customer rating",
  },
];

const storyBadges = [
  "Verified local suppliers",
  "Daily freshness checks",
  "Transparent pricing",
  "Prompt doorstep dispatch",
];

const missionVision = [
  {
    icon: <Target size={26} strokeWidth={2} aria-hidden="true" />,
    title: "Our Mission",
    description:
      "To create a smarter, faster, and more accessible grocery and cloud kitchen ecosystem that delivers farm-fresh essentials and hot meals to every doorstep while giving local kitchens and retailers sustainable growth.",
  },
  {
    icon: <Rocket size={26} strokeWidth={2} aria-hidden="true" />,
    title: "Our Vision",
    description:
      "To become the most trusted neighbourhood grocery and cloud kitchen delivery platform — celebrated for uncompromising freshness, hygiene-first kitchens, transparent pricing, and genuine community empowerment.",
  },
];

const coreValues = [
  {
    icon: <Leaf size={24} strokeWidth={2} aria-hidden="true" />,
    title: "Freshness First",
    description:
      "We prioritize peak quality and freshness at every step — from supplier sourcing straight to your kitchen table.",
  },
  {
    icon: <Zap size={24} strokeWidth={2} aria-hidden="true" />,
    title: "Speed & Reliability",
    description:
      "Fast packing and intelligent dispatch ensure your daily essentials arrive right when you need them most.",
  },
  {
    icon: <HeartHandshake size={24} strokeWidth={2} aria-hidden="true" />,
    title: "Trust & Transparency",
    description:
      "Accurate weights, honest pricing, and friendly customer support. Zero hidden charges or surprises, ever.",
  },
  {
    icon: <TrendingUp size={24} strokeWidth={2} aria-hidden="true" />,
    title: "Community Growth",
    description:
      "We champion neighbourhood store owners and create dependable, rewarding opportunities for delivery champions.",
  },
];

const ecosystemSteps = [
  {
    number: "01",
    title: "Local stores & cloud kitchens",
    description:
      "Neighbourhood grocers and delivery-only cloud kitchens list quality produce and fresh meals, manage real-time inventory, and reach thousands of nearby households.",
  },
  {
    number: "02",
    title: "Dedicated delivery champions",
    description:
      "Our delivery fleet receives optimized routes and prompt dispatch alerts to ensure safe, careful doorstep handoffs.",
  },
  {
    number: "03",
    title: "Happy everyday shoppers",
    description:
      "Families browse favourite staples, place orders in taps, track dispatches live, and enjoy fresh groceries in minutes.",
  },
];

export default function About() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="home-page about-page">
      <AboutHeroSection />
      <StatsSection />
      <StorySection />
      <MissionVisionSection />
      <ValuesSection />
      <EcosystemSection />
      <CallToActionSection />
    </main>
  );
}

function AboutHeroSection() {
  return (
    <section className="home-hero">
      <div className="home-shell home-hero-grid">
        <div className="home-hero-copy">
          <span className="home-eyebrow">
            <span className="home-eyebrow-dot" />
            Your neighbourhood grocery partner
          </span>
          <h1>
            Fresh groceries &amp; kitchens.
            <br />
            <span>Built for community.</span>
          </h1>
          <p className="home-hero-description">
            At Twist Basket, we believe getting fresh produce, everyday
            essentials, and hot cloud kitchen meals should be simple, reliable,
            and delightful. We connect local stores, cloud kitchens, delivery
            teams, and households in one smart app.
          </p>
          <div className="home-hero-actions">
            <a className="home-button home-button-primary" href="#story">
              Explore our story <ArrowRight size={18} aria-hidden="true" />
            </a>
            <Link className="home-button home-button-secondary" to="/services">
              Our services
            </Link>
          </div>
          <div className="home-trust-note">
            <Check size={17} aria-hidden="true" />
            <span>Locally sourced. Carefully packed. Delivered fresh.</span>
          </div>
        </div>

        {/* HERO SHOWCASE (Image Removed & Rich Content Added) */}
        <div className="hero-content-showcase">
          <div className="hero-showcase-header">
            <span className="hero-showcase-icon">
              <Sparkles size={22} strokeWidth={2.2} aria-hidden="true" />
            </span>
            <div>
              <span className="hero-showcase-badge">The Twist Basket Standard</span>
              <h3>Freshness & Care in Every Bag</h3>
            </div>
          </div>

          <div className="hero-showcase-grid">
            <div className="hero-showcase-card">
              <span className="hero-showcase-card-icon">
                <Leaf size={20} strokeWidth={2} aria-hidden="true" />
              </span>
              <div>
                <strong>100% Farm-Fresh</strong>
                <p>Direct daily sourcing with strict quality inspections.</p>
              </div>
            </div>

            <div className="hero-showcase-card">
              <span className="hero-showcase-card-icon">
                <Store size={20} strokeWidth={2} aria-hidden="true" />
              </span>
              <div>
                <strong>Local Store Network</strong>
                <p>Empowering neighbourhood grocers and local vendors.</p>
              </div>
            </div>

            <div className="hero-showcase-card">
              <span className="hero-showcase-card-icon">
                <Clock3 size={20} strokeWidth={2} aria-hidden="true" />
              </span>
              <div>
                <strong>Prompt Dispatch</strong>
                <p>Optimized route delivery straight to your doorstep.</p>
              </div>
            </div>

            <div className="hero-showcase-card">
              <span className="hero-showcase-card-icon">
                <ShieldCheck size={20} strokeWidth={2} aria-hidden="true" />
              </span>
              <div>
                <strong>Fair & Clear Pricing</strong>
                <p>Zero surge pricing, honest weights & transparent bills.</p>
              </div>
            </div>
          </div>

          <div className="hero-showcase-footer">
            <div className="hero-status-pill">
              <span className="hero-status-dot" />
              <span>Active in local wards & communities</span>
            </div>
            <span className="hero-rating-badge">★ 4.9 Rating</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function StatsSection() {
  return (
    <section className="about-stats-section">
      <div className="home-shell">
        <div className="about-stats-grid">
          {stats.map(({ icon, number, label }) => (
            <div className="about-stat-card" key={label}>
              <span className="about-stat-icon">{icon}</span>
              <div>
                <span className="about-stat-number">{number}</span>
                <span className="about-stat-label">{label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function StorySection() {
  return (
    <section className="about-story-section" id="story">
      <div className="home-shell about-story-grid">
        <div className="about-story-copy">
          <p className="home-kicker">Who we are</p>
          <h2>A fresher way to shop, right around the corner.</h2>
          <p>
            Twist Basket was founded with a singular purpose: to make daily
            grocery runs and fresh meal ordering effortless while uplifting
            neighbourhood merchants and cloud kitchens. We noticed that
            households were juggling multiple apps for fresh food and everyday
            essentials.
          </p>
          <p>
            We set out to create a better alternative — a hyper-local network
            that brings crisp vegetables, seasonal fruits, pantry staples,
            dairy, and hot delivery-only meals straight from trusted local
            stores and cloud kitchens to your door in record time.
          </p>
          <p>
            Every order placed on Twist Basket supports local grocers and chefs,
            empowers our delivery riders, and guarantees your family gets
            handpicked, quality-checked food they can trust.
          </p>
          <div className="about-badges">
            {storyBadges.map((badge) => (
              <span className="about-badge" key={badge}>
                <Check size={15} aria-hidden="true" />
                <span>{badge}</span>
              </span>
            ))}
          </div>
        </div>

        {/* STORY SHOWCASE (Image Removed & Rich Content Added) */}
        <div className="about-story-showcase">
          <div className="about-showcase-banner">
            <span className="home-kicker">Our Community Impact</span>
            <h3>Built for real neighbourhood change.</h3>
            <p>
              Connecting local growers, mom-and-pop grocers, and families through
              smart logistics and fair commerce.
            </p>
          </div>

          <div className="about-showcase-metrics">
            <div className="about-metric-card">
              <strong className="about-metric-value">10,000+</strong>
              <span className="about-impact-label">Orders delivered</span>
            </div>
            <div className="about-metric-card">
              <strong className="about-metric-value">250+</strong>
              <span className="about-impact-label">Local partners</span>
            </div>
            <div className="about-metric-card">
              <strong className="about-metric-value">99.4%</strong>
              <span className="about-impact-label">Freshness score</span>
            </div>
            <div className="about-metric-card">
              <strong className="about-metric-value">24 / 7</strong>
              <span className="about-impact-label">Dedicated support</span>
            </div>
          </div>

          <div className="about-showcase-highlight">
            <HeartHandshake size={24} className="about-highlight-icon" aria-hidden="true" />
            <p>
              “We believe healthy communities start with fresh groceries and
              support for local shopkeepers.”
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function MissionVisionSection() {
  return (
    <section className="about-mission-section">
      <div className="home-shell">
        <div className="home-section-heading home-centered-heading">
          <p className="home-kicker">Our purpose</p>
          <h2>Driven by freshness, trust, and care.</h2>
          <p>The commitments guiding every single order at Twist Basket.</p>
        </div>
        <div className="about-mission-grid">
          {missionVision.map(({ icon, title, description }) => (
            <article className="about-mission-card" key={title}>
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

function ValuesSection() {
  return (
    <section className="about-values-section">
      <div className="home-shell">
        <div className="home-section-heading home-centered-heading">
          <p className="home-kicker">What we stand for</p>
          <h2>Values that shape every delivery.</h2>
          <p>Four core promises we keep to our customers, riders, and partners.</p>
        </div>
        <div className="about-values-grid">
          {coreValues.map(({ icon, title, description }) => (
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

function EcosystemSection() {
  return (
    <section className="home-steps-section">
      <div className="home-shell home-steps-grid">
        <div className="home-section-heading home-steps-heading">
          <p className="home-kicker">A connected ecosystem</p>
          <h2>Three pillars of the Twist Basket experience.</h2>
          <p>
            How local stores, cloud kitchens, delivery champions, and everyday
            shoppers come together seamlessly.
          </p>
          <a className="home-button home-button-primary" href={appUrl}>
            Shop with Twist Basket <ArrowRight size={18} aria-hidden="true" />
          </a>
        </div>
        <div className="home-steps-list">
          {ecosystemSteps.map(({ number, title, description }) => (
            <article className="home-step" key={number}>
              <span className="home-step-number">{number}</span>
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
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
