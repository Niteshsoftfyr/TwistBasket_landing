import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Smartphone, Zap } from "lucide-react";
import logo from "../assets/twist-basket-logo.jpg";

const PLAY_STORE_URL = "https://play.google.com/store/apps";

const navItems = [
  { label: "Home", to: "/", sectionId: "top" },
  { label: "How It Works", to: "/#how-it-works", sectionId: "how-it-works" },
  { label: "Categories", to: "/#categories", sectionId: "categories" },
  { label: "Cloud Kitchens", to: "/#food-delivery", sectionId: "food-delivery" },
  { label: "Partner With Us", to: "/#partners", sectionId: "partners" },
  { label: "Contact", to: "/contact" },
];

const sectionIds = ["how-it-works", "categories", "food-delivery", "partners"];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("top");
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 16);

      if (location.pathname !== "/") return;

      const probe = y + 180;
      let current = "top";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= probe) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [location.pathname]);

  useEffect(() => {
    setMenuOpen(false);
    if (location.pathname === "/") {
      if (location.hash) {
        setActiveSection(location.hash.slice(1));
      } else {
        setActiveSection("top");
      }
    }
  }, [location.pathname, location.hash]);

  const handleAnchorClick = (e, item) => {
    if (item.to === "/" && location.pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      setActiveSection("top");
      setMenuOpen(false);
      return;
    }
    if (item.to.startsWith("/#") && location.pathname === "/") {
      e.preventDefault();
      const id = item.to.slice(2);
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        setActiveSection(id);
      }
      setMenuOpen(false);
    }
  };

  const isNavItemActive = (item) => {
    if (location.pathname === "/") {
      if (item.sectionId) {
        return activeSection === item.sectionId;
      }
      return false;
    }
    return location.pathname === item.to;
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 border-t-[3px] border-t-brand ${
        scrolled
          ? "bg-surface/95 backdrop-blur-md shadow-soft border-b border-line py-2.5"
          : "bg-canvas/95 backdrop-blur-md border-b border-line/70 py-3.5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Brand */}
        <Link
          to="/"
          onClick={(e) => handleAnchorClick(e, navItems[0])}
          className="inline-flex items-center gap-3 group focus:outline-none"
          aria-label="Twist Basket home"
        >
          <div className="w-11 h-11 rounded-2xl overflow-hidden bg-[#FFF8E2] ring-2 ring-brand/25 shadow-sm transition-transform duration-200 group-hover:scale-105">
            <img
              src={logo}
              alt="Twist Basket logo"
              className="w-full h-full object-contain p-0.5"
            />
          </div>
          <div className="leading-tight">
            <span className="flex items-center gap-1.5 text-xl font-extrabold tracking-tight text-ink">
              <span>
                <span className="text-brand">Twist</span> Basket
              </span>
              <span className="hidden sm:inline-flex items-center gap-0.5 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-fresh-tint text-fresh-dark">
                <Zap className="w-2.5 h-2.5 fill-current" /> Instant
              </span>
            </span>
            <span className="block text-[11px] font-medium text-muted">
              Groceries &amp; cloud kitchens
            </span>
          </div>
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary">
          {navItems.map((item) => {
            const isActive = isNavItemActive(item);

            return (
              <Link
                key={item.label}
                to={item.to}
                onClick={(e) => handleAnchorClick(e, item)}
                className={`relative text-sm font-semibold py-1 transition-colors ${
                  isActive
                    ? "text-brand font-bold"
                    : "text-ink/80 hover:text-brand"
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-brand-bright to-brand" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-3">
          <a
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 text-sm font-bold px-5 py-2.5 rounded-xl bg-gradient-to-r from-brand to-brand-bright text-white shadow-brand hover:from-brand-dark hover:to-brand transition-all duration-200 hover:-translate-y-0.5"
          >
            <Smartphone className="w-4 h-4" />
            Get the App
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl bg-ink/5 text-ink hover:bg-brand-tint hover:text-brand transition-colors"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden bg-surface border-t border-line shadow-card">
          <nav
            className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1"
            aria-label="Mobile"
          >
            {navItems.map((item) => {
              const isActive = isNavItemActive(item);
              return (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={(e) => handleAnchorClick(e, item)}
                  className={`px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${
                    isActive
                      ? "bg-brand-tint text-brand font-bold"
                      : "text-ink hover:bg-brand-tint/60 hover:text-brand"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="pt-2 mt-2 border-t border-line flex flex-col gap-2">
              <Link
                to="/privacy"
                className="px-4 py-2.5 rounded-xl text-sm font-medium text-muted hover:text-ink hover:bg-canvas transition-colors"
              >
                Privacy Policy
              </Link>
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-brand to-brand-bright text-white font-bold text-sm px-5 py-3 rounded-xl hover:from-brand-dark hover:to-brand transition-colors"
              >
                <Smartphone className="w-4 h-4" />
                Download Twist Basket App
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
