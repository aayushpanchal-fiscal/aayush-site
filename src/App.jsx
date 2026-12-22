import React, { useState, useEffect, useMemo } from "react";

const FOCUS_WORDS = [
  "Finance & Markets",
  "Accounting & Tax",
  "Business Models",
  "Venture Building",
];

const CORE_THEMES = [
  {
    code: "01",
    title: "Finance & Capital",
    desc: "Studying how capital flows, how businesses fund growth, and what separates sustainable cash flow from surface-level revenue.",
  },
  {
    code: "02",
    title: "Accounting Clarity",
    desc: "Building a strong foundation in financial statements, ratios, and reporting discipline — the real language behind every balance sheet.",
  },
  {
    code: "03",
    title: "Business & Operations",
    desc: "Exploring unit economics, pricing psychology, margins, and the day-to-day systems that make modern businesses scalable.",
  },
  {
    code: "04",
    title: "Digital Systems",
    desc: "Combining financial thinking with clean web interfaces and practical tools that reduce friction and save time.",
  },
];

const SERVICES_LIST = [
  {
    code: "01",
    title: "Accounting & Tally",
    desc: "Day-to-day bookkeeping, sales & purchase entries, inventory tracking, bank reconciliation, and financial statement preparation in Tally.",
    items: ["Ledger & Group Setup", "Bank Reconciliation (BRS)", "P&L & Balance Sheet"],
  },
  {
    code: "02",
    title: "GST Compliance",
    desc: "End-to-end GST registration and regular return filing support with GSTR-2B reconciliation for small businesses, e-commerce sellers, and restaurants.",
    items: ["GST Registration", "GSTR-1 & GSTR-3B Filing", "2B vs Books Reconciliation"],
  },
  {
    code: "03",
    title: "Income Tax Filing",
    desc: "ITR filing assistance across ITR-1 to ITR-4 for salaried individuals, proprietors, professionals, and capital gains/trading income.",
    items: ["ITR-1 to ITR-4 Filing", "Capital Gains & F&O", "Basic Tax Planning"],
  },
  {
    code: "04",
    title: "Business Registrations",
    desc: "Documentation and portal filing support to get your business registered cleanly and compliantly.",
    items: ["Proprietorship & Partnership", "Private Limited / MSME", "IEC & HUF Setup"],
  },
];

const SELECTED_NOTES = [
  {
    tag: "Capital",
    title: "Cash Flow Over Revenue",
    desc: "Top-line growth validates demand, profit validates pricing, and free cash flow decides who actually survives long term.",
  },
  {
    tag: "Economics",
    title: "Unit Economics First",
    desc: "Scaling a broken margin only multiplies losses. Fix contribution margin and payback period before chasing volume.",
  },
  {
    tag: "Governance",
    title: "Clean Structure Scales",
    desc: "Honest books, clear documentation, and statutory discipline early on remove expensive friction as a venture grows.",
  },
];

const READING_LIST = [
  {
    title: "The Psychology of Money",
    author: "Morgan Housel",
    takeaway: "Behaviour and patience often matter more than pure spreadsheets when compounding capital.",
  },
  {
    title: "Zero to One",
    author: "Peter Thiel",
    takeaway: "Building something genuinely distinct creates far more durable value than competing on thin margins.",
  },
  {
    title: "The Almanack of Naval Ravikant",
    author: "Eric Jorgenson",
    takeaway: "A sharp perspective on leverage, clear judgment, and long-term compounding in work and life.",
  },
];

const MACRO_CONTEXT = [
  {
    metric: "4.3%",
    label: "Fiscal Deficit Target",
    note: "Union Budget FY 2026–27 (BE) of GDP",
  },
  {
    metric: "₹12.2L Cr",
    label: "Capital Expenditure",
    note: "Public infrastructure & growth outlay",
  },
  {
    metric: "55.6%",
    label: "Debt-to-GDP Ratio",
    note: "Moderating from 56.1% (FY26 RE)",
  },
];

const GOV_PORTALS = [
  { name: "Income Tax India", tag: "Direct Tax", href: "https://www.incometax.gov.in/", desc: "e-Filing, PAN & tax updates" },
  { name: "GST Portal", tag: "Indirect Tax", href: "https://www.gst.gov.in/", desc: "Registration, returns & notifications" },
  { name: "MCA Portal", tag: "Corporate", href: "https://www.mca.gov.in/", desc: "Company filings & master data" },
  { name: "Reserve Bank of India", tag: "Banking", href: "https://www.rbi.org.in/", desc: "Monetary policy & macro reports" },
  { name: "SEBI", tag: "Markets", href: "https://www.sebi.gov.in/", desc: "Capital market regulations" },
  { name: "IP India", tag: "Trademarks", href: "https://ipindia.gov.in/", desc: "Brand search & trademark classes" },
];

// Bas href mein apne actual LinkedIn aur X profile links daal dena
const SOCIAL_LINKS = [
  {
    name: "LinkedIn",
    label: "Connect on LinkedIn",
    href: "https://www.linkedin.com/in/aayushpanchal44/",
    icon: (
      <svg className="h-4 w-4 text-[#e5c76b]" fill="currentColor" viewBox="0 0 24 24">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    label: "Connect on Instagram",
    href: "https://instagram.com/aayushpanchal._",
    icon: (
      <svg className="h-4 w-4 text-[#e5c76b]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
  },
  {
    name: "X",
    label: "Connect on X",
    href: "https://x.com/aayushpanchal__",
    icon: (
      <svg className="h-4 w-4 text-[#e5c76b]" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
];

// Replace with your real Web3Forms key from https://web3forms.com
const WEB3FORMS_KEY = "YOUR_WEB3FORMS_ACCESS_KEY";

export default function App() {
  const [focusIdx, setFocusIdx] = useState(0);
  const [time, setTime] = useState("");
  const [liveTime, setLiveTime] = useState("");
  const [liveDate, setLiveDate] = useState("");
  const [copied, setCopied] = useState(false);

  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [formStatus, setFormStatus] = useState("idle");
  const [statusMsg, setStatusMsg] = useState("");

  const email = "hello@aayushpanchal.com";

  useEffect(() => {
    const t = setInterval(() => {
      setFocusIdx((prev) => (prev + 1) % FOCUS_WORDS.length);
    }, 2600);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        })
      );
      setLiveTime(
        now.toLocaleTimeString("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        })
      );
      setLiveDate(
        now.toLocaleDateString("en-IN", {
          timeZone: "Asia/Kolkata",
          day: "2-digit",
          month: "short",
          year: "numeric",
        })
      );
    };
    updateClock();
    const id = setInterval(updateClock, 1000);
    return () => clearInterval(id);
  }, []);

  const fyLabel = useMemo(() => {
    const now = new Date();
    const y = now.getFullYear();
    const m = now.getMonth();
    const start = m >= 3 ? y : y - 1;
    return `FY ${start}–${String(start + 1).slice(-2)}`;
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setFormStatus("sending");
    setStatusMsg("");

    if (WEB3FORMS_KEY === "YOUR_WEB3FORMS_ACCESS_KEY") {
      setTimeout(() => {
        setFormStatus("success");
        setStatusMsg("Message ready! Add your Web3Forms key in App.jsx to receive emails in your inbox.");
        setFormData({ name: "", email: "", message: "" });
      }, 700);
      return;
    }

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `New Message from ${formData.name}`,
          from_name: formData.name,
          email: formData.email,
          message: formData.message,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setFormStatus("success");
        setStatusMsg("Message sent. I will get back to you soon.");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setFormStatus("error");
        setStatusMsg(data.message || "Something went wrong.");
      }
    } catch {
      setFormStatus("error");
      setStatusMsg("Network error. Please email directly.");
    }
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#090b10] text-slate-100 bg-luxury-grid selection:bg-[#e5c76b]/20 selection:text-white">
      {/* Warm Gold Ambient Glow */}
      <div className="pointer-events-none fixed inset-x-0 top-[-120px] -z-10 flex justify-center">
        <div className="h-[440px] w-[860px] rounded-full bg-[#e5c76b]/[0.06] blur-[150px]" />
      </div>

      {/* Minimal Navbar */}
      <nav className="sticky top-0 z-40 border-b border-white/[0.06] bg-[#090b10]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-8">
          <a href="#top" className="text-base font-semibold tracking-tight text-white">
            AP<span className="text-[#e5c76b]">.</span>
          </a>

          <div className="hidden items-center gap-7 text-xs font-medium text-slate-400 md:flex">
            <a href="#about" className="transition hover:text-[#e5c76b]">About</a>
            <a href="#services" className="transition hover:text-[#e5c76b]">Services</a>
            <a href="#notes" className="transition hover:text-[#e5c76b]">Notes</a>
            <a href="#reading" className="transition hover:text-[#e5c76b]">Reading</a>
            <a href="#portals" className="transition hover:text-[#e5c76b]">Directory</a>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden text-[11px] text-slate-500 sm:inline">
              {fyLabel} • {time || "IST"}
            </span>
            <a
              href="#contact"
              className="rounded-full border border-[#e5c76b]/40 bg-[#e5c76b]/10 px-4 py-1.5 text-xs font-medium text-[#e5c76b] transition hover:bg-[#e5c76b] hover:text-[#090b10]"
            >
              Contact
            </a>
          </div>
        </div>
      </nav>

      <main id="top" className="mx-auto max-w-6xl px-4 sm:px-8">
        {/* EXECUTIVE SPLIT HERO WITH DIGITAL DESK CARD */}
        <header className="relative flex min-h-[78vh] items-center py-16 sm:py-20">
          <div className="pointer-events-none absolute inset-0 flex select-none items-center justify-center overflow-hidden">
            <span className="font-serif-display text-[12rem] font-bold tracking-tighter text-[#e5c76b]/[0.025] sm:text-[24rem]">
              AP
            </span>
          </div>

          <div className="relative z-10 grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* LEFT SIDE: Name, Value & CTA */}
            <div className="lg:col-span-7">
              <div className="animate-fade-up mb-6 inline-flex items-center gap-2 rounded-full border border-[#e5c76b]/25 bg-[#e5c76b]/[0.06] px-4 py-1.5 text-[10px] font-medium tracking-[0.22em] text-[#e5c76b] uppercase">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400"></span>
                Open for Enquiries
              </div>

              <h1 className="hero-name-shimmer text-5xl font-bold tracking-tight leading-tight sm:text-6xl md:text-7xl">
                Aayush Panchal
              </h1>
              <div className="hero-gold-line mt-4 mb-5"></div>

              <p className="animate-fade-up delay-200 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                Pursuing Chartered Accountancy with a deep curiosity for finance, modern business models, and practical compliance systems.
              </p>

              <p className="animate-fade-up delay-200 mt-4 text-xs tracking-wide text-slate-400 sm:text-sm">
                Focused on{" "}
                <span
                  key={focusIdx}
                  className="animate-fade-up inline-block border-b border-[#e5c76b]/60 pb-0.5 font-medium text-white"
                >
                  {FOCUS_WORDS[focusIdx]}
                </span>
              </p>

              <div className="animate-fade-up delay-300 mt-9 flex flex-wrap items-center gap-3.5">
                <a
                  href="#services"
                  className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-[#e5c76b] px-7 text-sm font-medium text-[#090b10] shadow-[0_0_30px_rgba(229,199,107,0.18)] transition hover:bg-[#f0d88b]"
                >
                  Explore Services ↓
                </a>
                <a
                  href="#contact"
                  className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-white/15 bg-white/[0.04] px-7 text-sm font-medium text-white transition hover:border-[#e5c76b]/40 hover:bg-white/[0.08]"
                >
                  Say Hello
                </a>
              </div>
            </div>

            {/* RIGHT SIDE: Executive Digital Desk Card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-[#e5c76b]/20 bg-white/[0.025] p-6 backdrop-blur-md shadow-2xl">
                <div className="mb-5 flex items-center justify-between border-b border-white/[0.07] pb-4">
                  <span className="text-[11px] font-medium tracking-[0.2em] text-slate-400 uppercase">
                    Digital Desk
                  </span>
                  <span className="rounded-full border border-[#e5c76b]/25 bg-[#e5c76b]/10 px-2.5 py-0.5 text-[10px] font-medium text-[#e5c76b]">
                    {fyLabel}
                  </span>
                </div>

                <div className="space-y-4">
                  <div>
                    <p className="text-[11px] text-slate-500 uppercase tracking-wider">IST Live Time</p>
                    <p className="mt-1 font-mono text-2xl font-semibold text-white sm:text-3xl">
                      {liveTime || "--:--:--"}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-400">{liveDate || "India"}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-1">
                    <div className="rounded-xl border border-white/[0.07] bg-[#090b10]/60 p-3.5">
                      <p className="text-[10px] tracking-wider text-slate-500 uppercase">Location</p>
                      <p className="mt-1 text-sm font-medium text-slate-100">Indore, MP</p>
                    </div>
                    <div className="rounded-xl border border-white/[0.07] bg-[#090b10]/60 p-3.5">
                      <p className="text-[10px] tracking-wider text-slate-500 uppercase">Focus</p>
                      <p className="mt-1 text-sm font-medium text-slate-100">Finance & Tax</p>
                    </div>
                  </div>

                  <button
                    onClick={handleCopyEmail}
                    className="mt-2 w-full cursor-pointer rounded-xl border border-[#e5c76b]/30 bg-[#e5c76b]/[0.07] py-2.5 text-xs font-medium text-[#e5c76b] transition hover:bg-[#e5c76b]/15"
                  >
                    {copied ? "✓ Email Copied!" : `Copy ${email}`}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* 01 — ABOUT ME */}
        <section id="about" className="border-t border-white/[0.06] py-16 sm:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-[11px] font-medium tracking-[0.24em] text-[#e5c76b] uppercase">
              01 / About
            </p>
            <h2 className="font-serif-display mt-3 text-3xl text-white sm:text-4xl">
              Learning numbers, studying business.
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-slate-300 sm:text-base">
              I am Aayush Panchal — currently pursuing Chartered Accountancy while exploring how real businesses operate, manage compliance, price, and scale. This page is my minimal corner on the internet for practical support, ideas, books, and resources I keep coming back to.
            </p>
          </div>
        </section>

        {/* 02 — CORE FOCUS AREAS */}
        <section id="themes" className="border-t border-white/[0.06] py-16 sm:py-24">
          <div className="mb-12 text-center">
            <p className="text-[11px] font-medium tracking-[0.24em] text-[#e5c76b] uppercase">
              02 / What I Explore
            </p>
            <h2 className="font-serif-display mt-2 text-3xl text-white sm:text-4xl">
              Core Areas of Interest
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_THEMES.map((item) => (
              <div
                key={item.code}
                className="group rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6 backdrop-blur-sm transition hover:border-[#e5c76b]/35 hover:bg-white/[0.04]"
              >
                <span className="font-mono text-xs text-[#e5c76b]">{item.code}</span>
                <h3 className="mt-3 text-base font-medium text-white">{item.title}</h3>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 03 — PRACTICAL SERVICES */}
        <section id="services" className="border-t border-white/[0.06] py-16 sm:py-24">
          <div className="mb-12 text-center">
            <p className="text-[11px] font-medium tracking-[0.24em] text-[#e5c76b] uppercase">
              03 / Practical Support
            </p>
            <h2 className="font-serif-display mt-2 text-3xl text-white sm:text-4xl">
              Services I Offer
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-slate-400">
              Hands-on compliance, bookkeeping, and registration assistance for individuals, freelancers, and growing businesses.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {SERVICES_LIST.map((service) => (
              <div
                key={service.code}
                className="flex flex-col justify-between rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6 backdrop-blur-sm transition hover:border-[#e5c76b]/35"
              >
                <div>
                  <span className="font-mono text-xs text-[#e5c76b]">{service.code}</span>
                  <h3 className="mt-2.5 text-lg font-medium text-white">{service.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">{service.desc}</p>
                </div>
                <div className="mt-5 flex flex-wrap gap-2 border-t border-white/[0.06] pt-4">
                  {service.items.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#e5c76b]/20 bg-[#e5c76b]/[0.06] px-3 py-1 text-[10px] font-medium text-[#e5c76b]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <p className="mt-6 text-center text-[11px] text-slate-500">
            *Statutory audit, certification, and formal representation are undertaken only by practicing Chartered Accountants / Advocates.
          </p>
        </section>

        {/* 04 — SELECTED NOTES & SHORT OBSERVATIONS */}
        <section id="notes" className="border-t border-white/[0.06] py-16 sm:py-24">
          <div className="mb-12 text-center">
            <p className="text-[11px] font-medium tracking-[0.24em] text-[#e5c76b] uppercase">
              04 / Selected Notes
            </p>
            <h2 className="font-serif-display mt-2 text-3xl text-white sm:text-4xl">
              Short Observations
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {SELECTED_NOTES.map((note) => (
              <div
                key={note.title}
                className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6 transition hover:border-[#e5c76b]/35"
              >
                <span className="inline-block rounded-full border border-[#e5c76b]/25 bg-[#e5c76b]/10 px-3 py-0.5 text-[10px] font-medium text-[#e5c76b]">
                  {note.tag}
                </span>
                <h3 className="mt-3 text-lg font-medium text-white">{note.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">{note.desc}</p>
              </div>
            ))}
          </div>

          {/* Macro Context */}
          <div className="mt-10 grid grid-cols-1 gap-4 rounded-3xl border border-white/[0.07] bg-white/[0.02] p-6 sm:grid-cols-3 sm:p-8">
            {MACRO_CONTEXT.map((m) => (
              <div key={m.label} className="text-center sm:text-left">
                <p className="font-serif-display text-2xl text-[#e5c76b] sm:text-3xl">
                  {m.metric}
                </p>
                <p className="mt-1 text-sm font-medium text-white">{m.label}</p>
                <p className="mt-0.5 text-xs text-slate-400">{m.note}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 05 — CURATED READING LIST */}
        <section id="reading" className="border-t border-white/[0.06] py-16 sm:py-24">
          <div className="mb-12 text-center">
            <p className="text-[11px] font-medium tracking-[0.24em] text-[#e5c76b] uppercase">
              05 / Library
            </p>
            <h2 className="font-serif-display mt-2 text-3xl text-white sm:text-4xl">
              Curated Reading List
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {READING_LIST.map((book) => (
              <div
                key={book.title}
                className="flex flex-col justify-between rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6 transition hover:border-[#e5c76b]/35"
              >
                <div>
                  <h3 className="font-serif-display text-xl text-white">{book.title}</h3>
                  <p className="mt-1 text-[11px] tracking-wider text-[#e5c76b] uppercase">
                    {book.author}
                  </p>
                </div>
                <p className="mt-4 border-t border-white/[0.06] pt-4 text-xs leading-relaxed text-slate-400">
                  “{book.takeaway}”
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 06 — OFFICIAL PORTALS DIRECTORY */}
        <section id="portals" className="border-t border-white/[0.06] py-16 sm:py-24">
          <div className="mb-12 text-center">
            <p className="text-[11px] font-medium tracking-[0.24em] text-[#e5c76b] uppercase">
              06 / Bookmarks
            </p>
            <h2 className="font-serif-display mt-2 text-3xl text-white sm:text-4xl">
              Official Indian Portals
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {GOV_PORTALS.map((portal) => (
              <a
                key={portal.name}
                href={portal.href}
                target="_blank"
                rel="noreferrer"
                className="group flex items-start justify-between gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5 transition hover:border-[#e5c76b]/40 hover:bg-white/[0.04]"
              >
                <div>
                  <span className="text-[10px] font-medium tracking-wider text-[#e5c76b] uppercase">
                    {portal.tag}
                  </span>
                  <h3 className="mt-1 text-base font-medium text-white">{portal.name}</h3>
                  <p className="mt-1 text-xs text-slate-400">{portal.desc}</p>
                </div>
                <span className="text-slate-500 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#e5c76b]">
                  ↗
                </span>
              </a>
            ))}
          </div>
        </section>

        {/* 07 — CONTACT & SOCIALS (Icons + Clean Action Labels) */}
        <section id="contact" className="border-t border-white/[0.06] py-16 sm:py-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <p className="text-[11px] font-medium tracking-[0.24em] text-[#e5c76b] uppercase">
                07 / Contact
              </p>
              <h2 className="font-serif-display mt-2 text-3xl text-white sm:text-5xl">
                Let's connect.
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
                Always open to thoughtful conversations around finance, compliance support, business, and new ideas.
              </p>

              <div className="mt-8 space-y-3 text-sm">
                {/* Email Card with Icon */}
                <div className="flex items-center justify-between rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-3.5 transition hover:border-[#e5c76b]/30">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#e5c76b]/20 bg-[#e5c76b]/10">
                      <svg className="h-4 w-4 text-[#e5c76b]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <rect width="20" height="16" x="2" y="4" rx="2" />
                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-[10px] tracking-wider text-slate-500 uppercase">Email</p>
                      <a href={`mailto:${email}`} className="text-slate-200 hover:text-white">
                        {email}
                      </a>
                    </div>
                  </div>
                  <button
                    onClick={handleCopyEmail}
                    className="cursor-pointer rounded-lg border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300 transition hover:border-[#e5c76b]/40 hover:text-[#e5c76b]"
                  >
                    {copied ? "Copied!" : "Copy"}
                  </button>
                </div>

                {/* Social Cards with Logos + Action Labels */}
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-3.5 transition hover:border-[#e5c76b]/40 hover:bg-white/[0.04]"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#e5c76b]/20 bg-[#e5c76b]/10">
                        {social.icon}
                      </div>
                      <span className="font-medium text-slate-200 group-hover:text-white">
                        {social.label}
                      </span>
                    </div>
                    <span className="text-[#e5c76b] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      ↗
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <form
              onSubmit={handleFormSubmit}
              className="rounded-3xl border border-white/[0.08] bg-white/[0.02] p-6 backdrop-blur-sm sm:p-8"
            >
              <h3 className="text-lg font-medium text-white">Send a Message</h3>
              <p className="mt-1 text-xs text-slate-400">
                Drop a quick note below.
              </p>

              <div className="mt-6 space-y-4">
                <input
                  required
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Your Name"
                  className="w-full rounded-xl border border-white/10 bg-[#090b10]/80 px-4 py-3 text-sm text-white outline-none transition focus:border-[#e5c76b]/60"
                />

                <input
                  required
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="Your Email"
                  className="w-full rounded-xl border border-white/10 bg-[#090b10]/80 px-4 py-3 text-sm text-white outline-none transition focus:border-[#e5c76b]/60"
                />

                <textarea
                  required
                  rows="4"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Write your message..."
                  className="w-full resize-none rounded-xl border border-white/10 bg-[#090b10]/80 px-4 py-3 text-sm text-white outline-none transition focus:border-[#e5c76b]/60"
                />

                <button
                  type="submit"
                  disabled={formStatus === "sending"}
                  className="min-h-[48px] w-full cursor-pointer rounded-full bg-[#e5c76b] text-sm font-medium text-[#090b10] transition hover:bg-[#f0d88b] disabled:opacity-60"
                >
                  {formStatus === "sending" ? "Sending..." : "Send Message →"}
                </button>

                {statusMsg && (
                  <p
                    className={`text-center text-xs ${
                      formStatus === "success" ? "text-[#e5c76b]" : "text-rose-400"
                    }`}
                  >
                    {statusMsg}
                  </p>
                )}
              </div>
            </form>
          </div>
        </section>

        <footer className="flex flex-col items-start justify-between gap-4 border-t border-white/[0.06] py-8 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Aayush Panchal.</p>
          <a href="#top" className="text-slate-400 transition hover:text-[#e5c76b]">
            Back to top ↑
          </a>
        </footer>
      </main>
    </div>
  );
}
```[cite: 3]

Save karke browser mein check kar lo — kaisa lag raha hai?