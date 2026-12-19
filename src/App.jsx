import React, { useState, useEffect, useMemo, useRef } from "react";

const PRINCIPLES = [
  {
    text: "Compounding requires patience long before it rewards precision.",
    tag: "Capital",
  },
  {
    text: "Cash flow keeps a venture alive; profit only validates the model.",
    tag: "Operations",
  },
  {
    text: "Clarity in structure eliminates friction in execution.",
    tag: "Systems",
  },
  {
    text: "Discipline in small numbers builds authority over large ones.",
    tag: "Fiscal Acumen",
  },
];

const BUDGET_MACRO = [
  {
    metric: "4.3%",
    label: "Fiscal Deficit Target",
    sub: "FY 2026–27 (BE) of GDP",
  },
  {
    metric: "₹12.2L Cr",
    label: "Capital Expenditure",
    sub: "Infrastructure & growth push",
  },
  {
    metric: "₹10,000 Cr",
    label: "SME Growth Fund",
    sub: "Scaling high-potential MSMEs",
  },
  {
    metric: "55.6%",
    label: "Debt-to-GDP Ratio",
    sub: "Down from 56.1% (FY26 RE)",
  },
];

const BUDGET_SECTORS = [
  {
    metric: "₹40,000 Cr",
    label: "Electronics Mfg.",
    sub: "Component ecosystem outlay",
  },
  {
    metric: "₹10,000 Cr",
    label: "Biopharma SHAKTI",
    sub: "5-year strategic push",
  },
  {
    metric: "₹2,000 Cr",
    label: "IT Safe Harbour",
    sub: "Raised from ₹300 Cr threshold",
  },
  {
    metric: "2047",
    label: "Cloud Tax Holiday",
    sub: "Boost for data centres in India",
  },
];

const OFFICIAL_PORTALS = [
  {
    name: "Income Tax India",
    desc: "e-Filing & direct tax updates",
    href: "https://www.incometax.gov.in/",
  },
  {
    name: "GST Portal",
    desc: "Returns, law & notifications",
    href: "https://www.gst.gov.in/",
  },
  {
    name: "MCA Portal",
    desc: "Company filings & compliance",
    href: "https://www.mca.gov.in/",
  },
  {
    name: "Reserve Bank of India",
    desc: "Monetary policy & rates",
    href: "https://www.rbi.org.in/",
  },
];

const GST_RATES = [5, 12, 18, 28];

// TradingView Dark Ticker Tape Component
function MarketTicker() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    container.innerHTML = "";

    const script = document.createElement("script");
    script.src =
      "https://s3.tradingview.com/external-embedding/embed-widget-ticker-tape.js";
    script.type = "text/javascript";
    script.async = true;
    script.innerHTML = JSON.stringify({
      symbols: [
        { proName: "BSE:SENSEX", title: "SENSEX" },
        { proName: "NSE:NIFTY", title: "NIFTY 50" },
        { proName: "NSE:BANKNIFTY", title: "BANK NIFTY" },
        { proName: "FX_IDC:USDINR", title: "USD / INR" },
        { proName: "TVC:GOLD", title: "GOLD" },
      ],
      showSymbolLogo: true,
      isTransparent: true,
      displayMode: "adaptive",
      colorTheme: "dark",
      locale: "in",
    });

    const widgetDiv = document.createElement("div");
    widgetDiv.className = "tradingview-widget-container__widget";
    container.appendChild(widgetDiv);
    container.appendChild(script);

    return () => {
      if (container) container.innerHTML = "";
    };
  }, []);

  return (
    <div className="border-b border-white/[0.06] bg-black/40 backdrop-blur-sm">
      <div className="mx-auto max-w-5xl px-1 sm:px-2">
        <div
          ref={containerRef}
          className="tradingview-widget-container min-h-[46px]"
        />
      </div>
    </div>
  );
}

export default function App() {
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

const handleHeroMouseMove = (e) => {
  const rect = e.currentTarget.getBoundingClientRect();
  setMousePos({
    x: ((e.clientX - rect.left) / rect.width) * 100,
    y: ((e.clientY - rect.top) / rect.height) * 100,
  });
};
  const [time, setTime] = useState("");
  const [copied, setCopied] = useState(false);
  const FOCUS_WORDS = ["CA & Compliance", "Venture Building", "Financial Systems", "Digital Strategy"];
  const [focusIdx, setFocusIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setFocusIdx((prev) => (prev + 1) % FOCUS_WORDS.length);
    }, 2600);
    return () => clearInterval(t);
  }, []);

  // Send a Note Modal State
  const [noteOpen, setNoteOpen] = useState(false);
  const [noteSent, setNoteSent] = useState(false);
  const [noteForm, setNoteForm] = useState({ name: "", contact: "", message: "" });

  // Principle Widget State
  const [principleIdx, setPrincipleIdx] = useState(0);

  // Tool Switcher: "gst", "margin", or "sip"
  const [activeTool, setActiveTool] = useState("gst");

  // Budget Tab Switcher: "macro" or "sectors"
  const [budgetTab, setBudgetTab] = useState("macro");

  // GST Calculator State
  const [amount, setAmount] = useState("10000");
  const [gstRate, setGstRate] = useState(18);
  const [gstMode, setGstMode] = useState("add");

  // Margin / Markup Calculator State
  const [costPrice, setCostPrice] = useState("1000");
  const [sellingPrice, setSellingPrice] = useState("1250");

  // SIP Calculator State
  const [sipMonthly, setSipMonthly] = useState("5000");
  const [sipRate, setSipRate] = useState("12");
  const [sipYears, setSipYears] = useState("10");

  // Apna real email yahan update kar dena (e.g., hello@aayushpanchal.com ya Gmail)
  const email = "hello@aayushpanchal.com";

  // Live IST Clock
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const istTime = now.toLocaleTimeString("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      });
      setTime(istTime);
    };
    updateClock();
    const interval = setInterval(updateClock, 10000);
    return () => clearInterval(interval);
  }, []);

  // Dynamic Indian Financial Year Calculation (1 April - 31 March)
  const fiscalInfo = useMemo(() => {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();

    const startYear = month >= 3 ? year : year - 1;
    const endYear = startYear + 1;
    const fyLabel = `FY ${startYear}–${String(endYear).slice(-2)}`;

    let quarter = "Q1";
    if (month >= 6 && month <= 8) quarter = "Q2";
    else if (month >= 9 && month <= 11) quarter = "Q3";
    else if (month <= 2) quarter = "Q4";

    const fyStart = new Date(startYear, 3, 1);
    const fyEnd = new Date(endYear, 2, 31, 23, 59, 59);
    const msPerDay = 1000 * 60 * 60 * 24;

    const totalDays = Math.ceil((fyEnd - fyStart) / msPerDay);
    const daysPassed = Math.max(0, Math.floor((now - fyStart) / msPerDay));
    const daysLeft = Math.max(0, Math.ceil((fyEnd - now) / msPerDay));
    const progress = Math.min(100, Math.max(0, (daysPassed / totalDays) * 100));

    return { fyLabel, quarter, daysLeft, progress: Math.round(progress) };
  }, []);

  // Exact GST Calculation
  const gstResult = useMemo(() => {
    const numericAmount = parseFloat(amount);
    if (isNaN(numericAmount) || numericAmount < 0) {
      return { base: 0, tax: 0, total: 0 };
    }

    if (gstMode === "add") {
      const tax = (numericAmount * gstRate) / 100;
      return { base: numericAmount, tax, total: numericAmount + tax };
    } else {
      const base = numericAmount / (1 + gstRate / 100);
      const tax = numericAmount - base;
      return { base, tax, total: numericAmount };
    }
  }, [amount, gstRate, gstMode]);

  // Exact Margin & Markup Calculation
  const marginResult = useMemo(() => {
    const cp = parseFloat(costPrice);
    const sp = parseFloat(sellingPrice);
    if (isNaN(cp) || isNaN(sp) || cp < 0 || sp < 0) {
      return { profit: 0, margin: 0, markup: 0 };
    }
    const profit = sp - cp;
    const margin = sp > 0 ? (profit / sp) * 100 : 0;
    const markup = cp > 0 ? (profit / cp) * 100 : 0;
    return { profit, margin, markup };
  }, [costPrice, sellingPrice]);

  // Exact SIP Compounding Calculation
  const sipResult = useMemo(() => {
    const P = parseFloat(sipMonthly) || 0;
    const annualRate = parseFloat(sipRate) || 0;
    const years = parseFloat(sipYears) || 0;
    const n = years * 12;
    const r = annualRate / 12 / 100;

    if (P <= 0 || n <= 0) {
      return { invested: 0, returns: 0, total: 0 };
    }

    const invested = P * n;
    const total =
      r === 0 ? invested : P * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
    const returns = total - invested;

    return { invested, returns, total };
  }, [sipMonthly, sipRate, sipYears]);

  const formatINR = (val) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(val);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const nextPrinciple = () => {
    setPrincipleIdx((prev) => (prev + 1) % PRINCIPLES.length);
  };

  const handleNoteSubmit = (e) => {
    e.preventDefault();
    // Note: Live Gmail delivery ke liye mailto ya Web3Forms API yahan connect kar sakte hain
    const subject = encodeURIComponent(`Note from ${noteForm.name}`);
    const body = encodeURIComponent(
      `Name: ${noteForm.name}\nContact: ${noteForm.contact}\n\nMessage:\n${noteForm.message}`
    );
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    setNoteSent(true);
    setTimeout(() => {
      setNoteSent(false);
      setNoteOpen(false);
      setNoteForm({ name: "", contact: "", message: "" });
    }, 1500);
  };

  const activeBudgetData =
    budgetTab === "macro" ? BUDGET_MACRO : BUDGET_SECTORS;

  return (
    <div className="relative min-h-screen bg-[#050505] text-zinc-100 bg-grid-pattern selection:bg-zinc-800 selection:text-white">
      {/* Ambient Top Spotlight Glow */}
      <div className="pointer-events-none fixed inset-x-0 top-[-120px] -z-10 flex justify-center overflow-hidden">
        <div className="h-[340px] w-[700px] rounded-full bg-zinc-700/15 blur-[120px]" />
      </div>

      {/* Floating Minimal Navbar */}
      <nav className="sticky top-0 z-50 border-b border-white/[0.06] bg-[#050505]/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3.5 sm:px-6 sm:py-4">
          <span className="text-sm font-medium tracking-tight text-white">
            AP<span className="text-zinc-500">.</span>
          </span>
          <div className="flex items-center gap-3 text-xs text-zinc-400 sm:gap-4">
            <span className="inline-flex items-center gap-1.5 sm:gap-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
              </span>
              <span className="hidden sm:inline">Indore, IN • </span>
              {time || "IST"}
            </span>
            <button
              onClick={() => setNoteOpen(true)}
              className="cursor-pointer rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-zinc-200 transition hover:bg-white/10 hover:text-white sm:px-3.5"
            >
              Send a Note
            </button>
          </div>
        </div>
      </nav>

      {/* Live Stock Market Ticker Strip */}
      <MarketTicker />

      <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-20">
        {/* Hero Section */}
        {/* Hero Section with Subtle Entrance Animation */}
        {/* Hero Section with Bold Animated Welcome */}
        {/* Commanding Full-Impact Hero Section */}
        <header onMouseMove={handleHeroMouseMove} className="relative mb-20 flex min-h-[78vh] flex-col justify-center overflow-hidden rounded-3xl border border-white/[0.08] bg-zinc-950/60 px-6 py-16 text-center sm:mb-24 sm:px-12 sm:py-24">
          {/* Interactive Mouse-Follow Glow (Fixed & Visible) */}
  <div
    className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
    style={{
      background: `radial-gradient(600px circle at ${mousePos.x}% ${mousePos.y}%, rgba(255,255,255,0.12), transparent 40%)`,
    }}
  />
          {/* Breathing Ambient Spotlight */}
          <div className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center">
            <div className="animate-slow-pulse h-[320px] w-[520px] rounded-full bg-white/[0.07] blur-[110px]" />
          </div>

          {/* Giant Subtle Background Monogram */}
          <div className="pointer-events-none absolute inset-0 -z-10 flex select-none items-center justify-center overflow-hidden">
            <span className="font-serif-display text-[15rem] leading-none font-bold tracking-tighter text-white/[0.025] sm:text-[26rem]">
              AP
            </span>
          </div>

          {/* Top Status Line */}
          <div className="animate-fade-up mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/50 px-4 py-1.5 text-[10px] font-medium tracking-[0.24em] text-zinc-300 uppercase backdrop-blur-md sm:text-[11px]">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400"></span>
            Welcome to the Digital Desk
          </div>

          {/* Massive Shimmer Name Headline */}
          <h1 className="animate-fade-up delay-100 font-serif-display text-5xl leading-[1.02] font-medium tracking-tight sm:text-7xl md:text-8xl">
            <span className="text-shimmer">Aayush Panchal</span>
          </h1>

          {/* Rotating Executive Focus Line */}
          <p className="animate-fade-up delay-200 mt-6 text-sm font-light tracking-wide text-zinc-400 sm:text-lg">
            Operating at the intersection of{" "}
            <span
              key={focusIdx}
              className="animate-fade-up inline-block border-b border-white/30 pb-0.5 font-medium text-white"
            >
              {FOCUS_WORDS[focusIdx]}
            </span>
          </p>

          {/* Action Buttons */}
          <div className="animate-fade-up delay-300 mt-10 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href="https://instagram.com/aayushpanchal._"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-medium text-black shadow-[0_0_30px_rgba(255,255,255,0.18)] transition hover:scale-[1.02] hover:bg-zinc-200"
            >
              Instagram
              <span className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                ↗
              </span>
            </a>

            <button
              onClick={() => setNoteOpen(true)}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/5 px-7 py-3 text-sm font-medium text-white backdrop-blur-md transition hover:scale-[1.02] hover:border-white/30 hover:bg-white/10"
            >
              Contact Us
            </button>
          </div>

          {/* Subtle Scroll Indicator */}
          <div className="animate-fade-up delay-300 mt-14 flex flex-col items-center gap-2 text-[10px] tracking-[0.22em] text-zinc-500 uppercase">
            <span>Explore Tools & Briefs</span>
            <span className="animate-bounce text-sm text-zinc-400">↓</span>
          </div>
        </header>
        {/* Minimal Executive About Me Section */}
        <section
          id="about"
          className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-3"
        >
          {/* Left: Bio Card */}
          <div className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-zinc-900/40 p-6 backdrop-blur-sm transition duration-300 hover:border-white/20 sm:p-7 md:col-span-2">
            {/* Subtle Corner Ambient Glow on Hover */}
            <div className="pointer-events-none absolute -top-20 -right-20 h-44 w-44 rounded-full bg-white/[0.04] blur-3xl transition duration-500 group-hover:bg-white/[0.08]" />

            <div className="relative z-10">
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400"></span>
                <span className="text-[11px] font-medium tracking-[0.22em] text-zinc-500 uppercase">
                  01 / About Me
                </span>
              </div>

              <h2 className="font-serif-display mt-3 text-2xl leading-snug text-white sm:text-3xl">
                Finance, structure, and{" "}
                <span className="italic text-zinc-300">modern business.</span>
              </h2>

              <p className="mt-3.5 max-w-xl text-sm leading-relaxed text-zinc-300/90">
                Aayush Panchal — pursuing Chartered Accountancy with a strong
                focus on accounting, finance, entrepreneurship, and venture
                building. This digital desk brings together practical financial
                tools, market context, and a clear approach to long-term value
                creation.
              </p>
            </div>
          </div>

          {/* Right: Core Focus Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-zinc-900/40 p-6 backdrop-blur-sm transition duration-300 hover:border-white/20 sm:p-7">
            <div>
              <span className="text-[11px] font-medium tracking-[0.22em] text-zinc-500 uppercase">
                Core Focus
              </span>

              <div className="mt-4 flex flex-wrap gap-2">
                {[
                  "Accounting",
                  "Finance",
                  "Taxation",
                  "Entrepreneurship",
                  "Venture Building",
                ].map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 bg-black/40 px-3 py-1.5 text-[11px] font-medium text-zinc-200 transition hover:border-white/25 hover:bg-white/10 hover:text-white"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 border-t border-white/[0.06] pt-4">
              <p className="text-[10px] tracking-[0.2em] text-zinc-500 uppercase">
                Current Track
              </p>
              <p className="mt-1 text-xs font-medium text-zinc-200">
                Chartered Accountancy &amp; Venture Building
              </p>
            </div>
          </div>
        </section>

        {/* Bento Grid Section */}
        <section className="mb-14 grid grid-cols-1 gap-4 md:grid-cols-3">
          {/* Card 1 - Wide Philosophy */}
          <div className="rounded-2xl border border-white/[0.08] bg-zinc-900/40 p-6 backdrop-blur-sm transition hover:border-white/20 sm:p-7 md:col-span-2">
            <span className="text-[11px] font-medium tracking-[0.2em] text-zinc-500 uppercase">
              01 / Philosophy
            </span>
            <h2 className="mt-3 text-xl font-medium text-white">
              Clarity Over Noise
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              Focused on disciplined execution rather than fleeting trends. I
              operate at the intersection of structured financial frameworks,
              statutory understanding, and modern digital systems—creating
              long-term value with quiet precision.
            </p>
          </div>

          {/* Card 2 - Live Indian Fiscal Year Tracker */}
          <div className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-zinc-900/40 p-6 backdrop-blur-sm transition hover:border-white/20 sm:p-7">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-medium tracking-[0.2em] text-zinc-500 uppercase">
                02 / Fiscal Clock
              </span>
              <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-medium text-emerald-400">
                {fiscalInfo.quarter}
              </span>
            </div>

            <div className="mt-5">
              <p className="font-serif-display text-2xl text-white">
                {fiscalInfo.fyLabel}
              </p>
              <p className="mt-1 text-xs text-zinc-400">
                {fiscalInfo.daysLeft} days left until 31 March
              </p>
              <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
                <div
                  className="h-full rounded-full bg-white/80 transition-all duration-500"
                  style={{ width: `${fiscalInfo.progress}%` }}
                />
              </div>
              <p className="mt-2 text-right text-[10px] text-zinc-500">
                {fiscalInfo.progress}% elapsed
              </p>
            </div>
          </div>

          {/* Card 3 - Triple Interactive Utility Tool (GST + Margin + SIP) */}
          <div className="rounded-2xl border border-white/[0.08] bg-zinc-900/40 p-6 backdrop-blur-sm transition hover:border-white/20 sm:p-7 md:col-span-2">
            <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <span className="text-[11px] font-medium tracking-[0.2em] text-zinc-500 uppercase">
                  03 / Utility Desk
                </span>
                <h3 className="mt-1 text-lg font-medium text-white">
                  {activeTool === "gst"
                    ? "Quick GST Calculator"
                    : activeTool === "margin"
                    ? "Margin & Markup"
                    : "SIP Growth Estimator"}
                </h3>
              </div>

              <div className="inline-flex w-full rounded-full border border-white/10 bg-black/40 p-1 text-xs sm:w-auto">
                {["gst", "margin", "sip"].map((tool) => (
                  <button
                    key={tool}
                    onClick={() => setActiveTool(tool)}
                    className={`flex-1 cursor-pointer rounded-full px-3 py-1 uppercase transition sm:flex-none ${
                      activeTool === tool
                        ? "bg-white font-medium text-black"
                        : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    {tool}
                  </button>
                ))}
              </div>
            </div>

            {activeTool === "gst" && (
              <>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div>
                    <div className="mb-3 flex gap-2 text-[11px]">
                      <button
                        onClick={() => setGstMode("add")}
                        className={`cursor-pointer rounded-lg border px-2.5 py-1 transition ${
                          gstMode === "add"
                            ? "border-white/30 bg-white/10 text-white"
                            : "border-white/5 text-zinc-400 hover:text-white"
                        }`}
                      >
                        + Add GST
                      </button>
                      <button
                        onClick={() => setGstMode("remove")}
                        className={`cursor-pointer rounded-lg border px-2.5 py-1 transition ${
                          gstMode === "remove"
                            ? "border-white/30 bg-white/10 text-white"
                            : "border-white/5 text-zinc-400 hover:text-white"
                        }`}
                      >
                        − Remove GST
                      </button>
                    </div>
                    <input
                      type="number"
                      min="0"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      placeholder="Enter amount (₹)"
                      className="w-full rounded-xl border border-white/10 bg-black/50 px-4 py-2.5 text-sm text-white outline-none transition focus:border-white/30"
                    />
                    <div className="mt-3 flex flex-wrap gap-2">
                      {GST_RATES.map((rate) => (
                        <button
                          key={rate}
                          onClick={() => setGstRate(rate)}
                          className={`cursor-pointer rounded-lg border px-3 py-1 text-xs transition ${
                            gstRate === rate
                              ? "border-white bg-white font-medium text-black"
                              : "border-white/10 bg-white/5 text-zinc-300 hover:border-white/25"
                          }`}
                        >
                          {rate}%
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col justify-between rounded-xl border border-white/[0.06] bg-black/40 p-4 text-sm">
                    <div className="flex justify-between text-zinc-400">
                      <span>Net Amount</span>
                      <span className="text-zinc-200">
                        {formatINR(gstResult.base)}
                      </span>
                    </div>
                    <div className="mt-2 flex justify-between text-zinc-400">
                      <span>GST ({gstRate}%)</span>
                      <span className="text-zinc-200">
                        {formatINR(gstResult.tax)}
                      </span>
                    </div>
                    <div className="my-3 h-px bg-white/[0.08]" />
                    <div className="flex justify-between font-medium text-white">
                      <span>Total Value</span>
                      <span>{formatINR(gstResult.total)}</span>
                    </div>
                  </div>
                </div>
                <p className="mt-3 text-[10px] text-zinc-500">
                  Standard formula calculation only. Applicable rate depends on
                  HSN/SAC classification.
                </p>
              </>
            )}

            {activeTool === "margin" && (
              <>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div className="space-y-3">
                    <div>
                      <label className="mb-1 block text-[11px] text-zinc-400">
                        Cost Price (₹)
                      </label>
                      <input
                        type="number"
                        min="0"
                        value={costPrice}
                        onChange={(e) => setCostPrice(e.target.value)}
                        className="w-full rounded-xl border border-white/10 bg-black/50 px-4 py-2 text-sm text-white outline-none transition focus:border-white/30"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[11px] text-zinc-400">
                        Selling Price (₹)
                      </label>
                      <input
                        type="number"
                        min="0"
                        value={sellingPrice}
                        onChange={(e) => setSellingPrice(e.target.value)}
                        className="w-full rounded-xl border border-white/10 bg-black/50 px-4 py-2 text-sm text-white outline-none transition focus:border-white/30"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col justify-between rounded-xl border border-white/[0.06] bg-black/40 p-4 text-sm">
                    <div className="flex justify-between text-zinc-400">
                      <span>Gross Profit</span>
                      <span
                        className={
                          marginResult.profit >= 0
                            ? "text-emerald-400"
                            : "text-rose-400"
                        }
                      >
                        {formatINR(marginResult.profit)}
                      </span>
                    </div>
                    <div className="mt-2 flex justify-between text-zinc-400">
                      <span>Gross Margin</span>
                      <span className="font-medium text-white">
                        {marginResult.margin.toFixed(2)}%
                      </span>
                    </div>
                    <div className="my-3 h-px bg-white/[0.08]" />
                    <div className="flex justify-between text-zinc-400">
                      <span>Markup on Cost</span>
                      <span className="text-zinc-200">
                        {marginResult.markup.toFixed(2)}%
                      </span>
                    </div>
                  </div>
                </div>
                <p className="mt-3 text-[10px] text-zinc-500">
                  Margin = (SP − CP) / SP &nbsp;•&nbsp; Markup = (SP − CP) / CP
                </p>
              </>
            )}

            {activeTool === "sip" && (
              <>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2.5">
                    <div>
                      <label className="mb-1 block text-[11px] text-zinc-400">
                        Monthly SIP (₹)
                      </label>
                      <input
                        type="number"
                        min="0"
                        value={sipMonthly}
                        onChange={(e) => setSipMonthly(e.target.value)}
                        className="w-full rounded-xl border border-white/10 bg-black/50 px-4 py-2 text-sm text-white outline-none transition focus:border-white/30"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2.5">
                      <div>
                        <label className="mb-1 block text-[11px] text-zinc-400">
                          Exp. Return (%)
                        </label>
                        <input
                          type="number"
                          min="0"
                          max="50"
                          value={sipRate}
                          onChange={(e) => setSipRate(e.target.value)}
                          className="w-full rounded-xl border border-white/10 bg-black/50 px-3 py-2 text-sm text-white outline-none transition focus:border-white/30"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-[11px] text-zinc-400">
                          Years
                        </label>
                        <input
                          type="number"
                          min="1"
                          max="50"
                          value={sipYears}
                          onChange={(e) => setSipYears(e.target.value)}
                          className="w-full rounded-xl border border-white/10 bg-black/50 px-3 py-2 text-sm text-white outline-none transition focus:border-white/30"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col justify-between rounded-xl border border-white/[0.06] bg-black/40 p-4 text-sm">
                    <div className="flex justify-between text-zinc-400">
                      <span>Invested</span>
                      <span className="text-zinc-200">
                        {formatINR(sipResult.invested)}
                      </span>
                    </div>
                    <div className="mt-2 flex justify-between text-zinc-400">
                      <span>Est. Returns</span>
                      <span className="text-emerald-400">
                        {formatINR(sipResult.returns)}
                      </span>
                    </div>
                    <div className="my-3 h-px bg-white/[0.08]" />
                    <div className="flex justify-between font-medium text-white">
                      <span>Future Value</span>
                      <span>{formatINR(sipResult.total)}</span>
                    </div>
                  </div>
                </div>
                <p className="mt-3 text-[10px] text-zinc-500">
                  Illustrative compounding estimate only. Mutual fund returns
                  are subject to market risks.
                </p>
              </>
            )}
          </div>

          {/* Card 4 - Principle of the Day */}
          <div className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-zinc-900/40 p-6 backdrop-blur-sm transition hover:border-white/20 sm:p-7">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-medium tracking-[0.2em] text-zinc-500 uppercase">
                04 / Principle
              </span>
              <span className="text-[10px] tracking-wider text-zinc-500 uppercase">
                {PRINCIPLES[principleIdx].tag}
              </span>
            </div>

            <p className="font-serif-display mt-5 text-lg italic leading-relaxed text-zinc-100">
              “{PRINCIPLES[principleIdx].text}”
            </p>

            <button
              onClick={nextPrinciple}
              className="mt-6 w-fit cursor-pointer rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-[11px] font-medium text-zinc-300 transition hover:bg-white/10 hover:text-white"
            >
              Next Principle →
            </button>
          </div>

          {/* Card 5 - Union Budget 2026-27 (Macro + Industries Tabs) */}
          <div className="rounded-2xl border border-white/[0.08] bg-zinc-900/40 p-6 backdrop-blur-sm transition hover:border-white/20 sm:p-7 md:col-span-3">
            <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <span className="text-[11px] font-medium tracking-[0.2em] text-zinc-500 uppercase">
                  05 / Fiscal Brief
                </span>
                <h3 className="mt-1 text-lg font-medium text-white">
                  Union Budget 2026–27 Highlights
                </h3>
              </div>

              <div className="inline-flex w-full rounded-full border border-white/10 bg-black/40 p-1 text-xs sm:w-auto">
                <button
                  onClick={() => setBudgetTab("macro")}
                  className={`flex-1 cursor-pointer rounded-full px-3 py-1 transition sm:flex-none ${
                    budgetTab === "macro"
                      ? "bg-white font-medium text-black"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  Macro
                </button>
                <button
                  onClick={() => setBudgetTab("sectors")}
                  className={`flex-1 cursor-pointer rounded-full px-3 py-1 transition sm:flex-none ${
                    budgetTab === "sectors"
                      ? "bg-white font-medium text-black"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  Business & Sectors
                </button>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {activeBudgetData.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-white/[0.06] bg-black/40 p-3.5 sm:p-4"
                >
                  <p className="font-serif-display text-xl text-white sm:text-2xl">
                    {item.metric}
                  </p>
                  <p className="mt-1 text-xs font-medium text-zinc-200">
                    {item.label}
                  </p>
                  <p className="mt-0.5 text-[10px] text-zinc-500">{item.sub}</p>
                </div>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <p className="text-[10px] text-zinc-500">
                Source: Union Budget 2026–27 (BE) highlights via Press Information
                Bureau (GoI).
              </p>
              <div className="flex flex-wrap gap-2 text-[11px]">
                <a
                  href="https://www.pib.gov.in/PressReleasePage.aspx?PRID=2221455"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-zinc-300 transition hover:border-white/25 hover:text-white"
                >
                  PIB Release ↗
                </a>
                <a
                  href="https://www.gstcouncil.gov.in/what-s-new"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-zinc-300 transition hover:border-white/25 hover:text-white"
                >
                  GST Council ↗
                </a>
              </div>
            </div>
          </div>

          {/* Card 6 - Official Statutory Portals */}
          <div className="rounded-2xl border border-white/[0.08] bg-zinc-900/40 p-6 backdrop-blur-sm transition hover:border-white/20 sm:p-7 md:col-span-3">
            <span className="text-[11px] font-medium tracking-[0.2em] text-zinc-500 uppercase">
              06 / Reference Directory
            </span>
            <h3 className="mt-1 text-lg font-medium text-white">
              Official Indian Portals
            </h3>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {OFFICIAL_PORTALS.map((portal) => (
                <a
                  key={portal.name}
                  href={portal.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group rounded-xl border border-white/[0.06] bg-black/40 p-4 transition hover:border-white/25"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-zinc-100">
                      {portal.name}
                    </span>
                    <span className="text-xs text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white">
                      ↗
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-zinc-500">
                    {portal.desc}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Connect Footer */}
        <footer
          id="connect"
          className="rounded-2xl border border-white/[0.08] bg-gradient-to-b from-zinc-900/60 to-zinc-950/60 p-6 sm:p-10"
        >
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <span className="text-[11px] font-medium tracking-[0.2em] text-zinc-500 uppercase">
                Let's Connect
              </span>
              <h2 className="font-serif-display mt-2 text-2xl text-white sm:text-4xl">
                Open to meaningful conversations.
              </h2>
            </div>

            <div className="flex w-full flex-wrap gap-3 sm:w-auto">
              <button
                onClick={() => setNoteOpen(true)}
                className="flex-1 cursor-pointer rounded-full bg-white px-5 py-2.5 text-sm font-medium text-black transition hover:bg-zinc-200 sm:flex-none"
              >
                Send a Note
              </button>
              <a
                href={`mailto:${email}`}
                className="flex-1 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-center text-sm font-medium text-white transition hover:bg-white/10 sm:flex-none"
              >
                {email} ↗
              </a>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-white/[0.06] pt-6 text-xs text-zinc-500 sm:mt-10 sm:flex-row sm:items-center">
            <p>
              © {new Date().getFullYear()} Aayush Panchal. All rights reserved.
            </p>
            <div className="flex gap-5">
              <a
                href="https://instagram.com/aayushpanchal._"
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-zinc-200"
              >
                Instagram
              </a>
              <button
                onClick={handleCopyEmail}
                className="cursor-pointer transition hover:text-zinc-200"
              >
                {copied ? "Copied!" : "Email"}
              </button>
            </div>
          </div>
        </footer>
      </main>

      {/* Quick Inquiry Modal */}
      {noteOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#0c0c0d] p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="font-serif-display text-2xl text-white">
                Send a Note
              </h3>
              <button
                onClick={() => setNoteOpen(false)}
                className="cursor-pointer text-sm text-zinc-400 hover:text-white"
              >
                ✕
              </button>
            </div>
            <p className="mt-1 text-xs text-zinc-400">
              For collaborations, web projects, or discussions.
            </p>

            {noteSent ? (
              <div className="py-10 text-center text-sm text-emerald-400">
                Opening your email client to send the note ✓
              </div>
            ) : (
              <form onSubmit={handleNoteSubmit} className="mt-5 space-y-3">
                <input
                  required
                  type="text"
                  placeholder="Your Name"
                  value={noteForm.name}
                  onChange={(e) =>
                    setNoteForm({ ...noteForm, name: e.target.value })
                  }
                  className="w-full rounded-xl border border-white/10 bg-black/50 px-4 py-2.5 text-sm text-white outline-none focus:border-white/30"
                />
                <input
                  required
                  type="text"
                  placeholder="Your Email or Instagram handle"
                  value={noteForm.contact}
                  onChange={(e) =>
                    setNoteForm({ ...noteForm, contact: e.target.value })
                  }
                  className="w-full rounded-xl border border-white/10 bg-black/50 px-4 py-2.5 text-sm text-white outline-none focus:border-white/30"
                />
                <textarea
                  required
                  rows="3"
                  placeholder="Brief message..."
                  value={noteForm.message}
                  onChange={(e) =>
                    setNoteForm({ ...noteForm, message: e.target.value })
                  }
                  className="w-full resize-none rounded-xl border border-white/10 bg-black/50 px-4 py-2.5 text-sm text-white outline-none focus:border-white/30"
                />
                <button
                  type="submit"
                  className="w-full cursor-pointer rounded-full bg-white py-2.5 text-sm font-medium text-black transition hover:bg-zinc-200"
                >
                  Continue to Email →
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}