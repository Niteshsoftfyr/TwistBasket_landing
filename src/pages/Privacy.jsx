import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Calendar,
  Globe,
  Lock,
  Mail,
  ShieldCheck,
  Smartphone,
  Trash2,
} from "lucide-react";

const sections = [
  {
    id: "information-we-collect",
    title: "1. Information We Collect",
    intro: "We collect the following information when you use Twist Basket:",
    bullets: [
      {
        label: "Phone number",
        text: "Used for account login via OTP verification.",
      },
      {
        label: "Name",
        text: "Used to personalise your account and delivery experience.",
      },
      {
        label: "Delivery address",
        text: "Used to deliver your orders to the correct location.",
      },
      {
        label: "Precise location",
        text: "Used to identify your delivery location and show nearby stores.",
      },
      {
        label: "Order / purchase history",
        text: "Used to show your past orders and enable reordering.",
      },
      {
        label: "Payment information",
        text: "Processed securely through Razorpay; we do not store full card details.",
      },
    ],
  },
  {
    id: "how-we-use",
    title: "2. How We Use Your Information",
    intro: "We use the information we collect to:",
    bullets: [
      { text: "Create and manage your account." },
      { text: "Process and deliver your orders." },
      { text: "Send order status updates and notifications via SMS/push." },
      { text: "Improve app performance and user experience." },
      { text: "Comply with legal obligations." },
    ],
  },
  {
    id: "information-sharing",
    title: "3. Information Sharing",
    intro: "We share your information only as necessary:",
    bullets: [
      {
        label: "Delivery partners",
        text: "We share your name, phone number, and delivery address to fulfil your order.",
      },
      {
        label: "Payment processor (Razorpay)",
        text: "Payment details are processed by Razorpay under their privacy policy.",
      },
      {
        label: "Legal compliance",
        text: "We may disclose information if required by law or government authority.",
      },
    ],
    callout: "We do not sell your personal information to third parties.",
  },
  {
    id: "data-retention",
    title: "4. Data Retention",
    intro:
      "We retain your data as long as your account is active. You may request deletion at any time (see Section 6).",
  },
  {
    id: "data-security",
    title: "5. Data Security",
    intro:
      "All data transmitted between the app and our servers is encrypted using HTTPS/TLS. We implement industry-standard security measures to protect your information.",
  },
  {
    id: "account-deletion",
    title: "6. Account & Data Deletion",
    intro:
      "You may request deletion of your account and associated data by contacting us via our official support email (coming soon) or the Contact page with your registered phone number. We will process your request within 30 days.",
    highlight: true,
  },
  {
    id: "childrens-privacy",
    title: "7. Children's Privacy",
    intro:
      "Twist Basket is not intended for children under 13. We do not knowingly collect data from children under 13.",
  },
  {
    id: "changes",
    title: "8. Changes to This Policy",
    intro:
      "We may update this privacy policy from time to time. We will notify you of significant changes via the app or email.",
  },
  {
    id: "contact-us",
    title: "9. Contact Us",
    intro: "For any privacy-related questions or requests, please reach out:",
    contact: true,
  },
];

const POLICY_DATE = import.meta.env.VITE_LEGAL_POLICY_DATE || "November 24, 2026";

export default function Privacy() {
  return (
    <main className="bg-canvas text-ink min-h-screen">
      {/* Header Banner */}
      <section className="relative bg-gradient-to-br from-[#FFF4DE] via-[#FFE7C2] to-[#FFD59E] border-b border-line overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-40 pointer-events-none" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-bold text-ink/80 hover:text-brand mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Twist Basket Home
          </Link>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 bg-ink text-brand-bright text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full mb-4">
                <ShieldCheck className="w-3.5 h-3.5" />
                Legal & Privacy
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-ink">
                Privacy Policy
              </h1>
              <p className="mt-3 text-sm sm:text-base font-medium text-ink/80 max-w-2xl">
                How Twist Basket collects, uses, and protects your personal data.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 text-xs font-semibold">
              <span className="inline-flex items-center gap-1.5 bg-white/90 text-ink px-3.5 py-2 rounded-xl border border-ink/10 shadow-sm">
                <Calendar className="w-3.5 h-3.5 text-fresh-dark" />
                Effective: {POLICY_DATE}
              </span>
              <span className="inline-flex items-center gap-1.5 bg-white/90 text-ink px-3.5 py-2 rounded-xl border border-ink/10 shadow-sm">
                <Smartphone className="w-3.5 h-3.5 text-fresh-dark" />
                Twist Basket App
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Body Content */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Sidebar TOC */}
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-24 bg-surface border border-line rounded-3xl p-6 shadow-soft">
              <h2 className="text-xs font-extrabold uppercase tracking-widest text-muted mb-4">
                Quick Navigation
              </h2>
              <nav className="space-y-1.5" aria-label="Privacy policy sections">
                {sections.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="block px-3.5 py-2 rounded-xl text-sm font-semibold text-ink/80 hover:text-ink hover:bg-brand-tint transition-colors"
                  >
                    {section.title}
                  </a>
                ))}
              </nav>

              <div className="mt-6 pt-5 border-t border-line">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-fresh-tint text-fresh-dark flex items-center justify-center shrink-0">
                    <Lock className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-ink">
                      Your privacy matters
                    </div>
                    <p className="text-xs text-muted mt-0.5 leading-relaxed">
                      We encrypt all data via HTTPS/TLS and never sell your
                      information.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* Policy Sections */}
          <div className="lg:col-span-8 space-y-5">
            {sections.map((section) => (
              <article
                key={section.id}
                id={section.id}
                className={`scroll-mt-24 rounded-3xl p-6 sm:p-8 border transition-colors ${
                  section.highlight
                    ? "bg-brand-tint/45 border-brand/60 shadow-soft"
                    : "bg-surface border-line shadow-sm"
                }`}
              >
                <div className="flex items-start gap-3">
                  {section.highlight && (
                    <span className="w-9 h-9 rounded-xl bg-brand text-ink flex items-center justify-center shrink-0 mt-0.5">
                      <Trash2 className="w-4 h-4" />
                    </span>
                  )}
                  <div className="flex-1">
                    <h2 className="text-lg sm:text-xl font-extrabold text-ink">
                      {section.title}
                    </h2>
                    <p className="mt-2.5 text-sm sm:text-base text-muted leading-relaxed">
                      {section.intro}
                    </p>

                    {section.bullets && (
                      <ul className="mt-4 space-y-2.5">
                        {section.bullets.map((item, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-3 text-sm text-ink/90 leading-relaxed"
                          >
                            <span className="w-2 h-2 rounded-full bg-brand mt-2 shrink-0" />
                            <span>
                              {item.label ? (
                                <>
                                  <strong className="font-bold text-ink">
                                    {item.label}:
                                  </strong>{" "}
                                  {item.text}
                                </>
                              ) : (
                                item.text
                              )}
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {section.callout && (
                      <div className="mt-5 inline-flex items-center gap-2 bg-fresh-tint text-fresh-dark border border-fresh/25 text-sm font-bold px-4 py-2.5 rounded-2xl">
                        <ShieldCheck className="w-4 h-4 shrink-0" />
                        {section.callout}
                      </div>
                    )}

                    {section.contact && (
                      <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        <div className="flex items-center gap-3 p-4 rounded-2xl bg-canvas border border-line">
                          <span className="w-10 h-10 rounded-xl bg-brand-tint text-ink flex items-center justify-center shrink-0">
                            <Mail className="w-5 h-5" />
                          </span>
                          <div>
                            <div className="text-xs font-semibold text-muted">
                              Email Support
                            </div>
                            <div className="text-sm font-bold text-ink/70">
                              Coming soon
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-3 p-4 rounded-2xl bg-canvas border border-line">
                          <span className="w-10 h-10 rounded-xl bg-fresh-tint text-fresh-dark flex items-center justify-center shrink-0">
                            <Globe className="w-5 h-5" />
                          </span>
                          <div>
                            <div className="text-xs font-semibold text-muted">
                              Website
                            </div>
                            <div className="text-sm font-bold text-ink/70">
                              Coming soon
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            ))}

            {/* Bottom company attribution */}
            <div className="text-center pt-4 text-xs text-muted">
              App: <strong className="text-ink">Twist Basket</strong>{" "}
              · Last Updated: {POLICY_DATE}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
