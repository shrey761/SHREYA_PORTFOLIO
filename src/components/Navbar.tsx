import React, { useState, useEffect } from 'react';
import { Terminal as TerminalIcon, FileText, Send, Menu, X, Github, Linkedin, Mail, Sparkles } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

interface NavbarProps {
  onOpenResume: () => void;
  onOpenTerminal: () => void;
  onOpenContact: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume, onOpenTerminal, onOpenContact }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = ['hero', 'about', 'skills', 'projects', 'achievements', 'certifications', 'education', 'contact'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 150) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about', index: '01' },
    { name: 'Skills', href: '#skills', index: '02' },
    { name: 'Projects', href: '#projects', index: '03' },
    { name: 'Achievements', href: '#achievements', index: '04' },
    { name: 'Certifications', href: '#certifications', index: '05' },
    { name: 'Education', href: '#education', index: '06' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
      scrolled 
        ? 'bg-[#050505]/90 backdrop-blur-md border-b border-white/10 shadow-2xl py-3.5' 
        : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand / Logo */}
        <a href="#hero" className="flex flex-col group">
          <span className="text-[9px] uppercase tracking-[0.4em] text-white/40 font-mono">Computer Science Engineer</span>
          <div className="text-xl sm:text-2xl font-black tracking-tighter text-white uppercase group-hover:text-[#F27D26] transition-colors flex items-center gap-1.5">
            SHREYA_PALAN
            <span className="w-1.5 h-1.5 bg-[#F27D26] rounded-none inline-block"></span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6 text-xs font-medium">
          {navLinks.map((link, idx) => {
            const sectionId = link.href.substring(1);
            const isActive = activeSection === sectionId;
            return (
              <React.Fragment key={link.name}>
                <a
                  href={link.href}
                  className={`group flex items-center gap-1.5 uppercase tracking-wider text-[11px] font-mono transition-colors ${
                    isActive
                      ? 'text-[#F27D26] font-bold'
                      : 'text-white/60 hover:text-[#F27D26]'
                  }`}
                >
                  <span className="text-[10px] text-white/30 group-hover:text-[#F27D26]">{link.index}</span>
                  <span>{link.name}</span>
                </a>
                {idx < navLinks.length - 1 && (
                  <span className="text-white/15 text-[11px]">/</span>
                )}
              </React.Fragment>
            );
          })}
        </nav>

        {/* Right CTA Actions */}
        <div className="hidden sm:flex items-center gap-2.5">
          {/* CLI Terminal Trigger */}
          <button
            id="nav-terminal-btn"
            onClick={onOpenTerminal}
            className="px-3 py-1.5 rounded-none bg-white/5 hover:bg-white/10 text-white/80 hover:text-emerald-400 border border-white/10 transition flex items-center gap-1.5 text-xs font-mono"
            title="Open Developer Terminal"
          >
            <TerminalIcon className="w-3.5 h-3.5 text-emerald-400" />
            <span className="hidden xl:inline text-[11px]">$ cli</span>
          </button>

          {/* Resume View Button */}
          <button
            id="nav-resume-btn"
            onClick={onOpenResume}
            className="px-3.5 py-1.5 rounded-none bg-transparent hover:bg-white/5 text-white/80 hover:text-white border border-white/20 hover:border-[#F27D26] transition flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider font-mono"
          >
            <FileText className="w-3.5 h-3.5 text-[#F27D26]" />
            Resume
          </button>

          {/* Contact Trigger */}
          <a
            id="nav-contact-btn"
            href="#contact"
            className="px-4 py-1.5 rounded-none bg-[#F27D26] hover:bg-[#ff8f3d] text-black font-black uppercase tracking-wider text-xs transition flex items-center gap-1.5 shadow-lg shadow-[#F27D26]/20"
          >
            <Send className="w-3 h-3" />
            Connect
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            onClick={onOpenTerminal}
            className="p-2 rounded-none bg-white/5 text-emerald-400 border border-white/10"
            aria-label="Open CLI"
          >
            <TerminalIcon className="w-4 h-4" />
          </button>

          <button
            id="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-none bg-white/5 border border-white/10 text-white"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0a0a0a] border-b border-white/10 px-4 py-6 space-y-4">
          <div className="grid grid-cols-2 gap-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-none border border-white/5 text-xs font-mono uppercase tracking-wider text-white/70 hover:text-white hover:border-[#F27D26] flex items-center justify-between"
              >
                <span>{link.name}</span>
                <span className="text-[10px] text-white/30">{link.index}</span>
              </a>
            ))}
          </div>

          <div className="pt-4 border-t border-white/10 flex flex-col gap-2">
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenResume(); }}
              className="w-full py-2.5 px-3 rounded-none border border-white/20 text-white text-xs font-mono font-bold uppercase tracking-wider flex items-center justify-center gap-2"
            >
              <FileText className="w-4 h-4 text-[#F27D26]" />
              View Printable Resume
            </button>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-2.5 px-3 rounded-none bg-[#F27D26] text-black text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              Contact Shreya
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
