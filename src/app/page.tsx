'use client';

import { useEffect, useState } from 'react';

const iconProps = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  viewBox: '0 0 24 24',
};

function SunIcon() {
  return (
    <svg className="h-5 w-5" {...iconProps}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2" /><path d="M12 20v2" />
      <path d="m4.93 4.93 1.41 1.41" /><path d="m17.66 17.66 1.41 1.41" />
      <path d="M2 12h2" /><path d="M20 12h2" />
      <path d="m6.34 17.66-1.41 1.41" /><path d="m19.07 4.93-1.41 1.41" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg className="h-5 w-5" {...iconProps}>
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
    </svg>
  );
}

function ChartIcon() {
  return (
    <svg className="h-6 w-6" {...iconProps}>
      <path d="M3 3v18h18" /><path d="M18 17V9" /><path d="M13 17V5" /><path d="M8 17v-3" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg className="h-6 w-6" {...iconProps}>
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

function TargetIcon() {
  return (
    <svg className="h-6 w-6" {...iconProps}>
      <circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg className="h-5 w-5" {...iconProps}>
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function FileIcon() {
  return (
    <svg className="h-5 w-5" {...iconProps}>
      <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
      <path d="M14 2v4a2 2 0 0 0 2 2h4" /><path d="M10 9H8" /><path d="M16 13H8" /><path d="M16 17H8" />
    </svg>
  );
}

const careerStats = [
  { number: '5+', label: 'Years Experience' },
  { number: '150+', label: 'Clients Served' },
  { number: '$2.5M', label: 'Cost Savings Identified' },
  { number: '99.9%', label: 'Compliance Rate' },
];

const services = [
  { icon: <ChartIcon />, accent: 'indigo', title: 'Financial Analysis', desc: 'Advanced modeling, forecasting, and variance analysis' },
  { icon: <ShieldIcon />, accent: 'cyan', title: 'Compliance & Audit', desc: 'GAAP/IFRS standards, regulatory compliance, audit preparation' },
  { icon: <TargetIcon />, accent: 'violet', title: 'Strategic Planning', desc: 'Budget optimization, cost reduction, financial strategy' },
];

const projects = [
  {
    accent: 'indigo',
    title: 'Media Server Stack',
    desc: 'Docker-based media management with Sonarr, Radarr, Jellyfin, and automated download pipelines',
    tech: ['Docker', 'Sonarr', 'Radarr', 'Jellyfin'],
  },
  {
    accent: 'violet',
    title: 'Network Infrastructure',
    desc: 'Self-hosted services including Nextcloud, Vaultwarden, AdGuard Home, and Cloudflare tunnels',
    tech: ['Nextcloud', 'Cloudflare', 'Tailscale', 'Docker'],
  },
  {
    accent: 'cyan',
    title: 'Security & Monitoring',
    desc: 'Camera recording systems, Frigate NVR, automated health checks, and intrusion detection',
    tech: ['Frigate', 'ffmpeg', 'RTSP', 'Monitoring'],
  },
  {
    accent: 'rose',
    title: 'Web Development',
    desc: 'Full-stack applications with Next.js, React, TypeScript, and modern deployment strategies',
    tech: ['Next.js', 'React', 'TypeScript', 'Vercel'],
  },
];

const infraStats = [
  { number: '50+', label: 'Docker Containers' },
  { number: '99.9%', label: 'Uptime' },
  { number: '48TB', label: 'Storage Managed' },
  { number: '2500+', label: 'Automated Tasks' },
];

export default function Home() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem('theme') === 'dark') setDark(true);
    } catch {}
  }, []);

  const toggleTheme = () => {
    setDark((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle('dark', next);
      try { localStorage.setItem('theme', next ? 'dark' : 'light'); } catch {}
      return next;
    });
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
    );
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen">
      {/* ============ NAV ============ */}
      <header className="nav-blur sticky top-0 z-50">
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <a href="#" className="flex items-center gap-3">
            <span className="grad-text flex h-9 w-9 items-center justify-center rounded-xl text-sm font-bold text-white" style={{ background: 'linear-gradient(135deg, var(--accent), var(--accent-2))' }}>
              SV
            </span>
            <span className="hidden text-sm font-semibold sm:block">Saransh Verma</span>
          </a>

          <div className="hidden items-center gap-8 text-sm font-medium md:flex" style={{ color: 'var(--muted)' }}>
            <a href="#finance" className="transition-colors hover:text-[var(--text)]">Finance</a>
            <a href="#tech" className="transition-colors hover:text-[var(--text)]">Tech</a>
            <a href="#contact" className="transition-colors hover:text-[var(--text)]">Contact</a>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="card flex h-10 w-10 cursor-pointer items-center justify-center !rounded-full"
              style={{ color: 'var(--muted)' }}
            >
              {dark ? <SunIcon /> : <MoonIcon />}
            </button>
            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="btn-ghost !px-4 !py-2 text-sm">
              Resume
            </a>
          </div>
        </nav>
      </header>

      {/* ============ HERO ============ */}
      <section className="relative overflow-hidden">
        <div className="hero-glow absolute inset-0" />
        <div className="hero-dots absolute inset-0" />

        <div className="relative mx-auto max-w-6xl px-6 pb-24 pt-28 text-center md:pb-32 md:pt-36">
          <div className="reveal mb-8 flex flex-wrap items-center justify-center gap-3">
            <span className="pill" data-accent="indigo">Top 1% Accounting &amp; Infra Talent</span>
            <span className="pill" data-accent="cyan">
              <svg className="h-3.5 w-3.5" {...iconProps}><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" /><circle cx="12" cy="10" r="3" /></svg>
              Calgary, Canada
            </span>
          </div>

          <h1 className="reveal text-5xl font-bold tracking-tight md:text-7xl">
            Saransh Verma
          </h1>

          <p className="reveal grad-text mt-4 text-xl font-semibold md:text-2xl" style={{ transitionDelay: '80ms' }}>
            Senior Accountant &amp; Infrastructure Architect
          </p>

          <p className="reveal mx-auto mt-6 max-w-2xl text-base leading-relaxed md:text-lg" style={{ color: 'var(--muted)', transitionDelay: '160ms' }}>
            Five years of financial expertise meets a fully self-hosted infrastructure practice —
            accounting precision, automation, and systems that run 24/7.
          </p>

          <div className="reveal mt-10 flex flex-wrap items-center justify-center gap-4" style={{ transitionDelay: '240ms' }}>
            <a href="#finance" className="btn-primary">
              Explore My Work
              <svg className="h-4 w-4" {...iconProps}><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
            </a>
            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="btn-ghost">
              <FileIcon />
              View Resume
            </a>
          </div>

          {/* Career stats strip */}
          <div className="reveal card mx-auto mt-16 grid max-w-4xl grid-cols-2 md:grid-cols-4" style={{ transitionDelay: '320ms' }}>
            {careerStats.map((stat, i) => (
              <div key={i} className="px-6 py-7" style={{ borderLeft: i > 0 ? '1px solid var(--border)' : 'none' }}>
                <div className="grad-text text-3xl font-bold md:text-4xl">{stat.number}</div>
                <div className="mt-1 text-xs font-medium uppercase tracking-wide" style={{ color: 'var(--muted)' }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ FINANCE ============ */}
      <section id="finance" className="mx-auto max-w-6xl px-6 py-24">
        <div className="reveal mb-14 max-w-2xl">
          <span className="pill mb-4" data-accent="indigo">01 — Finance</span>
          <h2 className="text-3xl font-bold tracking-tight md:text-5xl">Professional Accounting &amp; Finance</h2>
          <p className="mt-4 text-base md:text-lg" style={{ color: 'var(--muted)' }}>
            5+ years of expertise in financial analysis, compliance, and strategic accounting
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {services.map((item, i) => (
            <div key={i} className="card reveal p-8" data-accent={item.accent} style={{ transitionDelay: `${i * 90}ms` }}>
              <div className="icon-tile mb-5">{item.icon}</div>
              <h3 className="mb-2 text-lg font-bold">{item.title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ============ TECH ============ */}
      <section id="tech" className="mx-auto max-w-6xl px-6 py-24">
        <div className="reveal mb-14 max-w-2xl">
          <span className="pill mb-4" data-accent="violet">02 — Tech</span>
          <h2 className="text-3xl font-bold tracking-tight md:text-5xl">Tech &amp; Infrastructure Projects</h2>
          <p className="mt-4 text-base md:text-lg" style={{ color: 'var(--muted)' }}>
            Self-hosted infrastructure, automation, and full-stack development
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, i) => (
            <div key={i} className="card reveal group p-8" data-accent={project.accent} style={{ transitionDelay: `${(i % 2) * 90}ms` }}>
              <span className="pill mb-5">{project.tech[0]}</span>
              <h3 className="mb-2 text-xl font-bold transition-colors group-hover:text-[var(--ca)]">{project.title}</h3>
              <p className="mb-6 text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>{project.desc}</p>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t, j) => (
                  <span key={j} className="tag">{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Infrastructure stats */}
        <div className="reveal card mt-10 grid grid-cols-2 md:grid-cols-4" data-accent="cyan">
          {infraStats.map((stat, i) => (
            <div key={i} className="px-6 py-8 text-center" style={{ borderLeft: i > 0 ? '1px solid var(--border)' : 'none' }}>
              <div className="grad-text text-3xl font-bold md:text-4xl">{stat.number}</div>
              <div className="mt-1 text-xs font-medium uppercase tracking-wide" style={{ color: 'var(--muted)' }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ============ CONTACT ============ */}
      <section id="contact" className="relative overflow-hidden">
        <div className="hero-glow absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-4xl px-6 py-28 text-center">
          <div className="reveal mb-5">
            <span className="pill" data-accent="rose">03 — Contact</span>
          </div>
          <h2 className="reveal text-3xl font-bold tracking-tight md:text-5xl">Let&apos;s Connect</h2>
          <p className="reveal mx-auto mt-4 max-w-xl text-base md:text-lg" style={{ color: 'var(--muted)', transitionDelay: '80ms' }}>
            Open to accounting opportunities, infrastructure consulting, and collaboration on tech projects
          </p>

          <div className="reveal mt-10 flex flex-wrap items-center justify-center gap-4" style={{ transitionDelay: '160ms' }}>
            <a href="mailto:saransh.verma1996@gmail.com" className="btn-primary">
              <MailIcon />
              Email Me
            </a>
            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="btn-ghost">
              <FileIcon />
              Resume
            </a>
            <a href="https://www.linkedin.com/in/verma-saransh" target="_blank" rel="noopener noreferrer" className="btn-ghost">
              <svg className="h-5 w-5" {...iconProps}>
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect width="4" height="12" x="2" y="9" />
                <circle cx="4" cy="4" r="2" />
              </svg>
              LinkedIn
            </a>
          </div>
        </div>
      </section>

      {/* ============ FOOTER ============ */}
      <footer className="border-t px-6 py-8 text-center text-sm" style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}>
        © 2026 Saransh Verma · Calgary, AB — Built with Next.js on self-hosted infrastructure
      </footer>
    </div>
  );
}