import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Bell,
  CalendarClock,
  CheckCircle2,
  ChevronDown,
  Clock,
  Coffee,
  Cookie,
  CupSoda,
  FileText,
  Flame,
  Gift,
  Headphones,
  Leaf,
  MapPin,
  Milk,
  PackageCheck,
  Pizza,
  RefreshCw,
  Search,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Smartphone,
  Sparkles,
  Store,
  Tag,
  TrendingUp,
  Truck,
  UtensilsCrossed,
  Wallet,
  Zap,
} from "lucide-react";

import appHome from "../assets/twist-app-home.jpg";
import appProduce from "../assets/twist-app-produce.jpg";
import appCategories from "../assets/twist-app-categories.jpg";
import foodBanner from "../assets/twist-cloud-kitchen-banner.jpg";
import logo from "../assets/twist-basket-logo.jpg";

const PLAY_STORE_URL = "https://play.google.com/store/apps";

const categories = [
  {
    name: "Fruits & Vegetables",
    desc: "Farm-fresh picks, onions, potatoes & leafy greens",
    icon: Leaf,
    bg: "bg-fresh-tint",
    iconColor: "text-fresh-dark",
    badge: "Fresh Daily",
  },
  {
    name: "Dairy, Bread & Eggs",
    desc: "Curd, butter, paneer, bread, eggs & dairy essentials",
    icon: Milk,
    bg: "bg-brand-tint",
    iconColor: "text-ink",
  },
  {
    name: "Snacks & Munchies",
    desc: "Chips, biscuits, namkeen & evening cravings",
    icon: Cookie,
    bg: "bg-orange-50",
    iconColor: "text-orange-600",
  },
  {
    name: "Cold Drinks & Juices",
    desc: "Soft drinks, fresh juices, lassi & hydration",
    icon: CupSoda,
    bg: "bg-sky-50",
    iconColor: "text-sky-600",
  },
  {
    name: "Instant & Frozen Food",
    desc: "Noodles, pasta, ready-to-cook & quick meals",
    icon: Flame,
    bg: "bg-offer-tint",
    iconColor: "text-offer",
  },
  {
    name: "Tea, Coffee & Drinks",
    desc: "Morning chai, filter coffee & health mixes",
    icon: Coffee,
    bg: "bg-amber-50",
    iconColor: "text-amber-800",
  },
  {
    name: "Cleaning & Household",
    desc: "Detergents, dishwash, floor care & home needs",
    icon: Sparkles,
    bg: "bg-teal-50",
    iconColor: "text-teal-700",
  },
  {
    name: "Personal Care",
    desc: "Soaps, shampoos, oral care & everyday grooming",
    icon: ShoppingBag,
    bg: "bg-violet-50",
    iconColor: "text-violet-700",
  },
];

const foodCategories = [
  {
    name: "Biryani & Curries",
    desc: "Hot biryanis, gravies, tandoor & family meal boxes",
    icon: Flame,
    bg: "bg-offer-tint",
    iconColor: "text-offer",
    badge: "Hot & Fresh",
  },
  {
    name: "Pizza & Burgers",
    desc: "Cheesy pizzas, crispy burgers, fries & loaded wraps",
    icon: Pizza,
    bg: "bg-orange-50",
    iconColor: "text-orange-600",
  },
  {
    name: "South Indian & Tiffins",
    desc: "Dosa, idli, vada, rice baths & fresh filter coffee",
    icon: UtensilsCrossed,
    bg: "bg-brand-tint",
    iconColor: "text-ink",
  },
  {
    name: "Sweets & Desserts",
    desc: "Cakes, pastries, ice creams & traditional mithai",
    icon: Sparkles,
    bg: "bg-rose-50",
    iconColor: "text-rose-600",
  },
];

const customerFlowSteps = [
  {
    id: "01",
    short: "Set Address",
    title: "Login with OTP & pin your location",
    desc: "Sign in securely using your phone number OTP. Allow location or drop a pin so Twist Basket instantly unlocks nearby stores, cloud kitchens, and live delivery ETAs.",
    highlights: [
      "Passwordless OTP sign-in",
      "Save Home, Work & custom addresses",
      "Auto-detect nearby serviceable stores",
    ],
    icon: MapPin,
    screen: appHome,
    screenLabel: "Home & Location Picker",
  },
  {
    id: "02",
    short: "Browse & Pick",
    title: "Shop groceries & hot food in one app",
    desc: "Explore 8+ grocery categories, browse hot dishes from trusted cloud kitchens, compare discounts, and wishlist your favourites effortlessly.",
    highlights: [
      "Farm-fresh produce & cloud kitchen menus",
      "Filter, sort & smart search in one app",
      "Instant add-to-cart with live prices",
    ],
    icon: Search,
    screen: appProduce,
    screenLabel: "Fruits & Vegetables View",
  },
  {
    id: "03",
    short: "Cart & Pay",
    title: "Apply coupons & check out in seconds",
    desc: "Review your basket, apply coupon codes or cashback wallet balance, and pay smoothly using Razorpay (UPI, cards, netbanking) or Cash on Delivery.",
    highlights: [
      "Instant coupons & cashback rewards",
      "Secured by Razorpay + COD option",
      "Clear breakdown with digital invoice",
    ],
    icon: ShoppingCart,
    screen: appCategories,
    screenLabel: "Categories & Quick Add",
  },
  {
    id: "04",
    short: "Live Delivery",
    title: "Track your rider straight to your door",
    desc: "Get live order status updates via SMS and push notifications as your local Twist Basket delivery partner picks up and brings your order right to your doorstep.",
    highlights: [
      "Real-time push & SMS status alerts",
      "Past orders & 1-tap reorder",
      "In-app help & support tickets anytime",
    ],
    icon: Truck,
    screen: appHome,
    screenLabel: "Live Updates & Reorder",
  },
];

const features = [
  {
    icon: Zap,
    title: "Instant Express Delivery",
    desc: "Neighbourhood stores packed fast and dispatched with local riders so you never wait hours for essentials.",
    color: "bg-brand-tint text-ink",
  },
  {
    icon: Leaf,
    title: "Freshness & Quality First",
    desc: "Carefully selected produce, daily groceries, and freshly prepared meals from trusted neighbourhood partners.",
    color: "bg-fresh-tint text-fresh-dark",
  },
  {
    icon: Wallet,
    title: "Wallet, Coupons & Cashback",
    desc: "Save more on every basket with promo codes, cashback credits, and Referral rewards with friends.",
    color: "bg-amber-50 text-amber-800",
  },
  {
    icon: ShieldCheck,
    title: "Safe Razorpay & COD Payments",
    desc: "Pay securely via UPI, debit/credit cards, or netbanking through Razorpay — or choose Cash on Delivery.",
    color: "bg-sky-50 text-sky-700",
  },
  {
    icon: RefreshCw,
    title: "1-Tap Reorder & Invoices",
    desc: "Your past orders stay organized so you can repeat your weekly grocery list and download PDF invoices anytime.",
    color: "bg-violet-50 text-violet-700",
  },
  {
    icon: Headphones,
    title: "In-App Support Tickets",
    desc: "Missing an item or need help with an order? Raise a support ticket right inside the app for quick resolution.",
    color: "bg-offer-tint text-offer",
  },
];

const appScreens = [
  {
    img: appHome,
    title: "Smart Home & Live ETA",
    subtitle: "Search, banners, deals & nearby picks",
  },
  {
    img: appProduce,
    title: "Fresh Produce & Deals",
    subtitle: "Sub-categories, discounts, filters & 1-tap add",
  },
  {
    img: appCategories,
    title: "All Categories in One Tap",
    subtitle: "Clean grid covering groceries, snacks & home care",
  },
];

const faqs = [
  {
    q: "Can I order both groceries and cloud kitchen food on Twist Basket?",
    a: "Yes! Twist Basket is a 2-in-1 neighbourhood platform where you can order farm-fresh groceries AND freshly cooked meals from trusted cloud kitchens — all from one simple app.",
  },
  {
    q: "How can cloud kitchens or local stores list on Twist Basket?",
    a: "Cloud kitchen operators and local grocery/kirana stores can partner with Twist Basket to list their menu or products, accept real-time orders through our vendor dashboard, and deliver fast with Twist Basket riders. Reach out via our Contact page to get onboarded.",
  },
  {
    q: "How fast does Twist Basket deliver my order?",
    a: "Twist Basket partners with nearby stores, cloud kitchens, and local delivery riders to deliver your orders fast — with express ETA shown live right at the top of the app based on your location.",
  },
  {
    q: "What payment methods are supported?",
    a: "You can pay securely online via Razorpay (UPI, debit/credit cards, wallets, netbanking) or use your Twist Basket wallet balance, coupons, and Cash on Delivery (COD) where available.",
  },
  {
    q: "How do I track my order or get help?",
    a: "You receive real-time SMS and push notifications for every order stage. If you ever face an issue with an item or delivery, you can raise a support ticket directly inside the app or reach us through the Contact page.",
  },
  {
    q: "How does Twist Basket protect my personal data?",
    a: "We use encrypted HTTPS/TLS connections, never store full card details (all payments go through Razorpay), and never sell your personal information. You can read our complete Privacy Policy anytime.",
    hasPrivacyLink: true,
  },
];

export default function Home() {
  const [activeStep, setActiveStep] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);

  const currentFlow = customerFlowSteps[activeStep];

  return (
    <main className="bg-canvas text-ink">
      {/* 1. HERO SECTION */}
      <section className="relative bg-gradient-to-br from-[#FFF4DE] via-[#FFE7C2] to-[#FFD59E] overflow-hidden pt-10 pb-20 lg:pt-14 lg:pb-24">
        <div className="absolute inset-0 grid-pattern opacity-50 pointer-events-none" />
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-white/40 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-brand/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-ink text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-soft mb-6">
                <span className="w-2 h-2 rounded-full bg-fresh animate-pulse" />
                Groceries &amp; Cloud Kitchens in One App
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-ink leading-[1.08]">
                Fresh groceries &amp; hot meals.
                <br />
                Delivered in{" "}
                <span className="relative inline-block">
                  <span className="relative z-10 text-brand">minutes.</span>
                  <span className="absolute left-0 bottom-1 w-full h-3 bg-white/70 -rotate-1 rounded-full -z-0" />
                </span>
              </h1>

              <p className="mt-6 text-base sm:text-lg text-ink/80 font-medium max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Order farm-fresh fruits, vegetables, daily essentials &amp; freshly
                cooked meals from trusted cloud kitchens — all delivered fast in
                one app. Cloud kitchens can also launch &amp; scale online.
              </p>

              {/* CTAs */}
              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
                <a
                  href={PLAY_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-brand to-brand-bright text-white font-bold text-sm sm:text-base px-7 py-4 rounded-2xl shadow-brand hover:from-brand-dark hover:to-brand hover:-translate-y-0.5 transition-all"
                >
                  <Smartphone className="w-5 h-5" />
                  Download Twist Basket
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="#partners"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-ink text-white font-bold text-sm sm:text-base px-7 py-4 rounded-2xl hover:bg-ink-light hover:-translate-y-0.5 transition-all shadow-soft"
                >
                  <Store className="w-4 h-4 text-brand-bright" />
                  List Kitchen / Store
                </a>
              </div>

              {/* Trust Badges */}
              <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2.5 text-xs sm:text-sm font-semibold text-ink/85">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-fresh-dark" />
                  Groceries + Cloud Kitchens
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-fresh-dark" />
                  Instant local delivery
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-fresh-dark" />
                  Razorpay & COD
                </span>
              </div>
            </div>

            {/* Right Phone Mockup */}
            <div className="lg:col-span-5 flex justify-center relative">
              <div className="relative w-[265px] sm:w-[295px]">
                {/* Soft ring behind phone */}
                <div className="absolute inset-0 -m-6 rounded-[3.2rem] bg-white/40 blur-2xl -z-10" />

                <div className="phone-frame">
                  <div className="phone-screen">
                    <img
                      src={appHome}
                      alt="Twist Basket customer mobile app home screen showing instant delivery and fresh groceries"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>

                {/* Floating badge top-left */}
                <div className="hidden sm:flex items-center gap-2.5 absolute -left-20 lg:-left-28 top-20 bg-surface px-4 py-3 rounded-2xl shadow-card border border-line animate-float-slow">
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-fresh opacity-75" />
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-fresh" />
                  </span>
                  <div className="leading-tight">
                    <div className="text-xs font-extrabold text-ink">
                      Instant Delivery
                    </div>
                    <div className="text-[11px] text-muted">
                      Express delivery
                    </div>
                  </div>
                </div>

                {/* Floating badge bottom-right */}
                <div className="hidden sm:flex items-center gap-2.5 absolute -right-20 lg:-right-28 bottom-16 bg-surface px-4 py-3 rounded-2xl shadow-card border border-line animate-float-delayed">
                  <span className="w-9 h-9 rounded-xl bg-brand-tint flex items-center justify-center text-ink">
                    <UtensilsCrossed className="w-5 h-5" />
                  </span>
                  <div className="leading-tight">
                    <div className="text-xs font-extrabold text-ink">
                      Groceries + Food
                    </div>
                    <div className="text-[11px] text-muted">
                      All in one app
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. QUICK STATS STRIP */}
      <section className="bg-ink text-white border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 text-center">
            {[
              { value: "2-in-1", label: "Groceries & Cloud Kitchen Food", icon: UtensilsCrossed },
              { value: "Instant", label: "Quick Doorstep Delivery", icon: Zap },
              { value: "8+", label: "Daily Grocery Categories", icon: ShoppingBag },
              { value: "100%", label: "Safe Razorpay & COD", icon: ShieldCheck },
            ].map(({ value, label, icon: Icon }) => (
              <div key={label} className="flex flex-col items-center gap-1.5">
                <div className="inline-flex items-center gap-2 text-brand-bright text-2xl sm:text-3xl font-extrabold tracking-tight">
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                  {value}
                </div>
                <div className="text-xs sm:text-sm text-white/70 font-medium">
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE CUSTOMER FLOW */}
      <section id="how-it-works" className="py-20 lg:py-24 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-fresh-dark bg-fresh-tint px-3.5 py-1.5 rounded-full">
              Simple Customer Flow
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold tracking-tight text-ink">
              From craving to doorstep in 4 easy steps
            </h2>
            <p className="mt-3 text-sm sm:text-base text-muted">
              Click any step below to see exactly how ordering works inside the
              Twist Basket app.
            </p>
          </div>

          {/* Step selector pills */}
          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-3">
            {customerFlowSteps.map((step, idx) => {
              const Icon = step.icon;
              const isSelected = activeStep === idx;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className={`text-left p-4 rounded-2xl border transition-all duration-200 ${
                    isSelected
                      ? "bg-ink text-white border-ink shadow-card -translate-y-0.5"
                      : "bg-surface text-ink border-line hover:border-brand hover:bg-brand-tint/30"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span
                      className={`text-xs font-extrabold tracking-wider ${
                        isSelected ? "text-brand-bright" : "text-muted"
                      }`}
                    >
                      STEP {step.id}
                    </span>
                    <Icon
                      className={`w-4 h-4 ${
                        isSelected ? "text-brand-bright" : "text-fresh-dark"
                      }`}
                    />
                  </div>
                  <div className="text-sm sm:text-base font-bold">
                    {step.short}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active step showcase card */}
          <div className="mt-6 bg-surface border border-line rounded-3xl p-6 sm:p-10 shadow-soft">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-ink bg-brand-tint px-3 py-1 rounded-full">
                  Step {currentFlow.id} of 04 · {currentFlow.short}
                </div>
                <h3 className="mt-4 text-2xl sm:text-3xl font-extrabold text-ink leading-tight">
                  {currentFlow.title}
                </h3>
                <p className="mt-4 text-sm sm:text-base text-muted leading-relaxed">
                  {currentFlow.desc}
                </p>

                <ul className="mt-6 space-y-3">
                  {currentFlow.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm font-medium text-ink"
                    >
                      <span className="mt-0.5 w-5 h-5 rounded-full bg-fresh-tint text-fresh-dark flex items-center justify-center shrink-0">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveStep(
                        (prev) => (prev + 1) % customerFlowSteps.length
                      )
                    }
                    className="inline-flex items-center gap-2 bg-brand text-ink font-bold text-sm px-6 py-3 rounded-xl hover:bg-brand-dark transition-colors"
                  >
                    {activeStep === customerFlowSteps.length - 1
                      ? "Restart Flow"
                      : "Next Step"}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <a
                    href={PLAY_STORE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-bold text-ink hover:text-fresh-dark px-4 py-3 transition-colors"
                  >
                    Try it on the app
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Right visual preview */}
              <div className="lg:col-span-5 flex flex-col items-center">
                <div className="relative w-[225px] sm:w-[245px]">
                  <div className="phone-frame">
                    <div className="phone-screen">
                      <img
                        src={currentFlow.screen}
                        alt={currentFlow.screenLabel}
                        className="w-full h-full object-cover object-top transition-all duration-300"
                      />
                    </div>
                  </div>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-muted bg-canvas border border-line px-3 py-1.5 rounded-full">
                  <PackageCheck className="w-3.5 h-3.5 text-fresh-dark" />
                  {currentFlow.screenLabel}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CATEGORIES */}
      <section
        id="categories"
        className="py-20 lg:py-24 bg-surface border-y border-line scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-ink bg-brand-tint px-3.5 py-1.5 rounded-full">
                Everything You Need
              </span>
              <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold tracking-tight text-ink">
                Shop across everyday categories
              </h2>
              <p className="mt-2 text-sm sm:text-base text-muted max-w-xl">
                Groceries, snacks, drinks, household essentials & more — all
                packed fresh and delivered fast.
              </p>
            </div>
            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-fresh-dark hover:text-ink transition-colors shrink-0"
            >
              Browse all in app <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {categories.map(({ name, desc, icon: Icon, bg, iconColor, badge }) => (
              <div
                key={name}
                className="group relative bg-canvas border border-line rounded-2xl p-5 hover:bg-surface hover:shadow-card hover:border-brand/60 hover:-translate-y-1 transition-all duration-200"
              >
                {badge && (
                  <span className="absolute top-4 right-4 text-[10px] font-bold uppercase tracking-wider bg-ink text-brand-bright px-2.5 py-1 rounded-full">
                    {badge}
                  </span>
                )}
                <div
                  className={`w-12 h-12 rounded-2xl ${bg} ${iconColor} flex items-center justify-center mb-4 transition-transform duration-200 group-hover:scale-110`}
                >
                  <Icon className="w-6 h-6" strokeWidth={2} />
                </div>
                <h3 className="text-base font-bold text-ink">{name}</h3>
                <p className="mt-1.5 text-xs sm:text-sm text-muted leading-relaxed">
                  {desc}
                </p>
              </div>
            ))}
          </div>

          {/* Food & Cloud Kitchen Categories Row */}
          <div className="mt-12 pt-10 border-t border-line">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-offer bg-offer-tint px-3 py-1 rounded-full">
                  <UtensilsCrossed className="w-3.5 h-3.5" />
                  From Cloud Kitchens
                </span>
                <h3 className="mt-2.5 text-2xl font-extrabold tracking-tight text-ink">
                  Craving something hot? Order from cloud kitchens too.
                </h3>
              </div>
              <a
                href="#food-delivery"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-ink hover:text-offer transition-colors shrink-0"
              >
                Explore cloud kitchens <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {foodCategories.map(({ name, desc, icon: Icon, bg, iconColor, badge }) => (
                <div
                  key={name}
                  className="group relative bg-canvas border border-line rounded-2xl p-5 hover:bg-surface hover:shadow-card hover:border-offer/40 hover:-translate-y-1 transition-all duration-200"
                >
                  {badge && (
                    <span className="absolute top-4 right-4 text-[10px] font-bold uppercase tracking-wider bg-offer text-white px-2.5 py-1 rounded-full">
                      {badge}
                    </span>
                  )}
                  <div
                    className={`w-12 h-12 rounded-2xl ${bg} ${iconColor} flex items-center justify-center mb-4 transition-transform duration-200 group-hover:scale-110`}
                  >
                    <Icon className="w-6 h-6" strokeWidth={2} />
                  </div>
                  <h4 className="text-base font-bold text-ink">{name}</h4>
                  <p className="mt-1.5 text-xs sm:text-sm text-muted leading-relaxed">
                    {desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4B. CLOUD KITCHEN FOOD DELIVERY */}
      <section id="food-delivery" className="py-16 lg:py-20 bg-canvas scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-surface border border-line rounded-[2rem] overflow-hidden shadow-card">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
              {/* Left Banner Image */}
              <div className="lg:col-span-6 p-5 sm:p-6 lg:p-8 flex items-center justify-center bg-gradient-to-br from-[#FFF1E0] via-[#FFF8EA] to-surface">
                <div className="relative w-full rounded-2xl overflow-hidden shadow-card">
                  <img
                    src={foodBanner}
                    alt="Twist Basket Cloud Kitchen Fresh Food Delivery — pizza, burger and biryani prepared fresh for delivery"
                    className="w-full h-auto block object-cover"
                  />
                </div>
              </div>

              {/* Right Content */}
              <div className="lg:col-span-6 p-8 sm:p-10 lg:p-12">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-offer bg-offer-tint px-3.5 py-1.5 rounded-full">
                  <UtensilsCrossed className="w-3.5 h-3.5" />
                  Cloud Kitchen Food Delivery
                </span>
                <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold tracking-tight text-ink leading-tight">
                  Freshly cooked cloud kitchen meals, straight to your door.
                </h2>
                <p className="mt-4 text-sm sm:text-base text-muted leading-relaxed">
                  No dine-in overhead, no juggling separate apps. Discover
                  hygiene-first cloud kitchens on Twist Basket, browse live
                  menus and meal combos, and get hot food delivered fast.
                </p>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {[
                    "Hot meals from cloud kitchens",
                    "Hygiene-checked prep & packaging",
                    "Fast pickup by Twist Basket riders",
                    "One app for food & groceries",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2.5 text-sm font-semibold text-ink"
                    >
                      <CheckCircle2 className="w-4 h-4 text-fresh-dark shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href={PLAY_STORE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-ink text-white font-bold text-sm px-6 py-3.5 rounded-xl hover:bg-ink-light transition-colors shadow-soft"
                  >
                    Order on Twist Basket
                    <ArrowRight className="w-4 h-4 text-brand-bright" />
                  </a>
                  <a
                    href="#partners"
                    className="inline-flex items-center gap-2 bg-brand-tint text-brand font-bold text-sm px-5 py-3.5 rounded-xl hover:bg-brand hover:text-white transition-colors"
                  >
                    Run a Cloud Kitchen?
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. REAL APP SCREENSHOTS SHOWCASE */}
      <section className="py-20 lg:py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-fresh-dark bg-fresh-tint px-3.5 py-1.5 rounded-full">
              Inside The App
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold tracking-tight text-ink">
              Clean, fast & made for effortless shopping
            </h2>
            <p className="mt-3 text-sm sm:text-base text-muted">
              A peek at the real Twist Basket mobile experience — no clutter,
              instant discounts, and one-tap reordering.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12 items-end">
            {appScreens.map((screen, index) => (
              <div
                key={screen.title}
                className={`flex flex-col items-center ${
                  index === 1 ? "md:-translate-y-4" : ""
                }`}
              >
                <div
                  className={`w-[235px] sm:w-[255px] transition-transform duration-300 hover:-translate-y-2 ${
                    index === 1 ? "md:w-[270px]" : ""
                  }`}
                >
                  <div className="phone-frame">
                    <div className="phone-screen">
                      <img
                        src={screen.img}
                        alt={screen.title}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                  </div>
                </div>
                <div className="mt-5 text-center">
                  <h3 className="text-base font-bold text-ink">
                    {screen.title}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-muted max-w-[240px]">
                    {screen.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. WHY CUSTOMERS LOVE TWIST BASKET */}
      <section className="py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-ink bg-brand-tint px-3.5 py-1.5 rounded-full">
              Built For Convenience
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold tracking-tight text-ink">
              Everything you need for a smoother daily shop
            </h2>
            <p className="mt-3 text-sm sm:text-base text-muted">
              More than just fast delivery — Twist Basket brings savings,
              transparency, and reliability together in one app.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map(({ icon: Icon, title, desc, color }) => (
              <div
                key={title}
                className="bg-surface border border-line rounded-2xl p-6 shadow-sm hover:shadow-card hover:border-brand/50 transition-all duration-200"
              >
                <div
                  className={`w-12 h-12 rounded-2xl ${color} flex items-center justify-center mb-5`}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-ink">{title}</h3>
                <p className="mt-2 text-sm text-muted leading-relaxed">
                  {desc}
                </p>
              </div>
            ))}
          </div>

          {/* Bonus perks strip */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { icon: Tag, text: "Exclusive weekend super-saving deals" },
              { icon: Gift, text: "Refer friends & earn wallet rewards" },
              { icon: FileText, text: "Instant digital GST invoices in app" },
            ].map(({ icon: Icon, text }) => (
              <div
                key={text}
                className="flex items-center gap-3 bg-brand-tint/60 border border-brand/30 rounded-2xl px-5 py-3.5 text-sm font-semibold text-ink"
              >
                <Icon className="w-5 h-5 text-ink shrink-0" />
                <span>{text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7B. PARTNER WITH TWIST BASKET (CLOUD KITCHENS & LOCAL STORES) */}
      <section
        id="partners"
        className="py-20 lg:py-24 bg-brand-tint/45 border-y border-line scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest bg-ink text-brand-bright px-3.5 py-1.5 rounded-full">
              <Store className="w-3.5 h-3.5" />
              Mixed Business Platform · For Partners
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold tracking-tight text-ink">
              Grow your cloud kitchen or local store with Twist Basket
            </h2>
            <p className="mt-3 text-sm sm:text-base text-muted leading-relaxed">
              Twist Basket connects nearby customers with both delivery-only
              cloud kitchens and neighbourhood grocery stores. List your
              products, manage orders in real time, and let our riders handle
              delivery.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Cloud Kitchens Card */}
            <div className="bg-surface border border-line rounded-3xl p-7 sm:p-9 shadow-soft flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-4 mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-offer-tint text-offer flex items-center justify-center">
                    <UtensilsCrossed className="w-6 h-6" />
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider bg-offer-tint text-offer px-3 py-1 rounded-full">
                    For Cloud Kitchens
                  </span>
                </div>
                <h3 className="text-2xl font-extrabold text-ink">
                  Scale your delivery-only kitchen online
                </h3>
                <p className="mt-2.5 text-sm text-muted leading-relaxed">
                  Reach hungry customers around your delivery zone without
                  building your own fleet or app.
                </p>

                <ul className="mt-6 space-y-3">
                  {[
                    "Launch menus, multi-brand concepts, combos & prices easily",
                    "Instant kitchen order alerts inside the Vendor Portal",
                    "Dedicated Twist Basket riders for fast pickup & drop",
                    "Clear sales analytics, commissions & payout tracking",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm font-medium text-ink"
                    >
                      <CheckCircle2 className="w-4 h-4 text-fresh-dark mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto bg-ink text-white font-bold text-sm px-6 py-3.5 rounded-xl hover:bg-ink-light transition-colors"
                >
                  Partner Your Cloud Kitchen
                  <ArrowRight className="w-4 h-4 text-brand-bright" />
                </Link>
              </div>
            </div>

            {/* Grocery / Kirana Stores Card */}
            <div className="bg-surface border border-line rounded-3xl p-7 sm:p-9 shadow-soft flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-4 mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-fresh-tint text-fresh-dark flex items-center justify-center">
                    <Store className="w-6 h-6" />
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider bg-fresh-tint text-fresh-dark px-3 py-1 rounded-full">
                    For Grocery & Kirana Stores
                  </span>
                </div>
                <h3 className="text-2xl font-extrabold text-ink">
                  Take your local store online in minutes
                </h3>
                <p className="mt-2.5 text-sm text-muted leading-relaxed">
                  Sell fresh produce, dairy, and daily essentials to nearby homes
                  with quick delivery and repeat local orders.
                </p>

                <ul className="mt-6 space-y-3">
                  {[
                    "Manage catalog, discounts & live stock effortlessly",
                    "Reach repeat neighbourhood grocery shoppers daily",
                    "Generate bag QR codes, barcodes & digital invoices",
                    "Track daily earnings, settlements & repeat buyers",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm font-medium text-ink"
                    >
                      <CheckCircle2 className="w-4 h-4 text-fresh-dark mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto bg-gradient-to-r from-brand to-brand-bright text-white font-bold text-sm px-6 py-3.5 rounded-xl hover:from-brand-dark hover:to-brand transition-colors shadow-brand"
                >
                  List Your Grocery Store
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* 3-Step Partner Onboarding Strip */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                step: "01",
                icon: Store,
                title: "Register & List Products",
                desc: "Share your cloud kitchen menu or store inventory with our team to go live quickly.",
              },
              {
                step: "02",
                icon: Bell,
                title: "Accept Live Orders",
                desc: "Receive real-time orders on your vendor dashboard and prepare items smoothly.",
              },
              {
                step: "03",
                icon: TrendingUp,
                title: "Deliver & Grow Revenue",
                desc: "Twist Basket riders deliver fast while you track payouts, offers & repeat orders.",
              },
            ].map(({ step, icon: Icon, title, desc }) => (
              <div
                key={step}
                className="bg-surface/90 border border-line rounded-2xl p-5 flex items-start gap-4"
              >
                <div className="w-10 h-10 rounded-xl bg-ink text-brand-bright flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-extrabold uppercase tracking-wider text-fresh-dark">
                    Step {step}
                  </div>
                  <h4 className="text-sm font-bold text-ink mt-0.5">{title}</h4>
                  <p className="text-xs text-muted mt-1 leading-relaxed">
                    {desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FAQs */}
      <section
        id="faqs"
        className="py-20 lg:py-24 bg-surface border-t border-line scroll-mt-20"
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-fresh-dark bg-fresh-tint px-3.5 py-1.5 rounded-full">
              Got Questions?
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold tracking-tight text-ink">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className={`border rounded-2xl transition-colors ${
                    isOpen
                      ? "bg-canvas border-brand"
                      : "bg-canvas/60 border-line hover:border-ink/20"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="text-sm sm:text-base font-bold text-ink">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-ink shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-sm text-muted leading-relaxed">
                      {faq.a}
                      {faq.hasPrivacyLink && (
                        <>
                          {" "}
                          <Link
                            to="/privacy"
                            className="font-semibold text-fresh-dark underline underline-offset-2 hover:text-ink"
                          >
                            View Privacy Policy
                          </Link>
                          .
                        </>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. FINAL DOWNLOAD CTA */}
      <section className="py-16 lg:py-20 bg-canvas">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative bg-gradient-to-br from-brand-bright via-brand to-[#E04E00] rounded-[2rem] p-8 sm:p-12 lg:p-16 overflow-hidden shadow-brand">
            <div className="absolute inset-0 grid-pattern opacity-30 pointer-events-none" />
            <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
              <div className="flex flex-col lg:flex-row items-center gap-6">
                <div className="w-20 h-20 rounded-3xl overflow-hidden bg-[#FFF8E2] ring-4 ring-white/60 shadow-card shrink-0">
                  <img
                    src={logo}
                    alt="Twist Basket app icon"
                    className="w-full h-full object-contain p-1"
                  />
                </div>
                <div>
                  <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                    Your next grocery &amp; meal order starts now.
                  </h2>
                  <p className="mt-2 text-sm sm:text-base font-medium text-white/90 max-w-xl">
                    Download Twist Basket on Google Play for fresh groceries &amp;
                    hot cloud kitchen meals — or partner with us to grow your
                    business.
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
                <a
                  href={PLAY_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 bg-ink text-white font-bold text-sm sm:text-base px-8 py-4 rounded-2xl shadow-card hover:bg-ink-light hover:-translate-y-0.5 transition-all"
                >
                  <Smartphone className="w-5 h-5 text-brand-bright" />
                  Get it on Google Play
                  <ArrowRight className="w-4 h-4" />
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 bg-white/90 text-ink font-bold text-sm sm:text-base px-6 py-4 rounded-2xl border border-ink/10 hover:bg-white transition-all"
                >
                  Partner With Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
