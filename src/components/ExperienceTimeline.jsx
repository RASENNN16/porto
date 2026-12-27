import { Award, BookOpen, Shield, GraduationCap, Briefcase, Network, Server } from 'lucide-react'

const certifications = [
  {
    name: 'BNSP Junior Network Administrator (JNA)',
    issuer: 'Lembaga Sertifikasi Profesi Teknologi Digital (LSP TD)',
    year: 'Certified',
    icon: Award,
    color: 'text-terminal-amber',
  },
  {
    name: 'Teknik Jaringan Komputer dan Telekomunikasi (TJKT)',
    issuer: 'Vocational High School Graduate',
    year: '2026',
    icon: GraduationCap,
    color: 'text-matrix',
  },
  {
    name: 'Undergraduate Student',
    issuer: 'Semester 1 — Currently Enrolled',
    year: 'Active',
    icon: BookOpen,
    color: 'text-terminal-cyan',
  },
]

const experiences = [
  {
    role: 'IT Intern',
    company: 'Cloud Infrastructure Company',
    period: 'Jan 2026 – Mar 2026',
    desc: 'Assembled and configured PC and lab workstations, installed LAN networks with MikroTik VLAN, DHCP, and basic routing, operated Debian Linux servers with MySQL, installed CCTV with DVR/NVR, and handled hardware maintenance and troubleshooting.',
    tags: ['MikroTik', 'LAN', 'Debian Linux', 'MySQL', 'CCTV DVR/NVR', 'Hardware Support'],
    active: true,
  },
  {
    role: 'Computer Laboratory Assistant (ASLAB)',
    company: 'School Computer Laboratory',
    period: '2024 – 2025 · 1 year, Grade 11',
    desc: 'Assembled and set up 30+ PC workstation units, performed cable management, crimped RJ45 UTP network cables, configured local network switching, and supported daily lab operations.',
    tags: ['30+ Workstations', 'RJ45 Crimping', 'Switching', 'Cable Management', 'Lab Support'],
    active: false,
  },
]

export default function ExperienceTimeline() {
  return (
    <div className="space-y-12">
      {/* Certifications & Education */}
      <div>
        <div className="flex items-center gap-3 mb-6">
          <Award size={18} className="text-terminal-amber" />
          <h2 className="text-lg text-terminal-amber font-bold tracking-wider uppercase">
            Certifications & Qualifications
          </h2>
          <div className="flex-1 h-px bg-terminal-border"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {certifications.map((cert) => {
            const IconComp = cert.icon
            return (
              <div
                key={cert.name}
                className="glass-terminal rounded-lg p-5 text-center hover:border-matrix/40 transition-all duration-300 group cursor-default"
              >
                <div className="w-12 h-12 rounded-full bg-terminal-bg/80 border border-terminal-border flex items-center justify-center mx-auto mb-3 group-hover:border-matrix/40 transition-colors">
                  <IconComp size={24} className={`${cert.color} group-hover:scale-110 transition-transform duration-300`} />
                </div>
                <div className="text-sm text-slate-100 font-bold mb-1">{cert.name}</div>
                <div className="text-xs text-slate-400 mb-2">{cert.issuer}</div>
                <span className="inline-block text-[10px] px-2.5 py-0.5 rounded-full bg-matrix/10 text-matrix border border-matrix/30 font-mono font-semibold">
                  {cert.year}
                </span>
              </div>
            )
          })}
        </div>
      </div>

      {/* Experience Timeline */}
      <div>
        <div className="flex items-center gap-3 mb-6">
          <BookOpen size={18} className="text-terminal-cyan" />
          <h2 className="text-lg text-terminal-cyan font-bold tracking-wider uppercase">
            Practical Work Experience & Projects
          </h2>
          <div className="flex-1 h-px bg-terminal-border"></div>
        </div>

        <div className="relative">
          {/* Timeline continuous vertical line */}
          <div className="absolute left-4 md:left-6 top-0 bottom-0 w-px bg-terminal-border"></div>

          <div className="space-y-6">
            {experiences.map((exp, i) => (
              <div key={i} className="relative pl-12 md:pl-16">
                {/* Timeline dot */}
                <div className={`absolute left-3 md:left-5 top-2 w-3 h-3 rounded-full border-2 ${
                  exp.active
                    ? 'bg-terminal-green border-terminal-green shadow-lg shadow-terminal-green/40'
                    : 'bg-terminal-surface border-terminal-border'
                }`}>
                  {exp.active && (
                    <span className="absolute -inset-1 rounded-full bg-terminal-green/30 animate-ping"></span>
                  )}
                </div>

                <div className="glass-terminal rounded-lg p-5 hover:border-matrix/30 transition-all duration-300">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-2">
                    <div>
                      <h3 className="text-sm md:text-base text-terminal-amber font-bold">{exp.role}</h3>
                      <p className="text-xs text-slate-400 font-mono">{exp.company}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      {exp.active && (
                        <span className="text-[10px] px-2 py-0.5 bg-terminal-green/10 text-terminal-green rounded border border-terminal-green/30 font-bold font-mono">
                          FEATURED
                        </span>
                      )}
                      <span className="text-[11px] text-slate-400 font-mono">[{exp.period}]</span>
                    </div>
                  </div>
                  <p className="text-xs md:text-sm text-slate-300 leading-relaxed mb-3">{exp.desc}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] px-2 py-0.5 rounded bg-terminal-bg text-matrix border border-matrix/20 font-mono"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
