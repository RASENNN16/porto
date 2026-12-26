import { Terminal, ArrowUp } from 'lucide-react'

function GithubIcon({ size = 16, className = '' }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65S8.93 17.38 9 18v4"/>
      <path d="M9 18c-4.51 2-5-2-7-2"/>
    </svg>
  )
}

function LinkedinIcon({ size = 16, className = '' }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
      <rect width="4" height="12" x="2" y="9"/>
      <circle cx="4" cy="4" r="2"/>
    </svg>
  )
}

function InstagramIcon({ size = 16, className = '' }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
    </svg>
  )
}

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="border-t border-terminal-border mt-16 relative bg-terminal-bg/80">
      {/* Gradient line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-matrix/40 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Top row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-6">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-matrix/10 border border-matrix/30 flex items-center justify-center">
              <Terminal size={18} className="text-matrix" />
            </div>
            <div>
              <div className="text-sm text-slate-100 font-bold">RASENNN16 — Junior Network Technician & IT Support</div>
              <div className="text-[11px] text-slate-400">
                Ready to contribute to IT operations, hardware maintenance, and network infrastructure.
              </div>
            </div>
          </div>

          {/* Social links */}
          <div className="flex items-center gap-3">
            {[
              { icon: GithubIcon, label: 'GitHub', href: 'https://github.com/RASENNN16', color: 'hover:text-slate-100 hover:border-slate-400' },
              { icon: LinkedinIcon, label: 'LinkedIn', href: 'https://www.linkedin.com/in/alif-kumara-rasendriya-b78b06389/', color: 'hover:text-terminal-cyan hover:border-terminal-cyan/50' },
              { icon: InstagramIcon, label: 'Instagram', href: 'https://www.instagram.com/rasennn16/', color: 'hover:text-terminal-amber hover:border-terminal-amber/50' },
            ].map(({ icon: Icon, label, href, color }) => (
              <a
                key={label}
                href={href}
                className={`w-9 h-9 rounded-lg bg-terminal-surface/70 border border-terminal-border flex items-center justify-center text-slate-400 transition-all duration-300 ${color}`}
                title={label}
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-terminal-border mb-6"></div>

        {/* Bottom row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span>BNSP Certified Junior Network Administrator • Jakarta, Indonesia</span>
            <span className="text-slate-600">|</span>
            <span>© {new Date().getFullYear()} RASENNN16</span>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-[11px] text-slate-500 font-mono">
              35+ PCs • 20+ Nodes • 15+ CCTV • 3 Mos Internship
            </div>
            <button
              onClick={scrollToTop}
              className="w-8 h-8 rounded-lg bg-terminal-surface/70 border border-terminal-border flex items-center justify-center text-slate-400 hover:text-matrix hover:border-matrix/40 transition-all duration-300"
              title="Scroll to top"
            >
              <ArrowUp size={14} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
