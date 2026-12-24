import React from "react";
import { Link } from "react-router-dom";
import { Mail, Globe, Phone, ShieldCheck, ArrowUpRight, Zap } from "lucide-react";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";
import logo from "../assets/twist-basket-logo.jpg";

const PLAY_STORE_URL = "https://play.google.com/store/apps";

const companyLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Twist Basket" },
  { to: "/services", label: "Our Services" },
  { to: "/#partners", label: "Partner With Us" },
  { to: "/contact", label: "Contact Us" },
];

const legalLinks = [
  { to: "/privacy", label: "Privacy Policy" },
  { to: "/terms", label: "Terms & Conditions" },
  { to: "/refund", label: "Returns & Refunds" },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-white relative overflow-hidden">
      {/* Top accent strip */}
      <div className="h-1.5 w-full bg-gradient-to-r from-brand via-brand-bright to-fresh" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand column */}
          <div className="lg:col-span-5">
            <Link
              to="/"
              className="inline-flex items-center gap-3 group"
              aria-label="Twist Basket home"
            >
              <div className="w-12 h-12 rounded-2xl overflow-hidden bg-[#FFF8E2] ring-2 ring-white/20">
                <img
                  src={logo}
                  alt="Twist Basket logo"
                  className="w-full h-full object-contain p-0.5"
                />
              </div>
              <div>
                <div className="text-2xl font-extrabold tracking-tight text-white group-hover:text-brand-bright transition-colors">
                  <span className="text-brand-bright">Twist</span> Basket
                </div>
                <div className="inline-flex items-center gap-1 text-xs font-medium text-brand-bright">
                  <Zap className="w-3 h-3 fill-current" /> Groceries &amp; Cloud Kitchen Delivery
                </div>
              </div>
            </Link>

            <p className="mt-5 text-sm text-white/70 leading-relaxed max-w-sm">
              One neighbourhood app for farm-fresh groceries, daily essentials,
              and freshly prepared meals from trusted cloud kitchens — plus a
              dedicated platform for cloud kitchens &amp; store owners to grow online.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-brand to-brand-bright text-white font-bold text-xs sm:text-sm px-4 py-2.5 rounded-xl hover:from-brand-dark hover:to-brand transition-colors"
              >
                Get it on Google Play
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-fresh bg-fresh/15 px-3 py-2 rounded-xl border border-fresh/25">
                <ShieldCheck className="w-3.5 h-3.5" /> Secured by Razorpay
              </span>
            </div>
          </div>

          {/* Explore */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-widest text-brand-bright mb-4">
              Explore
            </h3>
            <ul className="space-y-3">
              {companyLinks.map(({ to, label }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="text-sm text-white/75 hover:text-brand-bright transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-widest text-brand-bright mb-4">
              Legal &amp; Policies
            </h3>
            <ul className="space-y-3">
              {legalLinks.map(({ to, label }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="text-sm text-white/75 hover:text-brand-bright transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-widest text-brand-bright mb-4">
              Support
            </h3>
            <ul className="space-y-3.5 text-sm text-white/75">
              <li className="inline-flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-brand-bright">
                  <Mail className="w-4 h-4" />
                </span>
                <span className="text-white/60">Email: Coming soon</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-brand-bright">
                  <Phone className="w-4 h-4" />
                </span>
                <span className="text-white/60">Phone: Coming soon</span>
              </li>
              <li>
                <a
                  href="#/"
                  onClick={(e) => e.preventDefault()}
                  className="inline-flex items-center gap-2.5 text-white/60 hover:text-brand-bright transition-colors"
                >
                  <span className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-brand-bright">
                    <Globe className="w-4 h-4" />
                  </span>
                  Website: Coming soon
                </a>
              </li>
            </ul>

            {/* Social Links (placeholders for now) */}
            <div className="mt-5 flex items-center gap-2.5">
              {[
                { label: "Facebook", icon: FaFacebookF },
                { label: "Instagram", icon: FaInstagram },
                { label: "Twitter", icon: FaTwitter },
              ].map(({ label, icon: Icon }) => (
                <a
                  key={label}
                  href="#/"
                  onClick={(e) => e.preventDefault()}
                  aria-label={`${label} (coming soon)`}
                  title={`${label} link coming soon`}
                  className="w-9 h-9 rounded-xl bg-white/10 text-white/75 hover:bg-brand hover:text-white flex items-center justify-center transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
            <p className="mt-4 text-xs text-white/50">
              Need help with an order? Raise a ticket right inside the Twist
              Basket app.
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/55">
          <div className="text-center sm:text-left space-y-1">
            <p>© {new Date().getFullYear()} Twist Basket. All rights reserved.</p>
            <p className="text-white/60">
              Developed by{" "}
              <a
                href="https://softfyr.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-brand-bright hover:text-white underline underline-offset-2 transition-colors"
              >
                SoftFYR Technologies
              </a>
            </p>
          </div>
          <div className="flex items-center gap-5">
            <Link to="/privacy" className="hover:text-brand-bright transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-brand-bright transition-colors">
              Terms
            </Link>
            <Link to="/refund" className="hover:text-brand-bright transition-colors">
              Refunds
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
