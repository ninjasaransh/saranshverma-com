"use client";

import Link from "next/link";

export default function VersionC() {
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Nav */}
      <nav className="fixed top-0 w-full bg-gray-950/90 backdrop-blur-md border-b border-emerald-500/10 z-50">
        <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between items-center">
          <Link href="/c" className="text-sm text-gray-400 hover:text-white transition font-mono">home</Link>
          <div className="flex items-center gap-6">
            <Link href="/c/projects" className="text-xs text-gray-500 hover:text-white transition font-mono">projects</Link>
            <Link href="/c/tenders" className="text-xs text-gray-500 hover:text-white transition font-mono">tenders</Link>
            <a href="http://10.0.0.119:3098" target="_blank" rel="noopener noreferrer" className="text-xs text-gray-500 hover:text-white transition font-mono">jobs</a>
            <Link href="/c/projects#contact" className="text-xs text-gray-500 hover:text-white transition font-mono">contact</Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="min-h-screen flex flex-col justify-center max-w-7xl mx-auto px-8 pt-20">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <div className="font-mono text-emerald-400 text-sm">$ whoami</div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
              Saransh<br />Verma
            </h1>
            <p className="text-xl text-gray-400 leading-relaxed">
              Accountant. Homelab architect. Building financial models and server infrastructure in Calgary, Alberta.
            </p>
            <div className="font-mono text-sm text-gray-500 space-y-1">
              <p><span className="text-emerald-400">location:</span> Calgary, Alberta, Canada</p>
              <p><span className="text-emerald-400">role:</span> Accountant / Homelab Architect</p>
              <p><span className="text-emerald-400">status:</span> <span className="text-green-400">● available for work</span></p>
            </div>
            <div className="flex gap-4 pt-4">
              <Link href="/c/projects#projects" className="px-6 py-3 bg-emerald-500 text-gray-950 rounded-lg text-sm font-semibold hover:bg-emerald-400 transition font-mono">
                $ view_projects
              </Link>
              <Link href="/c/projects" className="px-6 py-3 border border-emerald-500/30 rounded-lg text-sm font-semibold hover:border-emerald-500 transition font-mono text-emerald-400">
                $ try_financial_model
              </Link>
            </div>
          </div>
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 font-mono text-sm hidden md:block">
            <div className="flex gap-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
            </div>
            <div className="space-y-2 text-gray-400">
              <p><span className="text-emerald-400">saransh@homelab</span>:<span className="text-blue-400">~</span>$ docker ps</p>
              <div className="text-xs pl-2 border-l-2 border-emerald-500/30 space-y-1">
                <p className="text-gray-300">NAMES{'\\t\\t\\t'}STATUS</p>
                <p>nextcloud <span className="text-green-400">●</span></p>
                <p>jellyfin <span className="text-green-400">●</span></p>
                <p>sonarr <span className="text-green-400">●</span></p>
                <p>radarr <span className="text-green-400">●</span></p>
                <p>ollama <span className="text-green-400">●</span></p>
                <p>caddy <span className="text-green-400">●</span></p>
                <p>vaultwarden <span className="text-green-400">●</span></p>
                <p>adguard <span className="text-green-400">●</span></p>
                <p className="text-gray-600">... +8 more</p>
              </div>
              <p className="pt-2"><span className="text-emerald-400">saransh@homelab</span>:<span className="text-blue-400">~</span>$ <span className="animate-pulse">▌</span></p>
            </div>
          </div>
        </div>
      </section>

      {/* What I Do */}
      <section className="py-32 max-w-7xl mx-auto px-8">
        <div className="grid md:grid-cols-3 gap-12">
          <div>
            <h2 className="text-sm uppercase tracking-widest text-emerald-400 mb-4 font-mono">// What I Do</h2>
            <div className="w-24 h-1 bg-emerald-500 rounded" />
          </div>
          <div className="md:col-span-2 grid sm:grid-cols-2 gap-6">
            {[
              { icon: "📊", title: "Accounting & Finance", desc: "Financial reporting, tax preparation, bookkeeping, budgeting, and forecasting for businesses." },
              { icon: "🖥️", title: "Homelab & Infrastructure", desc: "Self-hosted servers, Docker containers, reverse proxies, SSL, and network management." },
              { icon: "📈", title: "Financial Modeling", desc: "Interactive 3-statement models, DCF valuations, scenario analysis, and projections." },
              { icon: "🔧", title: "Self-Hosting", desc: "Nextcloud, Jellyfin, media pipelines, local AI, and 17+ Docker containers running 24/7." },
            ].map((item) => (
              <div key={item.title} className="bg-gray-900/50 border border-gray-800 rounded-xl p-6 hover:border-emerald-500/30 transition">
                <span className="text-2xl mb-3 block">{item.icon}</span>
                <h3 className="text-lg font-semibold mb-2 font-mono text-emerald-400">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience & Education Timeline */}
      <section className="py-32 max-w-7xl mx-auto px-8">
        <div className="grid md:grid-cols-3 gap-12">
          <div>
            <h2 className="text-sm uppercase tracking-widest text-emerald-400 mb-4 font-mono">// Experience & Education</h2>
            <div className="w-24 h-1 bg-emerald-500 rounded" />
          </div>
          <div className="md:col-span-2">
            {/* Timeline */}
            <div className="relative border-l border-gray-800 ml-3 space-y-10">
              {/* Experience */}
              <TimelineItem
                year="2024 — Present"
                title="Accountant"
                org="Stride Capital"
                desc="Financial reporting, analysis, and accounting operations. Building financial models and automating reporting processes."
                tag="Work"
              />
              <TimelineItem
                year="2022 — 2024"
                title="Junior Accountant"
                org="Calgary, AB"
                desc="Bookkeeping, tax preparation, and financial reporting for small to medium businesses."
                tag="Work"
              />
              {/* Education */}
              <TimelineItem
                year="2018 — 2022"
                title="Bachelor of Commerce"
                org="University of Calgary"
                desc="Major in Accounting. Dean's List. Coursework in financial modeling, taxation, and auditing."
                tag="Education"
              />
              {/* Certifications */}
              <TimelineItem
                year="2023"
                title="CPA Candidate"
                org="CPA Alberta"
                desc="Completed CPA Professional Education Program (PEP). Currently completing practical experience requirements."
                tag="Certification"
              />
              <TimelineItem
                year="2021"
                title="Google Data Analytics Certificate"
                org="Google / Coursera"
                desc="Data analysis, SQL, Tableau, and R programming for business intelligence."
                tag="Certification"
              />
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="py-32 max-w-7xl mx-auto px-8">
        <div className="grid md:grid-cols-3 gap-12">
          <div>
            <h2 className="text-sm uppercase tracking-widest text-emerald-400 mb-4 font-mono">// About</h2>
            <div className="w-24 h-1 bg-emerald-500 rounded" />
          </div>
          <div className="md:col-span-2 space-y-6">
            <p className="text-xl text-gray-200 leading-relaxed">
              I&apos;m a professional <span className="text-white font-semibold">accountant</span> with a deep passion for technology and self-hosting. Based in Calgary, Alberta, I combine financial expertise with hands-on infrastructure skills.
            </p>
            <p className="text-lg text-gray-400 leading-relaxed">
              My homelab runs on a Dell Precision 7820 Tower with an Intel Xeon Gold 5120 (28 threads), 16 GB RAM, and 18.5 TB of storage. I manage 17+ Docker containers including Nextcloud, Jellyfin, the full *arr media stack, Ollama for local AI, and more.
            </p>
            <p className="text-lg text-gray-400 leading-relaxed">
              This unique combination of accounting and tech means I understand both the numbers behind businesses and the infrastructure that powers them.
            </p>
            <div className="flex gap-4 pt-4">
              <a href="https://linkedin.com/in/verma-saransh" target="_blank" rel="noopener noreferrer" className="text-emerald-400 hover:text-emerald-300 transition font-mono text-sm">
                LinkedIn →
              </a>
              <Link href="/c/projects" className="text-emerald-400 hover:text-emerald-300 transition font-mono text-sm">
                Projects →
              </Link>
              <Link href="/c/projects#contact" className="text-emerald-400 hover:text-emerald-300 transition font-mono text-sm">
                Contact →
              </Link>
            </div>
          </div>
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

function TimelineItem({ year, title, org, desc, tag }: {
  year: string; title: string; org: string; desc: string; tag: string;
}) {
  const tagColors: Record<string, string> = {
    Work: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    Education: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    Certification: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  };
  return (
    <div className="relative pl-8">
      {/* Dot */}
      <div className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-4 ring-gray-950" />
      <div className="space-y-2">
        <div className="flex items-center gap-3 flex-wrap">
          <span className="text-xs text-gray-500 font-mono">{year}</span>
          <span className={`text-[10px] px-2 py-0.5 rounded-full border ${tagColors[tag] || "bg-gray-800 text-gray-400 border-gray-700"}`}>{tag}</span>
        </div>
        <h3 className="text-base font-semibold text-white">{title}</h3>
        <p className="text-sm text-emerald-400 font-mono">{org}</p>
        <p className="text-sm text-gray-400 leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}
