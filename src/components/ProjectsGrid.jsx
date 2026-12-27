import { Server, Monitor, Video, Network, Cpu } from 'lucide-react'

const projects = [
  {
    title: 'Computer Lab Installation',
    subtitle: 'School Workstations Deployment',
    desc: 'Cable management, physical assembly, OS deployment, and network configuration for 30+ PC units in a school computer lab environment.',
    stack: ['Workstations', 'Lab Setup', 'Cabling', 'OS Deployment'],
    status: 'completed',
    icon: Monitor,
    badge: '30+ Units',
    image: '/foto lab.jpg',
    color: 'text-matrix',
  },
  {
    title: 'Local Linux Server Setup',
    subtitle: 'Debian Storage & Web Server',
    desc: 'Debian server setup for local web and storage services with Apache/Nginx and MySQL database support.',
    stack: ['Linux Server', 'Debian', 'Apache/Nginx', 'MySQL'],
    status: 'completed',
    icon: Server,
    badge: 'Debian Server',
    image: '/server.jpeg',
    color: 'text-terminal-cyan',
  },
  {
    title: 'CCTV Installation & Mapping',
    subtitle: 'Surveillance & DVR/NVR Integration',
    desc: 'Installation of IP & analog CCTV cameras, data wiring, power distribution, and integrating DVR/NVR recorders with main monitoring screens.',
    stack: ['CCTV', 'Security System', 'IP Camera', 'DVR/NVR'],
    status: 'completed',
    icon: Video,
    badge: '15+ Nodes',
    image: '/serverbanyak.jpeg',
    color: 'text-terminal-amber',
  },
  {
    title: 'Server Virtualization',
    subtitle: 'Proxmox Virtual Environment',
    desc: 'Multiple operating system instances using Proxmox, Debian, and Windows Server for infrastructure practice and service deployment.',
    stack: ['Proxmox', 'Debian', 'Windows Server', 'VMware'],
    status: 'completed',
    icon: Server,
    badge: 'Virtualization',
    image: null,
    color: 'text-terminal-green',
  },
  {
    title: 'Lab Infrastructure',
    subtitle: 'Cisco Network Design & Subnetting',
    desc: 'School lab network design and implementation using Cisco basics, LAN switching, IP addressing, and subnetting.',
    stack: ['Cisco', 'LAN', 'Subnetting', 'Switching'],
    status: 'completed',
    icon: Network,
    badge: 'Network Lab',
    image: null,
    color: 'text-matrix',
  },
  {
    title: 'IoT Smart Home',
    subtitle: 'Arduino Automation System',
    desc: 'Basic smart-home automation using Arduino, C++, sensors, and Blynk for remote monitoring and control.',
    stack: ['Arduino', 'C++', 'Sensors', 'Blynk'],
    status: 'completed',
    icon: Cpu,
    badge: 'IoT Project',
    image: null,
    color: 'text-terminal-cyan',
  }
]

export default function ProjectsGrid() {
  return (
    <div id="projects">
      {/* Section Header */}
      <div className="flex items-center gap-3 mb-6">
        <Server size={18} className="text-matrix" />
        <h2 className="text-lg text-matrix font-bold tracking-wider uppercase">
          Projects & Practical Field Experience
        </h2>
        <div className="flex-1 h-px bg-terminal-border"></div>
        <span className="text-xs text-slate-500">{projects.length} Field Records</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {projects.map((project, i) => {
          const IconComp = project.icon
          return (
            <div
              key={i}
              className="glass-terminal rounded-lg overflow-hidden hover:border-matrix/40 transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                {/* Container header bar */}
                <div className="flex items-center justify-between px-4 py-2.5 bg-terminal-surface/80 border-b border-terminal-border">
                  <div className="flex items-center gap-2">
                    <div className="flex gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-terminal-red"></div>
                      <div className="w-2.5 h-2.5 rounded-full bg-terminal-amber"></div>
                      <div className="w-2.5 h-2.5 rounded-full bg-terminal-green"></div>
                    </div>
                    <span className="text-[11px] text-slate-400 font-mono ml-1">task-0{i + 1}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-terminal-green"></span>
                    <span className="text-[10px] font-bold text-terminal-green uppercase tracking-wider">
                      {project.badge}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4">
                  <div className="flex items-start gap-3 mb-2.5">
                    <div className="w-8 h-8 rounded bg-terminal-bg/80 border border-terminal-border flex items-center justify-center flex-shrink-0 group-hover:border-matrix/40 transition-colors">
                      <IconComp size={16} className={project.color} />
                    </div>
                    <div>
                      <h3 className="text-sm text-slate-100 font-bold group-hover:text-matrix transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-[11px] text-terminal-amber font-mono">{project.subtitle}</p>
                    </div>
                  </div>

                  <p className="text-xs text-slate-400 mb-4 leading-relaxed line-clamp-3">
                    {project.desc}
                  </p>

                  {/* Stack tags */}
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="text-[10px] px-2 py-0.5 rounded bg-terminal-bg/70 text-slate-300 border border-terminal-border"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Status footer banner */}
              <div className="px-4 py-2 bg-terminal-surface/40 border-t border-terminal-border flex items-center justify-between text-[11px] text-slate-400 font-mono">
                <span>Status: <span className="text-terminal-green font-semibold">VERIFIED & DEPLOYED</span></span>
                <span className="text-slate-500">RASENNN16 / Field</span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
