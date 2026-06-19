"use client";

import Link from "next/link";
import FinancialModel from "../FinancialModel";

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Nav */}
      <nav className="fixed top-0 w-full bg-gray-950/90 backdrop-blur-md border-b border-emerald-500/10 z-50">
        <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between items-center">
          <Link href="/c" className="text-sm text-gray-400 hover:text-white transition font-mono">← home</Link>
          <span className="text-xs text-emerald-400 uppercase tracking-widest font-mono">Projects</span>
        </div>
      </nav>

      {/* Financial Model */}
      <section className="py-24 max-w-[1600px] mx-auto px-8 pt-28">
        <FinancialModel />
      </section>

      {/* Projects */}
      <section id="projects" className="py-24 max-w-7xl mx-auto px-8">
        <h2 className="text-sm uppercase tracking-widest text-emerald-400 mb-4 font-mono">// Projects</h2>
        <div className="w-24 h-1 bg-emerald-500 rounded mb-12" />
        <div className="space-y-6">
          {[
            { name: "Financial Modeling Tool", desc: "Interactive 3-statement financial model with DCF valuation, scenario analysis, break-even, and 30+ adjustable assumptions. Built with Next.js, TypeScript, and Recharts.", tags: ["Next.js", "TypeScript", "Recharts", "Finance"], status: "live", highlight: true },
            { name: "saranshverma.com", desc: "This website. Built with Next.js 15, TypeScript, and Tailwind CSS. Self-hosted behind Caddy with automatic SSL.", tags: ["Next.js", "TypeScript", "Tailwind", "Caddy"], status: "live" },
            { name: "Homelab Infrastructure", desc: "Full homelab on Dell Precision 7820 Tower. 17+ Docker containers, reverse proxy, automated backups.", tags: ["Docker", "Caddy", "Tailscale", "Linux"], status: "live" },
            { name: "Self-Hosted Cloud", desc: "Nextcloud with MariaDB and Redis — private cloud storage and collaboration.", tags: ["Nextcloud", "MariaDB", "Redis"], status: "live" },
            { name: "Media Pipeline", desc: "Fully automated media pipeline. Jellyfin + Sonarr + Radarr + qBittorrent.", tags: ["Jellyfin", "Sonarr", "Radarr"], status: "live" },
            { name: "Local AI", desc: "Ollama running Mistral 7B with Open WebUI. No cloud dependency.", tags: ["Ollama", "Mistral", "AI"], status: "live" },
          ].map((project, i) => (
            <div key={project.name} className={`bg-gray-900/50 border rounded-xl p-6 hover:border-emerald-500/30 transition ${project.highlight ? "border-emerald-500/40 bg-emerald-500/5" : "border-gray-800"}`}>
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <h3 className="text-lg font-semibold font-mono text-emerald-400">{project.name}</h3>
                  {project.highlight && <span className="text-xs px-2 py-0.5 bg-emerald-500/20 text-emerald-300 rounded-full border border-emerald-500/30">★ Featured</span>}
                </div>
                <span className="text-xs px-3 py-1 bg-emerald-500/10 text-emerald-400 rounded-full border border-emerald-500/20">{project.status}</span>
              </div>
              <p className="text-gray-400 mb-4 leading-relaxed">{project.desc}</p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag, j) => (
                  <span key={j} className="text-xs px-3 py-1 bg-gray-800 text-gray-400 rounded-full">{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Server Stats */}
      <section className="py-24 max-w-7xl mx-auto px-8">
        <h2 className="text-sm uppercase tracking-widest text-emerald-400 mb-4 font-mono">// Server Stats</h2>
        <div className="w-24 h-1 bg-emerald-500 rounded mb-12" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { label: "CPU", value: "Xeon Gold 5120", sub: "14c/28t @ 2.2GHz" },
            { label: "RAM", value: "16 GB", sub: "DDR4 ECC" },
            { label: "Storage", value: "18.5 TB", sub: "3x HDD + 1x SSD" },
            { label: "Containers", value: "17+", sub: "Docker" },
          ].map((stat, i) => (
            <div key={i} className="bg-gray-900/50 border border-gray-800 rounded-xl p-6 text-center">
              <div className="text-emerald-400 text-xs uppercase tracking-widest mb-2 font-mono">{stat.label}</div>
              <div className="text-2xl font-bold mb-1">{stat.value}</div>
              <div className="text-gray-500 text-sm">{stat.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 max-w-7xl mx-auto px-8">
        <div className="bg-gray-900/50 border border-emerald-500/20 rounded-2xl p-12 text-center space-y-6">
          <h2 className="text-4xl font-bold">Get in Touch</h2>
          <p className="text-gray-400 max-w-lg mx-auto">Looking for an accountant who understands tech? Or want to talk homelab? Let&apos;s connect.</p>
          <a href="mailto:hello@saranshverma.com" className="inline-block px-8 py-4 bg-emerald-500 text-gray-950 rounded-lg text-lg font-semibold hover:bg-emerald-400 transition font-mono">$ send_email</a>
        </div>
      </section>

      <footer className="border-t border-gray-800 py-8 max-w-7xl mx-auto px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-600 text-sm font-mono">© 2026 Saransh Verma</p>
          <p className="text-gray-600 text-sm font-mono">Self-hosted in Calgary, Alberta 🇨🇦</p>
        </div>
      </footer>
    </div>
  );
}
