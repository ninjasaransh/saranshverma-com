"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useCallback } from "react";

/* ===== PARTICLE CANVAS ===== */
function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const particles: { x: number; y: number; vx: number; vy: number; r: number; o: number }[] = [];
    for (let i = 0; i < 50; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r: Math.random() * 2 + 0.5,
        o: Math.random() * 0.5 + 0.1,
      });
    }

    function draw() {
      ctx!.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;
        ctx!.beginPath();
        ctx!.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx!.fillStyle = `rgba(59, 130, 246, ${p.o})`;
        ctx!.fill();
      }
      // connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx!.beginPath();
            ctx!.moveTo(particles[i].x, particles[i].y);
            ctx!.lineTo(particles[j].x, particles[j].y);
            ctx!.strokeStyle = `rgba(59, 130, 246, ${0.08 * (1 - dist / 120)})`;
            ctx!.lineWidth = 0.5;
            ctx!.stroke();
          }
        }
      }
      animId = requestAnimationFrame(draw);
    }
    draw();

    const handleResize = () => {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener("resize", handleResize);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return <canvas ref={canvasRef} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }} />;
}

/* ===== TYPEWRITER ===== */
function TypeWriter({ text, speed = 80 }: { text: string; speed?: number }) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    let i = 0;
    setDisplayed("");
    setDone(false);
    const interval = setInterval(() => {
      i++;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) {
        clearInterval(interval);
        setDone(true);
      }
    }, speed);
    return () => clearInterval(interval);
  }, [text, speed]);

  return (
    <span>
      {displayed}
      {!done && <span className="typewriter-cursor" style={{ marginLeft: 2 }} />}
    </span>
  );
}

/* ===== ANIMATED COUNTER ===== */
function AnimCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          let n = 0;
          const step = Math.max(1, Math.floor(target / 60));
          const interval = setInterval(() => {
            n += step;
            if (n >= target) {
              n = target;
              clearInterval(interval);
            }
            setCount(n);
          }, 20);
        }
      },
      { threshold: 0.5 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [target]);

  return <span ref={ref}>{count}{suffix}</span>;
}

/* ===== SCROLL REVEAL WRAPPER ===== */
function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? "visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}s` }}
    >
      {children}
    </div>
  );
}

/* ===== MAIN PAGE ===== */
export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);

  return (
    <div style={{ minHeight: "100vh", background: "#0f172a", color: "#f1f5f9", fontFamily: "'Inter', system-ui, -apple-system, sans-serif", lineHeight: 1.6, overflow: "hidden" }}>

      {/* ===== NAV ===== */}
      <nav style={{ position: "sticky", top: 0, width: "100%", background: "rgba(15,23,42,0.95)", backdropFilter: "blur(8px)", borderBottom: "1px solid #1e293b", zIndex: 50, padding: "16px 0" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Link href="/c" style={{ fontSize: 14, fontWeight: 600, color: "#3b82f6", textDecoration: "none" }}>← home</Link>
          <div style={{ display: "flex", gap: 32 }}>
            <Link href="/c/projects" className="nav-link" style={{ fontSize: 13, color: "#94a3b8", textDecoration: "none" }}>Projects</Link>
            <Link href="/c/projects#contact" className="nav-link" style={{ fontSize: 13, color: "#94a3b8", textDecoration: "none" }}>Contact</Link>
          </div>
        </div>
      </nav>

      {/* ===== HERO ===== */}
      <section ref={heroRef} style={{ position: "relative", maxWidth: 1100, margin: "0 auto", padding: "80px 24px 60px", minHeight: "70vh", display: "flex", alignItems: "center" }}>
        <ParticleField />

        <div style={{ position: "relative", zIndex: 1, width: "100%" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "center" }}>

            {/* Left */}
            <div>
              <div className="hero-animate-delay-1" style={{ display: "inline-block", padding: "6px 16px", background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.3)", borderRadius: 999, color: "#60a5fa", fontSize: 13, fontWeight: 500, marginBottom: 20 }}>
                Accountant &amp; Homelab Architect
              </div>

              <h1 className="hero-animate-delay-2" style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.1, marginBottom: 16 }}>
                <span className="gradient-text">Saransh Verma</span>
              </h1>

              <p className="hero-animate-delay-3" style={{ fontSize: 18, color: "#94a3b8", maxWidth: 540, marginBottom: 24, minHeight: 80 }}>
                <TypeWriter text="Results-driven Accounting and Finance professional with 4+ years of experience in financial reporting, general ledger management, and month-end close. Self-hosting infrastructure enthusiast — 17+ Docker containers running 24/7." speed={25} />
              </p>

              <div className="hero-animate-delay-4" style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 24 }}>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 13, color: "#94a3b8" }}>
                  <span className="status-pulse" style={{ width: 8, height: 8, borderRadius: "50%", background: "#22c55e", display: "inline-block" }}></span>
                  Available for work
                </span>
                <span style={{ fontSize: 13, color: "#94a3b8" }}>Calgary, AB</span>
              </div>

              <div className="hero-animate-delay-5" style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <Link href="/c/projects" className="magnetic-btn" style={{ padding: "10px 24px", background: "#3b82f6", color: "#fff", fontSize: 14, fontWeight: 500, borderRadius: 8, textDecoration: "none", display: "inline-block" }}>View Projects</Link>
                <Link href="/c/projects#contact" className="magnetic-btn" style={{ padding: "10px 24px", border: "1px solid #334155", color: "#f1f5f9", fontSize: 14, fontWeight: 500, borderRadius: 8, textDecoration: "none", display: "inline-block" }}>Get in Touch</Link>
              </div>
            </div>

            {/* Right - Terminal */}
            <div className="hero-animate-delay-3 glow-pulse" style={{ background: "#1e293b", border: "1px solid #334155", borderRadius: 12, padding: 20, fontFamily: "monospace", fontSize: 12, position: "relative", overflow: "hidden" }}>
              {/* Orbiting dots */}
              <div className="orbit-dot" style={{ position: "absolute", top: 10, right: 10, width: 6, height: 6, borderRadius: "50%", background: "#3b82f6", "--orbit-radius": "30px", "--orbit-duration": "4s", opacity: 0.4 } as any} />
              <div className="orbit-dot" style={{ position: "absolute", bottom: 15, right: 20, width: 4, height: 4, borderRadius: "50%", background: "#8b5cf6", "--orbit-radius": "20px", "--orbit-duration": "6s", opacity: 0.3 } as any} />

              <div style={{ display: "flex", gap: 6, marginBottom: 12 }}>
                <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#f87171" }}></div>
                <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#fbbf24" }}></div>
                <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#4ade80" }}></div>
              </div>
              <div style={{ color: "#94a3b8", marginBottom: 4 }}><span style={{ color: "#3b82f6" }}>$</span> docker ps</div>
              <div style={{ paddingLeft: 12, borderLeft: "1px solid #334155", color: "#f1f5f9" }}>
                <div style={{ marginBottom: 2 }}>NAMES<span style={{ marginLeft: 16 }}>STATUS</span></div>
                <div>nextcloud <span style={{ color: "#4ade80" }}>● running</span></div>
                <div>jellyfin <span style={{ color: "#4ade80" }}>● running</span></div>
                <div>sonarr <span style={{ color: "#4ade80" }}>● running</span></div>
                <div>radarr <span style={{ color: "#4ade80" }}>● running</span></div>
                <div>ollama <span style={{ color: "#4ade80" }}>● running</span></div>
                <div>caddy <span style={{ color: "#4ade80" }}>● running</span></div>
                <div style={{ color: "#64748b" }}>... +11 more</div>
              </div>
              <div style={{ color: "#94a3b8", marginTop: 8 }}><span style={{ color: "#3b82f6" }}>$</span> uptime</div>
              <div style={{ color: "#f1f5f9" }}>14 days, 7:42</div>
              <div style={{ color: "#94a3b8", marginTop: 8 }}><span style={{ color: "#3b82f6" }}>$</span> <span className="terminal-cursor"></span></div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== STATS BAR ===== */}
      <section style={{ borderTop: "1px solid #1e293b", borderBottom: "1px solid #1e293b", padding: "32px 0", background: "rgba(15,23,42,0.8)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24, textAlign: "center" }}>
          {[
            { num: 4, suffix: "+", label: "Years Experience" },
            { num: 17, suffix: "+", label: "Docker Containers" },
            { num: 13, suffix: "TB", label: "Storage" },
            { num: 99, suffix: "%", label: "Uptime" },
          ].map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1}>
              <div style={{ fontSize: 32, fontWeight: 700, color: "#3b82f6", fontFamily: "monospace" }}>
                <AnimCounter target={s.num} suffix={s.suffix} />
              </div>
              <div style={{ fontSize: 12, color: "#64748b", marginTop: 4, textTransform: "uppercase", letterSpacing: 1 }}>{s.label}</div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ===== WHAT I DO ===== */}
      <section style={{ borderTop: "1px solid #1e293b", padding: "80px 0", background: "#0f172a" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px" }}>
          <Reveal>
            <div style={{ fontSize: 13, fontWeight: 500, color: "#3b82f6", textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>Expertise</div>
            <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 40 }}>What I Do</h2>
          </Reveal>
          <div className="stagger-children" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 20 }}>
            {[
              { icon: "📊", title: "Accounting & Finance", desc: "Financial reporting, tax preparation, bookkeeping, budgeting, and forecasting." },
              { icon: "🖥️", title: "Homelab & Infrastructure", desc: "Self-hosted servers, Docker, reverse proxies, SSL, and network management." },
              { icon: "📈", title: "Financial Modeling", desc: "3-statement models, DCF valuations, scenario analysis, and projections." },
              { icon: "🔧", title: "Self-Hosting", desc: "Nextcloud, Jellyfin, *arr stack, Ollama AI, and 17+ containers 24/7." },
            ].map((item, i) => (
              <Reveal key={item.title} delay={i * 0.1}>
                <div className="card-3d" style={{ background: "#1e293b", border: "1px solid #334155", borderRadius: 12, padding: 24, height: "100%" }}>
                  <span style={{ fontSize: 28, display: "block", marginBottom: 12 }}>{item.icon}</span>
                  <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 6 }}>{item.title}</h3>
                  <p style={{ fontSize: 13, color: "#94a3b8", lineHeight: 1.6 }}>{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== EXPERIENCE ===== */}
      <section style={{ borderTop: "1px solid #1e293b", padding: "80px 0" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px" }}>
          <Reveal>
            <div style={{ fontSize: 13, fontWeight: 500, color: "#3b82f6", textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>Background</div>
            <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 40 }}>Experience & Education</h2>
          </Reveal>
          <div className="stagger-children" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 32 }}>
            {[
              { year: "2024 — Present", items: [{ title: "Accountant", org: "Stride Capital", tag: "Work" }] },
              { year: "2022 — 2024", items: [{ title: "Junior Accountant", org: "Stride Capital", tag: "Work" }] },
              { year: "2021", items: [{ title: "Co-op Credit Analyst", org: "CIBC", tag: "Work" }] },
              { year: "2020", items: [{ title: "Accounts Payable Specialist", org: "Apex Hotels", tag: "Work" }] },
              { year: "2019 — 2021", items: [{ title: "Business Administration Co-op Diploma", org: "Georgian College, Barrie, ON", tag: "Education" }] },
              { year: "2017 — 2019", items: [{ title: "BBA — Finance & Accounting", org: "GLS University, Gujarat, India", tag: "Education" }] },
            ].map((group, i) => (
              <Reveal key={group.year} delay={i * 0.08}>
                <div style={{ borderLeft: "2px solid #3b82f6", paddingLeft: 16 }}>
                  <div style={{ fontSize: 12, color: "#64748b", fontWeight: 500, marginBottom: 8 }}>{group.year}</div>
                  {group.items.map((item) => (
                    <div key={item.title} style={{ marginBottom: 16 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                        <span style={{ fontSize: 10, padding: "2px 8px", borderRadius: 4, background: item.tag === "Work" ? "rgba(59,130,246,0.1)" : "rgba(139,92,246,0.1)", color: item.tag === "Work" ? "#60a5fa" : "#a78bfa", border: `1px solid ${item.tag === "Work" ? "rgba(59,130,246,0.2)" : "rgba(139,92,246,0.2)"}` }}>{item.tag}</span>
                      </div>
                      <div style={{ fontWeight: 600, marginBottom: 2 }}>{item.title}</div>
                      <div style={{ fontSize: 13, color: "#60a5fa" }}>{item.org}</div>
                    </div>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== ABOUT ===== */}
      <section style={{ borderTop: "1px solid #1e293b", padding: "80px 0", background: "#0f172a" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px" }}>
          <Reveal>
            <div style={{ maxWidth: 700 }}>
              <div style={{ fontSize: 13, fontWeight: 500, color: "#3b82f6", textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>About</div>
              <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 20 }}>A bit more</h2>
              <p style={{ color: "#94a3b8", marginBottom: 16, lineHeight: 1.7 }}>
                Results-driven Accounting and Finance professional with 4+ years of experience in financial reporting, general ledger management, and month-end close in high-volume environments. Based in Calgary, I manage a homelab running on a Dell Precision 7820 (Xeon Gold 5120, 16GB RAM, 18.5TB storage) with 17+ Docker containers including Nextcloud, Jellyfin, the full *arr media stack, and Ollama for local AI.
              </p>
              <div style={{ display: "flex", gap: 24, marginTop: 24 }}>
                <a href="https://linkedin.com/in/verma-saransh" target="_blank" rel="noopener noreferrer" className="nav-link" style={{ color: "#3b82f6", textDecoration: "none", fontWeight: 500, fontSize: 14 }}>LinkedIn →</a>
                <Link href="/c/projects" className="nav-link" style={{ color: "#3b82f6", textDecoration: "none", fontWeight: 500, fontSize: 14 }}>Projects →</Link>
                <Link href="/c/projects#contact" className="nav-link" style={{ color: "#3b82f6", textDecoration: "none", fontWeight: 500, fontSize: 14 }}>Contact →</Link>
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
