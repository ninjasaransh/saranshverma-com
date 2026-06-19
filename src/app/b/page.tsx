import Link from "next/link";

export default function VersionB() {
  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Nav */}
      <nav className="fixed top-0 w-full bg-black/80 backdrop-blur-md border-b border-white/10 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <Link href="/c" className="text-sm text-gray-500 hover:text-white transition">← Back</Link>
          <div className="flex items-center gap-4">
            <Link href="/c" className="text-xs text-gray-500 hover:text-white transition">Version C</Link>
            <span className="text-xs text-purple-400 uppercase tracking-widest font-medium">Version B</span>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="min-h-screen flex flex-col justify-center max-w-6xl mx-auto px-6 pt-20 relative">
        {/* Decorative blobs */}
        <div className="absolute top-20 right-0 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-0 w-72 h-72 bg-pink-600/20 rounded-full blur-3xl" />
        
        <div className="relative z-10 space-y-8">
          <div className="inline-block px-4 py-2 bg-purple-500/10 border border-purple-500/20 rounded-full text-purple-400 text-sm">
            👋 Welcome to my corner of the internet
          </div>
          <h1 className="text-6xl md:text-8xl font-black leading-none">
            Saransh<br />
            <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-orange-400 bg-clip-text text-transparent">
              Verma
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 max-w-2xl leading-relaxed">
            Accountant by day, homelab architect by night. I build things that work — spreadsheets, servers, and everything in between.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <a href="#work" className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full text-lg font-semibold hover:opacity-90 transition shadow-lg shadow-purple-500/25">
              See My Work ↓
            </a>
            <a href="#contact" className="px-8 py-4 border border-white/20 rounded-full text-lg font-semibold hover:bg-white/5 transition">
              Say Hello
            </a>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="py-32 max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12">
          <div className="md:col-span-1">
            <h2 className="text-sm uppercase tracking-widest text-purple-400 mb-4">About Me</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded" />
          </div>
          <div className="md:col-span-2 space-y-6">
            <p className="text-2xl text-gray-200 leading-relaxed">
              I'm a <span className="text-white font-semibold">professional accountant</span> based in Calgary, Alberta. I help businesses make sense of their numbers and build financial systems that scale.
            </p>
            <p className="text-lg text-gray-400 leading-relaxed">
              But I don't stop at spreadsheets. I run a full homelab at home — Docker containers, self-hosted cloud storage, media servers, and enterprise-grade networking. Because why rent servers when you can build your own?
            </p>
            <div className="flex flex-wrap gap-3 pt-4">
              {["Accounting", "Docker", "Linux", "Nextcloud", "Jellyfin", "Caddy", "Tailscale", "MariaDB"].map((tag) => (
                <span key={tag} className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-gray-300">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="work" className="py-32 max-w-6xl mx-auto px-6">
        <h2 className="text-sm uppercase tracking-widest text-purple-400 mb-4 text-center">What I've Built</h2>
        <p className="text-gray-500 text-center mb-16 max-w-lg mx-auto">A mix of accounting systems and homelab infrastructure</p>
        
        <div className="grid md:grid-cols-2 gap-8">
          {[
            { name: "This Website", desc: "Built with Next.js and Tailwind, self-hosted on my homelab behind Caddy with automatic SSL.", color: "from-purple-600 to-blue-600", emoji: "🌐" },
            { name: "Homelab Server", desc: "Dell Precision 7820 Tower running 17+ Docker containers with full media stack and cloud services.", color: "from-pink-600 to-red-600", emoji: "🖥️" },
            { name: "Self-Hosted Cloud", desc: "Nextcloud with MariaDB and Redis — my own private cloud storage and collaboration platform.", color: "from-blue-600 to-cyan-600", emoji: "☁️" },
            { name: "Media Pipeline", desc: "Jellyfin + Sonarr + Radarr + qBittorrent — fully automated media acquisition and streaming.", color: "from-orange-600 to-yellow-600", emoji: "🎬" },
          ].map((project, i) => (
            <div key={i} className="group relative">
              <div className={`absolute inset-0 bg-gradient-to-br ${project.color} rounded-2xl opacity-0 group-hover:opacity-10 transition-opacity`} />
              <div className="border border-white/10 rounded-2xl p-8 hover:border-white/20 transition relative">
                <span className="text-4xl mb-4 block">{project.emoji}</span>
                <h3 className="text-xl font-bold mb-3">{project.name}</h3>
                <p className="text-gray-400 leading-relaxed">{project.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="py-32 max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { num: "17+", label: "Docker Containers" },
            { num: "18.5TB", label: "Storage" },
            { num: "28", label: "CPU Threads" },
            { num: "24/7", label: "Uptime" },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-4xl md:text-5xl font-black bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                {stat.num}
              </div>
              <div className="text-gray-500 text-sm mt-2">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-32 max-w-6xl mx-auto px-6">
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-3xl blur-2xl" />
          <div className="relative border border-white/10 rounded-3xl p-12 md:p-16 text-center space-y-8">
            <h2 className="text-4xl md:text-5xl font-black">Let's Talk</h2>
            <p className="text-gray-400 max-w-lg mx-auto text-lg">
              Whether it's accounting, homelab tech, or just a good conversation about self-hosting — I'm all ears.
            </p>
            <a href="mailto:hello@saranshverma.com" className="inline-block px-10 py-5 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full text-xl font-bold hover:opacity-90 transition shadow-lg shadow-purple-500/25">
              hello@saranshverma.com
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8 max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-600 text-sm">© 2026 Saransh Verma</p>
          <p className="text-gray-600 text-sm">Self-hosted in Calgary, Alberta 🇨🇦</p>
        </div>
      </footer>
    </div>
  );
}
