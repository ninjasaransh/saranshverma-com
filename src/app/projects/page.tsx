"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setVisible(true); }, { threshold: 0.15 });
    obs.observe(el); return () => obs.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${visible ? "visible" : ""} ${className}`} style={{ transitionDelay: `${delay}s` }}>{children}</div>;
}

export default function Projects() {
  return (
    <div style={{ minHeight: "100vh", background: "#0f172a", color: "#f1f5f9", fontFamily: "'Inter', system-ui, -apple-system, sans-serif", lineHeight: 1.6 }}>
      {/* Nav */}
      <nav style={{ position: "sticky", top: 0, width: "100%", background: "rgba(15,23,42,0.95)", backdropFilter: "blur(8px)", borderBottom: "1px solid #1e293b", zIndex: 50, padding: "16px 0" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Link href="/" style={{ fontSize: 14, fontWeight: 600, color: "#3b82f6", textDecoration: "none" }}>← home</Link>
          <div style={{ display: "flex", gap: 32 }}>
            <Link href="/projects" className="nav-link" style={{ fontSize: 13, color: "#94a3b8", textDecoration: "none" }}>Projects</Link>
            <Link href="#contact" className="nav-link" style={{ fontSize: 13, color: "#94a3b8", textDecoration: "none" }}>Contact</Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section style={{ maxWidth: 1100, margin: "0 auto", padding: "80px 24px 40px" }}>
        <Reveal>
          <div style={{ fontSize: 13, fontWeight: 500, color: "#3b82f6", textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>Portfolio</div>
          <h1 style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)", fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.1, marginBottom: 16 }}>
            What I've Built
          </h1>
          <p style={{ fontSize: 18, color: "#94a3b8", maxWidth: 600, lineHeight: 1.7 }}>
            A mix of accounting systems, self-hosted infrastructure, and homelab projects — all running 24/7 from my garage in Calgary.
          </p>
        </Reveal>
      </section>

      {/* Projects Grid */}
      <section style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px 80px" }}>
        <div className="stagger-children" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24 }}>
          {[
            {
              icon: "🌐",
              title: "This Website",
              desc: "Built with Next.js, Tailwind CSS, and TypeScript. Self-hosted on my Dell Precision 7820 behind a Caddy reverse proxy with automatic SSL via Cloudflare Tunnel. Zero hosting costs.",
              tech: ["Next.js", "TypeScript", "Tailwind", "Caddy", "Cloudflare"],
              status: "Live",
            },
            {
              icon: "🖥️",
              title: "Homelab Infrastructure",
              desc: "Dell Precision 7820 Tower (Xeon Gold 5120, 16GB RAM, 18.5TB storage) running 17+ Docker containers. Full media stack, cloud services, AI inference, and monitoring.",
              tech: ["Docker", "Linux", "Portainer", "Tailscale", "Nginx"],
              status: "24/7",
            },
            {
              icon: "☁️",
              title: "Self-Hosted Cloud",
              desc: "Nextcloud instance with MariaDB and Redis for file storage, calendar, contacts, and document collaboration. Replaced Google Drive and Dropbox entirely.",
              tech: ["Nextcloud", "MariaDB", "Redis", "Docker"],
              status: "Live",
            },
            {
              icon: "🎬",
              title: "Media Pipeline",
              desc: "Jellyfin + Sonarr + Radarr + qBittorrent — fully automated media acquisition, transcoding, and streaming. Available on any device, anywhere via Tailscale.",
              tech: ["Jellyfin", "Sonarr", "Radarr", "qBittorrent"],
              status: "Live",
            },
            {
              icon: "🤖",
              title: "Local AI Server",
              desc: "Ollama running Llama 3 and other open-source models locally. No API calls, no data leaving the network. Private AI assistant for research and automation.",
              tech: ["Ollama", "Llama 3", "Python", "Docker"],
              status: "Live",
            },
            {
              icon: "📊",
              title: "Automated Bookkeeping",
              desc: "Custom Python scripts for bank reconciliation, invoice processing, and financial reporting. Reduces month-end close time by 60% through automation.",
              tech: ["Python", "Pandas", "Excel API", "PDF Parser"],
              status: "Internal",
            },
            {
              icon: "🔍",
              title: "Government Tender Monitor",
              desc: "Autonomous web scraper that monitors 13 Canadian government procurement sources. Fetches, deduplicates, and serves tender opportunities via REST API.",
              tech: ["Node.js", "Playwright", "Express", "Scheduler"],
              status: "Internal",
            },
            {
              icon: "🎮",
              title: "Palworld Dedicated Server",
              desc: "Self-hosted Palworld server for friends. Custom config with no stamina drain, 1.5x Pal spawn rate, and Palbox sync enabled across all players.",
              tech: ["SteamCMD", "Windows Server", "Docker"],
              status: "Live",
            },
          ].map((project, i) => (
            <Reveal key={project.title} delay={i * 0.08}>
              <div className="card-3d" style={{ background: "#1e293b", border: "1px solid #334155", borderRadius: 12, padding: 28, height: "100%", display: "flex", flexDirection: "column" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
                  <span style={{ fontSize: 32 }}>{project.icon}</span>
                  <span style={{ fontSize: 10, padding: "3px 10px", borderRadius: 4, background: project.status === "Live" ? "rgba(34,197,94,0.1)" : project.status === "24/7" ? "rgba(59,130,246,0.1)" : "rgba(251,191,36,0.1)", color: project.status === "Live" ? "#4ade80" : project.status === "24/7" ? "#60a5fa" : "#fbbf24", border: `1px solid ${project.status === "Live" ? "rgba(34,197,94,0.2)" : project.status === "24/7" ? "rgba(59,130,246,0.2)" : "rgba(251,191,36,0.2)"}`, fontWeight: 500 }}>
                    {project.status}
                  </span>
                </div>
                <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 8 }}>{project.title}</h3>
                <p style={{ fontSize: 13, color: "#94a3b8", lineHeight: 1.7, flex: 1, marginBottom: 16 }}>{project.desc}</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {project.tech.map((t) => (
                    <span key={t} style={{ fontSize: 11, padding: "2px 8px", borderRadius: 4, background: "rgba(59,130,246,0.08)", color: "#60a5fa", border: "1px solid rgba(59,130,246,0.15)" }}>{t}</span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Tech Stack */}
      <section style={{ borderTop: "1px solid #1e293b", background: "#0f172a", padding: "60px 0" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px" }}>
          <Reveal>
            <div style={{ fontSize: 13, fontWeight: 500, color: "#3b82f6", textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>Tech Stack</div>
            <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 32 }}>What I Work With</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {[
                "Next.js", "TypeScript", "React", "Node.js", "Python", "Docker", "Linux",
                "Caddy", "Nginx", "Tailscale", "MariaDB", "Redis", "PostgreSQL",
                "Ollama", "Playwright", "Pandas", "Excel", "Power BI", "Git",
                "Cloudflare", "SteamCMD", "Jellyfin", "Nextcloud", "Portainer",
              ].map((tech) => (
                <span key={tech} style={{ fontSize: 12, padding: "6px 14px", borderRadius: 6, background: "rgba(59,130,246,0.06)", border: "1px solid rgba(59,130,246,0.12)", color: "#94a3b8" }}>
                  {tech}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" style={{ borderTop: "1px solid #1e293b", padding: "80px 0" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px" }}>
          <Reveal>
            <div style={{ maxWidth: 600, textAlign: "center", margin: "0 auto" }}>
              <div style={{ fontSize: 13, fontWeight: 500, color: "#3b82f6", textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>Get in Touch</div>
              <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 16 }}>Let's Connect</h2>
              <p style={{ color: "#94a3b8", marginBottom: 32, lineHeight: 1.7 }}>
                Interested in accounting services, homelab discussions, or just want to say hi? I'm always open to a good conversation.
              </p>
              <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
                <a href="mailto:saransh.verma1996@gmail.com" className="magnetic-btn" style={{ padding: "12px 28px", background: "#3b82f6", color: "#fff", fontSize: 14, fontWeight: 500, borderRadius: 8, textDecoration: "none" }}>
                  Email Me
                </a>
                <a href="https://linkedin.com/in/verma-saransh" target="_blank" rel="noopener noreferrer" className="magnetic-btn" style={{ padding: "12px 28px", border: "1px solid #334155", color: "#f1f5f9", fontSize: 14, fontWeight: 500, borderRadius: 8, textDecoration: "none" }}>
                  LinkedIn
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <footer style={{ borderTop: "1px solid #1e293b", padding: "24px 0" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px", display: "flex", justifyContent: "space-between", fontSize: 13, color: "#64748b" }}>
          <div>© 2026 Saransh Verma</div>
          <div>Self-hosted in Calgary, Alberta</div>
        </div>
      </footer>
    </div>
  );
}
