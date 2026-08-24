import React, { useState, useRef, useEffect } from 'react';
import { Terminal as TerminalIcon, X, Maximize2, Minimize2, CornerDownLeft, Sparkles, Send } from 'lucide-react';
import { personalInfo, projects, skillCategories, achievements, certifications, educationHistory } from '../data/portfolioData';

interface TerminalDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenProject?: (projectId: string) => void;
  onOpenResume?: () => void;
}

interface CommandLog {
  id: string;
  command: string;
  output: React.ReactNode;
}

export const TerminalDrawer: React.FC<TerminalDrawerProps> = ({ isOpen, onClose, onOpenProject, onOpenResume }) => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<CommandLog[]>([
    {
      id: 'welcome',
      command: 'shreya --version',
      output: (
        <div className="text-slate-300">
          <div className="text-emerald-400 font-bold">Shreya P [Portfolio Interactive CLI v2.6.0]</div>
          <div>Computer Science Engineer | Cloud, DevOps & AI/ML Specialist</div>
          <div className="text-slate-400 mt-1">Type <span className="text-yellow-400 font-mono font-bold">help</span> to see available commands or click shortcuts below.</div>
        </div>
      )
    }
  ]);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 150);
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [isOpen, history]);

  if (!isOpen) return null;

  const handleCommand = (cmdStr: string) => {
    const raw = cmdStr.trim();
    const cmd = raw.toLowerCase();
    let res: React.ReactNode = null;

    switch (cmd) {
      case 'help':
        res = (
          <div className="space-y-1 text-slate-300">
            <div className="text-indigo-300 font-semibold mb-1">Available Commands:</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 text-xs font-mono">
              <div><span className="text-yellow-400 font-bold">whoami / bio</span> - Short engineering overview</div>
              <div><span className="text-yellow-400 font-bold">skills</span> - List all tech competencies</div>
              <div><span className="text-yellow-400 font-bold">projects</span> - View all 5 engineering projects</div>
              <div><span className="text-yellow-400 font-bold">achievements</span> - Hackathons & cohorts</div>
              <div><span className="text-yellow-400 font-bold">education</span> - University & CGPA (8.7)</div>
              <div><span className="text-yellow-400 font-bold">certs</span> - AWS, AI & Salesforce badges</div>
              <div><span className="text-yellow-400 font-bold">contact</span> - Phone, email & socials</div>
              <div><span className="text-yellow-400 font-bold">resume</span> - Open full printable CV</div>
              <div><span className="text-yellow-400 font-bold">sudo hire</span> - Direct hiring pipeline</div>
              <div><span className="text-yellow-400 font-bold">clear</span> - Clear terminal buffer</div>
            </div>
          </div>
        );
        break;

      case 'whoami':
      case 'bio':
        res = (
          <div className="text-slate-300 space-y-1">
            <div className="font-semibold text-emerald-400">{personalInfo.name} — {personalInfo.title}</div>
            <p className="text-xs text-slate-300 leading-relaxed">{personalInfo.bio}</p>
            <div className="text-xs text-slate-400">📍 {personalInfo.location}</div>
          </div>
        );
        break;

      case 'skills':
        res = (
          <div className="space-y-2 text-xs">
            {skillCategories.map((cat, i) => (
              <div key={i} className="border-b border-slate-800 pb-1">
                <div className="text-indigo-400 font-bold">{cat.title}:</div>
                <div className="text-slate-300">{cat.skills.map(s => s.name).join(', ')}</div>
              </div>
            ))}
          </div>
        );
        break;

      case 'projects':
        res = (
          <div className="space-y-2 text-xs">
            <div className="text-emerald-400 font-bold">Featured Projects:</div>
            {projects.map((p, i) => (
              <div key={i} className="p-2 rounded bg-slate-900 border border-slate-800">
                <div className="font-semibold text-white flex items-center justify-between">
                  <span>{p.title} – {p.subtitle}</span>
                  <span className="text-[10px] text-indigo-400">{p.status || 'Active'}</span>
                </div>
                <div className="text-slate-400 mt-0.5">{p.tagline}</div>
                <div className="text-indigo-300 font-mono text-[11px] mt-1">Tags: {p.tags.join(', ')}</div>
              </div>
            ))}
          </div>
        );
        break;

      case 'achievements':
        res = (
          <div className="space-y-2 text-xs">
            {achievements.map((ach, i) => (
              <div key={i} className="p-2 rounded bg-slate-900 border border-slate-800">
                <div className="font-bold text-amber-300">{ach.title}</div>
                <div className="text-emerald-400 font-semibold text-[11px]">{ach.highlightText}</div>
                <p className="text-slate-300 text-[11px] mt-0.5">{ach.description}</p>
              </div>
            ))}
          </div>
        );
        break;

      case 'education':
        res = (
          <div className="space-y-2 text-xs">
            {educationHistory.map((edu, i) => (
              <div key={i} className="p-2 rounded bg-slate-900 border border-slate-800">
                <div className="font-bold text-white">{edu.institution}</div>
                <div className="text-slate-300">{edu.degree}</div>
                <div className="text-emerald-400 font-bold mt-0.5">{edu.grade} ({edu.gradeLabel}) • {edu.period}</div>
              </div>
            ))}
          </div>
        );
        break;

      case 'certs':
      case 'certifications':
        res = (
          <div className="space-y-2 text-xs">
            {certifications.map((c, i) => (
              <div key={i} className="p-2 rounded bg-slate-900 border border-slate-800">
                <div className="font-bold text-cyan-300">{c.name}</div>
                <div className="text-slate-400 text-[11px]">Issuer: {c.issuer}</div>
                <div className="text-slate-300 text-[11px] mt-0.5">{c.description}</div>
              </div>
            ))}
          </div>
        );
        break;

      case 'contact':
        res = (
          <div className="space-y-1 text-xs font-mono text-slate-300">
            <div>📞 Phone: <a href={`tel:${personalInfo.phone}`} className="text-indigo-400 hover:underline">{personalInfo.phone}</a></div>
            <div>✉️ Email: <a href={`mailto:${personalInfo.email}`} className="text-indigo-400 hover:underline">{personalInfo.email}</a></div>
            <div>💼 LinkedIn: <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="text-blue-400 hover:underline">{personalInfo.linkedin}</a></div>
            <div>🐙 GitHub: <a href={personalInfo.github} target="_blank" rel="noreferrer" className="text-emerald-400 hover:underline">{personalInfo.github}</a></div>
          </div>
        );
        break;

      case 'resume':
      case 'cv':
        onOpenResume?.();
        res = <div className="text-emerald-400 font-mono">Opening interactive CV modal...</div>;
        break;

      case 'sudo hire':
      case 'hire':
        res = (
          <div className="p-3 bg-emerald-950/40 border border-emerald-500/40 rounded-lg text-xs space-y-1 text-emerald-300">
            <div className="font-bold text-sm text-emerald-400">🚀 Candidate Status: Open for Software Engineering / Cloud / AI Roles!</div>
            <div>Shreya P is actively exploring Software Development, Cloud/DevOps, and Machine Learning internship and full-time opportunities.</div>
            <div className="mt-2 font-mono">
              Reach out directly: <a href={`mailto:${personalInfo.email}?subject=Opportunity%20for%20Shreya%20P`} className="underline font-bold text-white">Send Instant Offer / Interview Request</a>
            </div>
          </div>
        );
        break;

      case 'clear':
        setHistory([]);
        setInput('');
        return;

      default:
        res = (
          <div className="text-rose-400 text-xs font-mono">
            command not found: "{raw}". Type <span className="text-yellow-400 font-bold">help</span> to list commands.
          </div>
        );
    }

    setHistory(prev => [
      ...prev,
      {
        id: Math.random().toString(36).substring(7),
        command: raw,
        output: res
      }
    ]);
    setInput('');
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    handleCommand(input);
  };

  return (
    <div id="terminal-drawer-backdrop" className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-2 sm:p-4 bg-black/85 backdrop-blur-md">
      <div 
        id="terminal-window"
        className="w-full max-w-3xl h-[80vh] sm:h-[650px] bg-[#050505] border border-white/20 shadow-2xl flex flex-col font-mono text-xs overflow-hidden"
      >
        {/* Terminal Title Bar */}
        <div className="bg-[#0a0a0a] px-4 py-3 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <button onClick={onClose} className="w-3 h-3 bg-rose-500 hover:opacity-80 transition"></button>
              <div className="w-3 h-3 bg-[#F27D26]"></div>
              <div className="w-3 h-3 bg-emerald-500"></div>
            </div>
            <span className="text-white/60 text-xs ml-2 flex items-center gap-1.5 font-mono uppercase tracking-widest font-bold">
              <TerminalIcon className="w-3.5 h-3.5 text-[#F27D26]" />
              shreya@cloud-workstation: ~ (zsh)
            </span>
          </div>

          <button
            onClick={onClose}
            className="text-white/60 hover:text-white p-1.5 bg-[#050505] hover:bg-white/10 border border-white/10 transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Quick Command Chips */}
        <div className="bg-[#0a0a0a]/80 px-4 py-2.5 border-b border-white/10 flex items-center gap-2 overflow-x-auto text-[11px]">
          <span className="text-white/40 text-[10px] uppercase tracking-widest font-bold flex-shrink-0 font-mono">QUICK RUN:</span>
          {['help', 'whoami', 'skills', 'projects', 'achievements', 'certs', 'sudo hire'].map((cmd) => (
            <button
              key={cmd}
              onClick={() => handleCommand(cmd)}
              className="px-2.5 py-1 bg-[#050505] hover:bg-[#F27D26] hover:text-black text-white/80 border border-white/15 transition flex-shrink-0 font-mono uppercase text-[10px] font-bold"
            >
              {cmd}
            </button>
          ))}
        </div>

        {/* Terminal Body Output */}
        <div className="flex-1 p-5 overflow-y-auto space-y-4 bg-[#050505]">
          {history.map((item) => (
            <div key={item.id} className="space-y-2">
              <div className="flex items-center gap-2 text-[#F27D26]">
                <span className="text-[#F27D26] font-bold">shreya@cloud-instance:~$</span>
                <span className="text-white font-bold">{item.command}</span>
              </div>
              <div className="pl-4 text-white/80">{item.output}</div>
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        {/* Command Input Form */}
        <form onSubmit={onSubmit} className="p-3.5 bg-[#0a0a0a] border-t border-white/10 flex items-center gap-2">
          <span className="text-[#F27D26] font-bold">shreya@cloud-instance:~$</span>
          <input
            ref={inputRef}
            id="terminal-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type 'help' or any command..."
            className="flex-1 bg-transparent border-none outline-none text-white placeholder:text-white/30 font-mono text-xs"
            autoFocus
          />
          <button
            type="submit"
            className="p-2 bg-[#F27D26] hover:bg-[#ff8f3d] text-black font-bold transition"
          >
            <Send className="w-3.5 h-3.5 fill-black" />
          </button>
        </form>
      </div>
    </div>
  );
};
