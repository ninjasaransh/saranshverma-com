import Link from "next/link";

export default function VersionA() {
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-gray-950/80 backdrop-blur-md border-b border-gray-800/50 z-50">
        <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
          <Link href="/c" className="text-sm text-gray-500 hover:text-white transition">← Back</Link>
          <div className="flex items-center gap-4">
            <Link href="/c" className="text-xs text-gray-600 hover:text-white transition">Version C</Link>
            <span className="text-xs text-gray-600 uppercase tracking-widest">Version A</span>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="min-h-screen flex flex-col justify-center max-w-5xl mx-auto px-6 pt-20">
        <div className="space-y-6">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center text-3xl font-light">
            SV
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
            Saransh<br />Verma
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 max-w-xl">
            Accountant. Homelab builder. Turning numbers into systems and systems into efficiency.
          </p>
          <div className="flex gap-4 pt-4">
            <a href="#about" className="px-6 py-3 bg-white text-gray-950 rounded-full text-sm font-medium hover:bg-gray-200 transition">
              About Me
            </a>
            <a href="#contact" className="px-6 py-3 border border-gray-700 rounded-full text-sm font-medium hover:border-gray-500 transition">
              Get in Touch
            </a>
          </div>
        </div>
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-32 max-w-5xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16">
          <div>
            <h2 className="text-sm uppercase tracking-widest text-gray-500 mb-6">About</h2>
            <p className="text-lg text-gray-300 leading-relaxed">
              I'm a professional accountant based in Calgary, Alberta with a passion for building efficient systems — both financial and technical.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed mt-4">
              When I'm not crunching numbers, I'm running a full homelab with Docker containers, self-hosted services, and enterprise-grade infrastructure at home.
            </p>
          </div>
          <div className="space-y-8">
            <div>
              <h3 className="text-sm uppercase tracking-widest text-gray-500 mb-4">Accounting</h3>
              <ul className="space-y-2 text-gray-300">
                <li>• Financial reporting & analysis</li>
                <li>• Tax preparation & compliance</li>
                <li>• Bookkeeping & payroll</li>
                <li>• Budgeting & forecasting</li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm uppercase tracking-widest text-gray-500 mb-4">Homelab</h3>
              <ul className="space-y-2 text-gray-300">
                <li>• Docker container orchestration</li>
                <li>• Self-hosted cloud & media services</li>
                <li>• Network infrastructure & security</li>
                <li>• Reverse proxy & SSL management</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="py-32 max-w-5xl mx-auto px-6">
        <h2 className="text-sm uppercase tracking-widest text-gray-500 mb-12">What I've Built</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {[
            { name: "Personal Website", desc: "This site — Next.js, Tailwind, self-hosted on homelab", tech: "Next.js • Docker • Caddy" },
            { name: "Homelab Infrastructure", desc: "17+ Docker containers, reverse proxy, SSL, media stack", tech: "Docker • Caddy • Linux" },
            { name: "Self-Hosted Cloud", desc: "Nextcloud instance for file storage and collaboration", tech: "Nextcloud • MariaDB • Redis" },
            { name: "Media Server", desc: "Jellyfin + *arr stack for automated media management", tech: "Jellyfin • Sonarr • Radarr" },
          ].map((project, i) => (
            <div key={i} className="border border-gray-800 rounded-xl p-6 hover:border-gray-600 transition">
              <h3 className="text-lg font-semibold mb-2">{project.name}</h3>
              <p className="text-gray-400 text-sm mb-4">{project.desc}</p>
              <p className="text-gray-600 text-xs">{project.tech}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-32 max-w-5xl mx-auto px-6">
        <div className="text-center space-y-6">
          <h2 className="text-4xl font-bold">Let's Connect</h2>
          <p className="text-gray-400 max-w-md mx-auto">
            Interested in accounting services, homelab discussions, or just want to say hi?
          </p>
          <a href="mailto:hello@saranshverma.com" className="inline-block px-8 py-4 bg-white text-gray-950 rounded-full text-lg font-medium hover:bg-gray-200 transition">
            hello@saranshverma.com
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-8 max-w-5xl mx-auto px-6">
        <p className="text-gray-600 text-sm text-center">© 2026 Saransh Verma. Self-hosted in Calgary, Alberta.</p>
      </footer>
    </div>
  );
}
