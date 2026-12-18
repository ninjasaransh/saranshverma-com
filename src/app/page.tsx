"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal ${visible ? "visible" : ""} ${className}`} style={{ transitionDelay: `${delay}s` }}>
      {children}
    </div>
  );
}

const specs = [
  { value: "Xeon Gold 5120", label: "Compute", detail: "14 cores / 28 threads · 2.20 GHz" },
  { value: "64 GB DDR4", label: "Memory", detail: "4x 16GB ECC-class workstation RAM" },
  { value: "24 GB GPU", label: "Acceleration", detail: "Tesla P40 — local AI & rendering workloads" },
  { value: "Dell 7820", label: "Platform", detail: "Precision tower · Docker, reverse proxies, SSL automation" },
];

const services = [
  {
    n: "01",
    title: "Financial Reporting & Close",
    desc: "Month-end close, GAAP/IFRS financial statements, reconciliation, and tax support for multi-entity companies.",
  },
  {
    n: "02",
    title: "Financial Modeling & Analysis",
    desc: "Three-statement models, DCF valuations, scenario analysis, and long-range budgeting that leadership actually uses.",
  },
  {
    n: "03",
    title: "Accounting Operations",
    desc: "AP/AR management, general ledger integrity, and process improvements that cut close time and eliminate errors.",
  },
  {
    n: "04",
    title: "Systems & Infrastructure",
    desc: "Self-hosted systems architecture — Docker, reverse proxies, SSL automation, monitoring, and disaster recovery.",
  },
];

const experience = [
  {
    period: "2026 — Present",
    role: "Operations Accountant",
    org: "Phoenix Technology Services",
    detail: "Financial reporting and month-end close for a TSX-listed company.",
  },
  {
    period: "2023 — 2025",
    role: "Accountant, Commercial Leasing & Finance",
    org: "Stride Capital",
    detail: "Commercial lease accounting, funding reconciliation, and portfolio financial reporting.",
  },
  {
    period: "2023",
    role: "Accountant",
    org: "MK Auto Group",
    detail: "GL management, reconciliations, and reporting across dealership entities.",
  },
  {
    period: "2021 — 2022",
    role: "Processing & Recovery Specialist",
    org: "Hyundai Capital Canada",
    detail: "High-volume processing, recovery analysis, and financial data integrity.",
  },
  {
    period: "2019 — 2021",
    role: "Business Administration, Co-op",
    org: "Georgian College",
    detail: "Applied business administration with co-op placements in financial operations.",
  },
  {
    period: "2017 — 2019",
    role: "BBA, Finance & Accounting",
    org: "GLS University",
    detail: "Foundation in financial accounting, corporate finance, and taxation.",
  },
];

const capabilities = [
  "GAAP / IFRS",
  "Month-End Close",
  "AP / AR",
  "Reconciliations",
  "Financial Modeling",
  "Budgeting & Forecasting",
  "SAP",
  "Excel (Advanced)",
  "SQL",
  "Power BI",
  "Docker",
  "Self-Hosting",
  "Reverse Proxies",
  "Network Management",
];

export default function Home() {
  return (
    <div className="site">
      {/* ── Nav ─────────────────────────────────────────── */}
      <nav className="nav">
        <div className="container nav-inner">
          <Link href="/" className="brand">
            <span className="brand-mark">SV</span>
            <span className="brand-name">Saransh Verma</span>
          </Link>
          <div className="nav-links">
            <a href="#experience" className="nav-link">Experience</a>
            <a href="#services" className="nav-link">Services</a>
            <a href="#capabilities" className="nav-link">Capabilities</a>
            <Link href="/financial-model" className="nav-link">Financial Model</Link>
            <a href="#contact" className="btn btn-primary btn-sm">Contact</a>
          </div>
        </div>
      </nav>

      {/* ── Hero ────────────────────────────────────────── */}
      <header className="hero">
        <div className="container">
          <div className="hero-animate-delay-1">
            <span className="status-badge">
              <span className="status-dot" />
              Available for new engagements
            </span>
          </div>
          <h1 className="hero-title hero-animate-delay-2">
            Accounting precision,
            <br />
            <span className="hero-title-accent">infrastructure depth.</span>
          </h1>
          <p className="hero-desc hero-animate-delay-3">
            I&apos;m a Calgary-based senior accountant with 5+ years in financial reporting,
            month-end close, and multi-entity operations — and a self-hosted infrastructure
            architect who designs the systems around the work.
          </p>
          <div className="hero-actions hero-animate-delay-4">
            <a href="#services" className="btn btn-primary">View Services</a>
            <a href="#contact" className="btn btn-secondary">Start a Conversation</a>
          </div>
          <div className="hero-meta-row hero-animate-delay-5">
            <div className="hero-meta-item">
              <span className="hero-meta-label">Based in</span>
              <span>Calgary, Alberta</span>
            </div>
            <div className="hero-meta-item">
              <span className="hero-meta-label">Focus</span>
              <span>Accounting &amp; Finance</span>
            </div>
            <div className="hero-meta-item">
              <span className="hero-meta-label">Side discipline</span>
              <span>Systems Architecture</span>
            </div>
          </div>
        </div>
      </header>

      <div className="container"><div className="gradient-line" /></div>

      {/* ── Infrastructure ───────────────────────────────── */}
      <section className="stats-section">
        <div className="container">
          <Reveal>
            <div className="specs-head">
              <span className="specs-kicker">Self-hosted infrastructure</span>
              <span className="specs-note">Real hardware, no cloud dependency — this site runs on it</span>
            </div>
          </Reveal>
          <div className="stats-grid">
            {specs.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08}>
                <div className="stat">
                  <div className="stat-value">{s.value}</div>
                  <div className="stat-label">{s.label}</div>
                  <div className="stat-detail">{s.detail}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Experience ──────────────────────────────────── */}
      <section id="experience" className="section">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div>
                <div className="section-index">01</div>
                <h2 className="heading-lg">Experience</h2>
              </div>
              <p className="section-head-note">
                Five years across commercial leasing, dealership operations, and public-company accounting.
              </p>
            </div>
          </Reveal>
          <div className="exp-list">
            {experience.map((item, i) => (
              <Reveal key={item.role} delay={Math.min(i * 0.06, 0.3)}>
                <div className="exp-row">
                  <div className="exp-period">{item.period}</div>
                  <div className="exp-main">
                    <div className="exp-role">{item.role}</div>
                    <div className="exp-org">{item.org}</div>
                  </div>
                  <div className="exp-detail">{item.detail}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Services ────────────────────────────────────── */}
      <section id="services" className="section section-alt">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div>
                <div className="section-index">02</div>
                <h2 className="heading-lg">Services</h2>
              </div>
              <p className="section-head-note">
                What I take on — and do well — for finance teams and operators.
              </p>
            </div>
          </Reveal>
          <div className="services-grid">
            {services.map((item, i) => (
              <Reveal key={item.n} delay={Math.min(i * 0.08, 0.3)}>
                <div className="service-card">
                  <div className="service-n">{item.n}</div>
                  <h3 className="service-title">{item.title}</h3>
                  <p className="service-desc">{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Capabilities ────────────────────────────────── */}
      <section id="capabilities" className="section">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div>
                <div className="section-index">03</div>
                <h2 className="heading-lg">Capabilities</h2>
              </div>
              <p className="section-head-note">Tools and disciplines I work in daily.</p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="cap-grid">
              {capabilities.map((c) => (
                <span key={c} className="cap-item">{c}</span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Contact ─────────────────────────────────────── */}
      <section id="contact" className="section section-alt contact-block">
        <div className="container">
          <Reveal>
            <div className="section-index">04</div>
            <h2 className="heading-lg contact-heading">Let&apos;s talk.</h2>
            <p className="contact-desc">
              Whether you need reporting support, a model built, or an infrastructure problem
              solved — I answer within a day.
            </p>
            <div className="contact-cta">
              <a href="mailto:contact@saranshverma.com" className="btn btn-primary btn-lg">
                contact@saranshverma.com
              </a>
              <a
                href="https://linkedin.com/in/verma-saransh"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-lg"
              >
                LinkedIn
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Footer ──────────────────────────────────────── */}
      <footer className="footer">
        <div className="container footer-inner">
          <span>© {new Date().getFullYear()} Saransh Verma</span>
          <span>Calgary, AB — self-hosted</span>
        </div>
      </footer>
    </div>
  );
}