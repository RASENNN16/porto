import { useState, useRef, useEffect } from 'react'
import { Terminal as TerminalIcon } from 'lucide-react'

const COMMANDS = {
  help: () => [
    '┌──────────────────────────────────────────────────────────┐',
    '│  Available Commands:                                     │',
    '│                                                          │',
    '│  whoami    - Profile & technical background              │',
    '│  services  - 6 Core IT support & network services        │',
    '│  skills    - Technical hardware & networking skills      │',
    '│  projects  - Lab setups & field installation records     │',
    '│  cert      - Certifications & educational credentials    │',
    '│  ping      - Network latency check                       │',
    '│  neofetch  - RASENNN16 infrastructure workstation       │',
    '│  contact   - Contact details for collaboration/hiring    │',
    '│  clear     - Clear terminal buffer                       │',
    '└──────────────────────────────────────────────────────────┘',
  ],
  whoami: () => [
    '',
    '  ╔════════════════════════════════════════════════════════╗',
    '  ║  RASENNN16 — Junior Network Technician & IT Support     ║',
    '  ╠════════════════════════════════════════════════════════╣',
    '  ║                                                        ║',
    '  ║  Credential : BNSP Certified JNA (LSP TD)              ║',
    '  ║  Education  : TJKT Graduate 2026 • Undergraduate Sem 1 ║',
    '  ║  Focus      : MikroTik, LAN, Linux Server, CCTV,       ║',
    '  ║               Proxmox Virtualization & IT Support      ║',
    '  ║  Experience : ASLAB 1 year, Grade 11 (2024-2025) • IT Intern Jan-Mar 2026 ║',
    '  ║  Location   : Jakarta, Indonesia                       ║',
    '  ║  Status     : 🟢 Ready for IT Support / Network Tech   ║',
    '  ║                                                        ║',
    '  ║  "Dedicated to building dependable hardware setups,   ║',
    '  ║   crimping clean cables, and configuring solid networks"║',
    '  ╚════════════════════════════════════════════════════════╝',
    '',
  ],
  services: () => [
    '',
    '  [01] 🖥️ PC Assembly & Lab Setup',
    '       Physical assembly of PC units, cable management, OS installation',
    '       (Windows/Linux), and classroom lab deployment.',
    '',
    '  [02] 🌐 LAN Network Installation',
    '       UTP/STP cabling (RJ45 Straight/Cross crimping), switch configuration,',
    '       and basic MikroTik router setup (VLAN, DHCP, Routing).',
    '',
    '  [03] 🖧 Basic Server Operations',
    '       Debian/Ubuntu Server setup, local web server configuration',
    '       (XAMPP/LAMP), and basic database management (MySQL/MariaDB).',
    '',
    '  [04] 📹 CCTV & Security Installation',
    '       IP/Analog CCTV deployment, power & data wiring, and integrating',
    '       DVR/NVR recorders with local monitoring displays.',
    '',
    '  [05] 🔧 Hardware Maintenance & Support',
    '       Routine cleaning, thermal paste replacement, hardware diagnostic,',
    '       troubleshooting, and RAM/Storage upgrades.',
    '',
    '  [06] 💻 Web & Database Support',
    '       Basic website development using HTML, CSS, PHP, and database entries.',
    '',
  ],
  skills: () => [
    '',
    '  ┌── Hardware & Assembly ─────────────────────────────────┐',
    '  │ ● PC Assembly / Lab Workstations   │',
    '  │ ● Storage (SSD/HDD) & RAM Upgrades   │',
    '  │ ● Hardware Diagnostics & Maintenance   │',
    '  └────────────────────────────────────────────────────────┘',
    '',
    '  ┌── Networking & Cabling ────────────────────────────────┐',
    '  │ ● UTP RJ45 Crimping (Straight/Cross)   │',
    '  │ ● MikroTik RouterOS & Winbox Setup   │',
    '  │ ● Access Point & Wireless LAN Setup   │',
    '  │ ● VLAN, DHCP & Routing Configuration   │',
    '  └────────────────────────────────────────────────────────┘',
    '',
    '  ┌── Server & Operating Systems ──────────────────────────┐',
    '  │ ● Debian / Ubuntu Linux Server   │',
    '  │ ● Windows Client & Server Operations   │',
    '  │ ● MySQL Database / XAMPP Stack   │',
    '  │ ● CCTV IP Camera & DVR/NVR Setup   │',
    '  └────────────────────────────────────────────────────────┘',
    '',
  ],
  projects: () => [
    '',
    '  📂 Verified Field & Lab Projects:',
    '  ════════════════════════════════════════════════════════════',
    '',
    '  [1] 🖥️ Computer Lab Installation (30+ Workstations)',
    '      Scope: Cable management, assembly, OS deployment, network setup',
    '      Tools: UTP Cat6, RJ45, Windows Deployment, Switch 24-Port',
    '',
    '  [2] 🐧 Local Linux Server Setup (Debian Server)',
    '      Scope: Debian installation for local web server and data storage',
    '      Tools: Debian GNU/Linux, Apache/Nginx, MySQL, SSH',
    '',
    '  [3] 📹 CCTV Installation & Mapping',
    '      Scope: CCTV unit deployment and DVR/NVR recorder integration',
    '      Tools: Coaxial/UTP, IP Camera, DVR/NVR, Network Monitoring',
    '',
    '  [4] 🖥️ Server Virtualization',
    '      Scope: Multiple OS instances for infrastructure services',
    '      Tools: Proxmox, Debian, Windows Server, VMware',
    '',
    '  [5] 🌐 Lab Infrastructure',
    '      Scope: School lab network design and implementation',
    '      Tools: Cisco, LAN, Subnetting, Switching',
    '',
    '  [6] 🏠 IoT Smart Home',
    '      Scope: Basic home automation and remote monitoring',
    '      Tools: Arduino, C++, Sensors, Blynk',
    '',
  ],
  cert: () => [
    '',
    '  🏅 Credentials & Qualifications:',
    '  ----------------------------------------------------------',
    '  1. BNSP Certified Junior Network Administrator (JNA) — LSP TD',
    '  2. TJKT Graduate (2026)',
    '  3. Undergraduate Student, Semester 1 (currently enrolled)',
    '',
  ],
  contact: () => [
    '',
    '  ┌── Contact / Inquiries ─────────────────────────────────┐',
    '  │                                                        │',
    '  │  Role    : Junior Network Technician & IT Support      │',
    '  │  Status  : 🟢 Ready for employment / contracts         │',
    '  │  Field   : Network, PC Assembly, Server & Maintenance  │',
    '  │  GitHub  : github.com/RASENNN16                        │',
    '  │  IG      : instagram.com/rasennn16                     │',
    '  │                                                        │',
    '  └────────────────────────────────────────────────────────┘',
    '',
  ],
  ping: () => {
    const ms = () => (Math.random() * 8 + 2).toFixed(1)
    return [
      `PING 192.168.88.1 (gateway.mikrotik) 56(84) bytes of data.`,
      `64 bytes from 192.168.88.1: icmp_seq=1 ttl=64 time=${ms()} ms`,
      `64 bytes from 192.168.88.1: icmp_seq=2 ttl=64 time=${ms()} ms`,
      `64 bytes from 192.168.88.1: icmp_seq=3 ttl=64 time=${ms()} ms`,
      `64 bytes from 192.168.88.1: icmp_seq=4 ttl=64 time=${ms()} ms`,
      ``,
      `--- 192.168.88.1 ping statistics ---`,
      `4 packets transmitted, 4 received, 0% packet loss, time 3004ms`,
    ]
  },
  neofetch: () => [
    '',
    '         .---.        root@rasennn16',
    '        /     \\       ────────────────────',
    '       | () () |      OS: Debian GNU/Linux 12 (Bookworm)',
    '        \\  -  /       Host: Lab Workstation Rig (Custom PC)',
    '         /   \\        Kernel: 6.1.0-tkj-net',
    '        /|   |\\       Credential: BNSP Certified JNA',
    '       / |   | \\      Shell: /bin/bash (RouterOS & SSH ready)',
    '      (_/     \\_)     Terminal: xterm-256color',
    '                      CPU: Multi-Core Hardware Platform',
    '                      RAM: 16GB DDR4 High-Speed RAM',
    '                      Networking: MikroTik RouterOS + Gigabit LAN',
    '                      Specialty: MikroTik, Linux, CCTV, Proxmox',
    '',
  ],
}

export default function WebTerminal() {
  const [history, setHistory] = useState([
    {
      type: 'output',
      lines: [
        'RASENNN16 Infrastructure Terminal v2.4 (GNU/Linux)',
        'Type "help" to view technician credentials, skills, and lab projects.',
        '',
      ],
    },
  ])
  const [input, setInput] = useState('')
  const [cmdHistory, setCmdHistory] = useState([])
  const [historyIndex, setHistoryIndex] = useState(-1)
  const terminalRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight
    }
  }, [history])

  const handleCommand = (cmd) => {
    const trimmed = cmd.trim().toLowerCase()
    setCmdHistory(prev => [trimmed, ...prev])
    setHistoryIndex(-1)

    const newEntries = [{ type: 'input', text: cmd }]

    if (trimmed === 'clear') {
      setHistory([])
      return
    }

    if (trimmed === '') {
      setHistory(prev => [...prev, ...newEntries])
      return
    }

    const handler = COMMANDS[trimmed]
    if (handler) {
      newEntries.push({ type: 'output', lines: handler() })
    } else {
      newEntries.push({
        type: 'output',
        lines: [`bash: ${trimmed}: command not found. Type "help" for available commands.`],
      })
    }

    setHistory(prev => [...prev, ...newEntries])
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleCommand(input)
      setInput('')
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (historyIndex < cmdHistory.length - 1) {
        const newIndex = historyIndex + 1
        setHistoryIndex(newIndex)
        setInput(cmdHistory[newIndex])
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1
        setHistoryIndex(newIndex)
        setInput(cmdHistory[newIndex])
      } else {
        setHistoryIndex(-1)
        setInput('')
      }
    }
  }

  return (
    <div className="glass-terminal rounded-lg overflow-hidden animate-pulse-glow">
      {/* Title bar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-terminal-surface/80 border-b border-terminal-border">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-terminal-red"></div>
            <div className="w-3 h-3 rounded-full bg-terminal-amber"></div>
            <div className="w-3 h-3 rounded-full bg-terminal-green"></div>
          </div>
          <span className="text-xs text-slate-400 ml-2">bash — root@rasennn16: ~</span>
        </div>
        <div className="flex items-center gap-1.5 text-slate-500">
          <TerminalIcon size={12} />
          <span className="text-xs">cli-session</span>
        </div>
      </div>

      {/* Terminal body */}
      <div
        ref={terminalRef}
        className="p-4 h-80 md:h-96 overflow-y-auto font-mono text-xs md:text-sm cursor-text bg-terminal-bg/70"
        onClick={() => inputRef.current?.focus()}
      >
        {history.map((entry, i) => (
          <div key={i} className="mb-1">
            {entry.type === 'input' ? (
              <div className="flex gap-2">
                <span className="text-matrix">rasennn16@infra</span>
                <span className="text-slate-500">:</span>
                <span className="text-terminal-cyan">~</span>
                <span className="text-slate-500">$</span>
                <span className="text-slate-200 ml-1">{entry.text}</span>
              </div>
            ) : (
              entry.lines.map((line, j) => (
                <div key={j} className="text-slate-400 whitespace-pre leading-relaxed">
                  {line}
                </div>
              ))
            )}
          </div>
        ))}

        {/* Input line */}
        <div className="flex gap-2 items-center">
          <span className="text-matrix">rasennn16@infra</span>
          <span className="text-slate-500">:</span>
          <span className="text-terminal-cyan">~</span>
          <span className="text-slate-500">$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-transparent outline-none text-slate-100 ml-1 caret-matrix font-mono"
            spellCheck={false}
            autoFocus
          />
          <span className="w-2 h-4 bg-matrix animate-blink"></span>
        </div>
      </div>
    </div>
  )
}
