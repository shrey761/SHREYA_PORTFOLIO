import React from 'react';
import { ArrowUp, Github, Linkedin, Mail, Heart, Sparkles, Terminal } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

interface FooterProps {
  onOpenTerminal: () => void;
  onOpenResume: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenTerminal, onOpenResume }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#050505] border-t border-white/10 py-14 text-xs text-white/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left Info */}
        <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left">
          <div className="w-8 h-8 bg-[#F27D26] text-black font-black flex items-center justify-center text-sm font-heading">
            S
          </div>
          <div>
            <div className="font-black text-white text-sm uppercase tracking-wider font-heading">SHREYA P</div>
            <div className="text-white/40 font-mono text-[11px]">CS ENGINEER // MANGALORE, INDIA</div>
          </div>
        </div>

        {/* Center Quick Navigation */}
        <div className="flex flex-wrap justify-center items-center gap-5 text-xs font-mono uppercase tracking-wider">
          <a href="#about" className="hover:text-[#F27D26] transition">About</a>
          <a href="#skills" className="hover:text-[#F27D26] transition">Skills</a>
          <a href="#projects" className="hover:text-[#F27D26] transition">Projects</a>
          <a href="#achievements" className="hover:text-[#F27D26] transition">Recognition</a>
          <a href="#education" className="hover:text-[#F27D26] transition">Education</a>
          <button onClick={onOpenResume} className="hover:text-[#F27D26] transition">Resume</button>
          <button onClick={onOpenTerminal} className="hover:text-[#F27D26] transition text-[#F27D26] font-bold">$ CLI_MODE</button>
        </div>

        {/* Right Socials & Back to Top */}
        <div className="flex items-center gap-3">
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noreferrer"
            className="p-2.5 bg-[#0a0a0a] hover:bg-[#F27D26] text-white/70 hover:text-black border border-white/10 transition"
            title="LinkedIn"
          >
            <Linkedin className="w-4 h-4" />
          </a>

          <a
            href={personalInfo.github}
            target="_blank"
            rel="noreferrer"
            className="p-2.5 bg-[#0a0a0a] hover:bg-[#F27D26] text-white/70 hover:text-black border border-white/10 transition"
            title="GitHub"
          >
            <Github className="w-4 h-4" />
          </a>

          <a
            href={`mailto:${personalInfo.email}`}
            className="p-2.5 bg-[#0a0a0a] hover:bg-[#F27D26] text-white/70 hover:text-black border border-white/10 transition"
            title="Email"
          >
            <Mail className="w-4 h-4" />
          </a>

          <button
            onClick={scrollToTop}
            className="p-2.5 bg-[#0a0a0a] hover:bg-white/15 text-white/70 hover:text-white border border-white/10 transition ml-2"
            title="Scroll to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 pt-6 border-t border-white/10 text-center text-white/30 text-[10px] font-mono uppercase tracking-widest">
        ARCHITECTED & ENGINEERED FOR SHREYA P • CLOUD TELEMETRY & FULL-STACK SYSTEMS
      </div>
    </footer>
  );
};
