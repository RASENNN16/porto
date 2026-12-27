import { useState } from 'react'
import {
  ArrowUpRight, Award, Briefcase, Cable, Camera, Cpu, Database,
  GraduationCap, HardDrive, MapPin, Monitor, Network, Server,
  ShieldCheck, Sparkles, Terminal, Video, Wrench,
} from 'lucide-react'

const services = [
  { icon: Cpu, name: 'PC Assembly', note: '35+ units, lab ready', color: '#E83A7C' },
  { icon: Network, name: 'LAN & MikroTik', note: '20+ nodes installed', color: '#0E9BB5' },
  { icon: Server, name: 'Linux Server', note: 'Debian / Ubuntu + MySQL', color: '#7C5CFF' },
  { icon: Video, name: 'CCTV Setup', note: '15+ nodes, DVR / NVR', color: '#E8A94C' },
  { icon: Wrench, name: 'IT Support', note: 'hardware troubleshooting', color: '#2FA36B' },
  { icon: Database, name: 'Web & Database', note: 'Apache / Nginx support', color: '#C2184A' },
]

const projects = [
  { icon: Monitor, name: 'Computer Lab Installation', stack: '30+ PCs • Cable Management', desc: 'Assembly, setup, and tidy cabling for a school computer lab.' },
  { icon: Server, name: 'Local Linux Server Setup', stack: 'Debian • Apache/Nginx • MySQL', desc: 'Local web server and storage built during internship.' },
  { icon: Camera, name: 'CCTV Installation & Mapping', stack: 'IP Camera • DVR/NVR', desc: 'Camera deployment integrated into a monitoring display.' },
  { icon: HardDrive, name: 'Server Virtualization', stack: 'Proxmox • VMware • Windows Server', desc: 'Multiple OS instances for infrastructure practice.' },
  { icon: Cable, name: 'Lab Infrastructure', stack: 'Cisco • LAN • Subnetting', desc: 'School lab network design and implementation.' },
  { icon: Sparkles, name: 'IoT Smart Home', stack: 'Arduino • C++ • Blynk', desc: 'Basic home automation with sensors and mobile control.' },
]

const steps = [
  { n: '1', title: 'Survey by hand', desc: 'Check the room, the cables, the devices. No guessing, everything gets mapped first.' },
  { n: '2', title: 'Installed twice-checked', desc: 'Crimp, configure, test. MikroTik, LAN, CCTV, and servers verified end to end.' },
  { n: '3', title: 'Finished to order', desc: 'Labeled, documented, and handed over clean — so the next person is not lost.' },
]

function Wave({ fill, flip = false }) {
  return (
    <svg className={`wave ${flip ? 'wave-flip' : ''}`} viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
      <path fill={fill} d="M0,0 L1440,0 L1440,28 C1320,78 1240,18 1120,44 C1000,70 940,22 820,48 C700,74 640,20 520,46 C400,72 340,24 220,48 C120,68 60,40 0,58 Z" />
    </svg>
  )
}

function Sparkle({ className = '' }) {
  return <span className={`sparkle ${className}`} aria-hidden="true">✦</span>
}

export default function App() {
  const [split, setSplit] = useState(false)
  const [mode, setMode] = useState('kerja')

  return (
    <div className="page">
      <header className="hero">
        <nav className="nav">
          <a className="logo" href="#top">RASENNN16<sup>®</sup></a>
          <div className="nav-links">
            <a href="#services">Services</a>
            <a href="#projects">Projects</a>
            <a href="#journey">Journey</a>
          </div>
          <a className="bag" href="#contact">Hire me <span className="bag-count">!</span></a>
        </nav>

        <div className="hero-stage" id="top">
          <h1 className="giant">NETWORK</h1>
          <div className="tape" aria-hidden="true">
            <div className="tape-track">
              {Array.from({ length: 2 }).map((_, i) => (
                <span key={i}>MIKROTIK ✦ LINUX SERVER ✦ CCTV ✦ PROXMOX ✦ LAN ✦ IT SUPPORT ✦&nbsp;</span>
              ))}
            </div>
          </div>

          <button
            type="button"
            className={`hero-photo ${split ? 'is-split' : ''}`}
            onClick={() => setSplit(!split)}
            aria-label="Toggle profile photo details"
          >
            <span className="photo-half photo-left"><img src="/profile.png" alt="RASENNN16 — Junior Network Technician & IT Support" /></span>
            <span className="photo-half photo-right"><img src="/profile.png" alt="" /></span>
            {!split && (
              <span className="sticker">
                <em>BNSP Certified</em>
                <small>Junior Network Administrator</small>
              </span>
            )}
            {split && (
              <span className="split-stats">
                <strong>35+ PCs</strong><strong>20+ nodes</strong><strong>15+ CCTV</strong>
              </span>
            )}
          </button>

          <Sparkle className="sp1" /><Sparkle className="sp2" /><Sparkle className="sp3" />
          <span className="float-chip chip-a">RJ45</span>
          <span className="float-chip chip-b">DHCP</span>
          <span className="float-chip chip-c">VLAN</span>

          <p className="hand-note note-left">Junior Network Technician<br />& IT Support, Jakarta</p>
          <a className="ticket" href="#projects">See the projects</a>
          <p className="price-note">OPEN TO WORK<br /><strong>Part-time / Intern</strong></p>
        </div>
        <Wave fill="#FFF9E8" />
      </header>

      <section className="section cream">
        <h2 className="section-title">Behind the network</h2>
        <p className="lede">IT infrastructure, handled like craft — surveyed, installed, and documented by hand.</p>
        <div className="steps">
          {steps.map((s) => (
            <article className="step" key={s.n}>
              <span className="step-num">{s.n}</span>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section cream" id="services">
        <div className="title-row">
          <h2 className="section-title">The line-up</h2>
          <span className="hand-note inline-note">six flavours of infra!</span>
        </div>
        <div className="menu-grid">
          {services.map((s) => (
            <article className="menu-item" key={s.name} style={{ '--accent': s.color }}>
              <span className="menu-blob" aria-hidden="true" />
              <s.icon className="menu-icon" strokeWidth={1.6} />
              <h3>{s.name}</h3>
              <p>{s.note}</p>
              <span className="peek">peek →</span>
            </article>
          ))}
        </div>
      </section>

      <section className="section cream" id="projects">
        <div className="title-row">
          <h2 className="section-title">Fresh projects</h2>
          <span className="hand-note inline-note">real work, no filler</span>
        </div>
        <div className="menu-grid projects-grid">
          {projects.map((p) => (
            <article className="menu-item project-item" key={p.name}>
              <span className="menu-blob" aria-hidden="true" />
              <p.icon className="menu-icon" strokeWidth={1.6} />
              <h3>{p.name}</h3>
              <p className="stack">{p.stack}</p>
              <p>{p.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section pink-section" id="journey">
        <Wave fill="#FFF9E8" flip />
        <div className="split-layout">
          <div className="blob-card">
            <span className="blob-caption">the journey so far</span>
            <ul className="journey-list">
              <li><Briefcase /> <span><strong>IT Intern — Nusanode</strong><small>Jan–Mar 2026 • Cloud infrastructure, 3 months</small></span></li>
              <li><Monitor /> <span><strong>Computer Laboratory Assistant</strong><small>SMK Media Informatika • 2024–2025</small></span></li>
              <li><Award /> <span><strong>BNSP Junior Network Administrator</strong><small>LSP Teknologi Digital</small></span></li>
              <li><GraduationCap /> <span><strong>Universitas Budi Luhur</strong><small>Undergraduate, semester 1 • SMK TJKT graduate 2026</small></span></li>
            </ul>
          </div>

          <div>
            <h2 className="section-title">Double dip!</h2>
            <p className="lede">
              Student on weekdays, technician on the side. Classes run Monday–Thursday,
              so work fits Friday–Sunday, evenings, hybrid or remote.
            </p>
            <div className="toggle-row" role="tablist" aria-label="Availability">
              <button type="button" className={mode === 'kuliah' ? 'toggle active' : 'toggle'} onClick={() => setMode('kuliah')}>Mon–Thu: Kuliah</button>
              <button type="button" className={mode === 'kerja' ? 'toggle active' : 'toggle'} onClick={() => setMode('kerja')}>Fri–Sun: Kerja</button>
            </div>
            <p className="mode-text">
              {mode === 'kuliah'
                ? 'Semester 1 at Universitas Budi Luhur. Still reachable for remote helpdesk and documentation outside class hours.'
                : 'Ready for on-site installs, lab setup, CCTV mapping, network troubleshooting — or hybrid IT support.'}
            </p>
            <p className="hand-note inline-note"><MapPin size={18} /> Based in Jakarta, Indonesia</p>
          </div>
        </div>
        <Wave fill="#F8BAD2" />
      </section>

      <footer className="footer" id="contact">
        <div className="footer-cols">
          <div>
            <h4>Find me</h4>
            <a href="https://github.com/RASENNN16" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={16} /></a>
            <a href="https://www.linkedin.com/in/alif-kumara-rasendriya-b78b06389/" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={16} /></a>
            <a href="https://www.instagram.com/rasennn16/" target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={16} /></a>
          </div>
          <div>
            <h4>Availability</h4>
            <p>Part-time • Internship • Freelance</p>
            <p>Fri–Sun on-site, hybrid / remote</p>
          </div>
          <div>
            <h4>Say hello</h4>
            <p className="hand-note footer-note">systems operational!</p>
            <a href="#top">Back to the top ↑</a>
          </div>
        </div>
        <div className="footer-band">
          <span className="footer-giant">RASENNN16</span>
          <p><ShieldCheck size={16} /> BNSP Certified Junior Network Administrator • <Terminal size={16} /> Jakarta, Indonesia</p>
        </div>
      </footer>
    </div>
  )
}
