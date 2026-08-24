import React, { useState } from 'react';
import { ArrowRight, FileText, Github, Linkedin, Mail, Phone, Terminal, Award, CheckCircle2, Sparkles, Copy, Check, Cloud, Cpu, BrainCircuit } from 'lucide-react';
import confetti from 'canvas-confetti';
import { personalInfo, quickStats } from '../data/portfolioData';

interface HeroSectionProps {
  onOpenResume: () => void;
  onOpenTerminal: () => void;
  onOpenContact: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenResume, onOpenTerminal, onOpenContact }) => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopiedEmail(true);
    confetti({ particleCount: 30, spread: 50, origin: { y: 0.7 } });
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section id="hero" className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden border-b border-white/10">
      {/* Background Subtle Ambience */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-[#F27D26]/5 blur-[160px] rounded-full pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Micro-label Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-white/10 text-xs font-mono">
          <div className="flex items-center gap-2 text-white/50 uppercase tracking-[0.3em] text-[10px] sm:text-[11px]">
            <span className="w-2 h-2 bg-[#F27D26] inline-block"></span>
            <span>B.E. Computer Science // 2023–Present</span>
          </div>

          <div className="flex items-center gap-2 text-white/70 uppercase tracking-widest text-[10px]">
            <span className="text-[#F27D26] font-bold">STATUS:</span>
            <span>AVAILABLE FOR SDE / CLOUD / ML ROLES</span>
          </div>
        </div>

        {/* Main Bold Typography Display Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end pt-4 mb-16">
          {/* Main Giant Headline (Col 1-8) */}
          <div className="lg:col-span-8 space-y-6">
            <div className="relative">
              <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.45em] text-[#F27D26] font-black font-mono block mb-3">
                // SYSTEM ARCHITECT & ML ENGINEER
              </span>
              
              <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black leading-[0.84] tracking-tighter uppercase flex flex-col font-heading select-none">
                <span className="text-white">SHREYA</span>
                <span className="ml-4 sm:ml-12 md:ml-20 text-stroke-white hover:text-stroke-orange transition-all duration-300">PALAN</span>
                <span className="text-[#F27D26]">ENGINEER</span>
              </h1>
            </div>

            {/* Sub-headline & Abstract */}
            <div className="pt-2 max-w-2xl space-y-3">
              <p className="text-sm sm:text-base text-white/80 font-normal leading-relaxed">
                Specializing in containerized telemetry pipelines (<strong className="text-white font-bold">Prometheus & Grafana on AWS</strong>), high-accuracy predictive inference (<strong className="text-white font-bold">XGBoost & Random Forest</strong>), and full-stack event-driven backends (<strong className="text-white font-bold">FastAPI, React & Flutter</strong>).
              </p>
            </div>

            {/* Quick Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                id="hero-explore-projects-btn"
                href="#projects"
                className="px-6 py-3.5 bg-[#F27D26] hover:bg-[#ff8f3d] text-black font-black uppercase tracking-wider text-xs sm:text-sm flex items-center gap-2 transition duration-200 shadow-xl shadow-[#F27D26]/20 group"
              >
                <span>EXPLORE PROJECTS</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <button
                id="hero-resume-btn"
                onClick={onOpenResume}
                className="px-5 py-3.5 bg-transparent hover:bg-white/5 text-white border border-white/20 hover:border-[#F27D26] text-xs sm:text-sm font-bold uppercase tracking-wider font-mono flex items-center gap-2 transition"
              >
                <FileText className="w-4 h-4 text-[#F27D26]" />
                <span>VIEW CV / RESUME</span>
              </button>

              <button
                id="hero-terminal-btn"
                onClick={onOpenTerminal}
                className="px-4 py-3.5 bg-white/5 hover:bg-white/10 text-emerald-400 border border-white/10 text-xs sm:text-sm font-mono flex items-center gap-2 transition"
                title="Launch Developer Interactive CLI"
              >
                <Terminal className="w-4 h-4" />
                <span>$ cli</span>
              </button>
            </div>
          </div>

          {/* Right Stamp / Profile Metric Column (Col 9-12) */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            {/* Quick Overview Card */}
            <div className="p-6 bg-[#0a0a0a] border border-white/10 relative overflow-hidden space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <div className="text-[10px] font-mono text-white/40 uppercase tracking-widest">Academic Ranking</div>
                  <div className="text-3xl font-black text-white font-heading mt-0.5">8.7 CGPA</div>
                  <div className="text-xs text-white/60 font-mono">Canara Engineering College</div>
                </div>
                <div className="w-10 h-10 border border-white/20 flex items-center justify-center font-mono text-xs font-black text-[#F27D26]">
                  01
                </div>
              </div>

              <div className="h-[1px] w-full bg-white/10"></div>

              {/* Core Pillars List with Mono Numbers */}
              <div className="space-y-3 font-mono text-xs">
                <div className="flex items-center justify-between text-white/80 hover:text-white transition">
                  <span className="text-white/40">01 //</span>
                  <span className="font-bold">Cloud Observability (Prometheus/AWS)</span>
                </div>
                <div className="flex items-center justify-between text-white/80 hover:text-white transition">
                  <span className="text-white/40">02 //</span>
                  <span className="font-bold">Explainable ML (XGBoost/SHAP)</span>
                </div>
                <div className="flex items-center justify-between text-white/80 hover:text-white transition">
                  <span className="text-white/40">03 //</span>
                  <span className="font-bold">Full-Stack IoT (ESP32/FastAPI)</span>
                </div>
              </div>

              <div className="h-[1px] w-full bg-white/10"></div>

              {/* Hackathon Badge */}
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono text-emerald-400 font-bold flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5" /> TOP 48 / 300+
                </span>
                <span className="font-mono text-white/50 text-[11px]">
                  Innovex Hackathon
                </span>
              </div>
            </div>

            {/* Quick Metric Tiles */}
            <div className="grid grid-cols-2 gap-3">
              <div className="p-4 bg-[#0a0a0a] border border-white/10">
                <div className="text-[10px] font-mono text-white/40 uppercase tracking-widest">National Rank</div>
                <div className="text-2xl font-black text-white font-heading mt-1">Top 48</div>
                <div className="text-[10px] font-mono text-[#F27D26] mt-0.5">300+ Teams</div>
              </div>

              <div className="p-4 bg-[#0a0a0a] border border-white/10">
                <div className="text-[10px] font-mono text-white/40 uppercase tracking-widest">Leadership</div>
                <div className="text-2xl font-black text-white font-heading mt-1">Infosys</div>
                <div className="text-[10px] font-mono text-[#F27D26] mt-0.5">Pragati Cohort</div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Social Strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-white/10 text-xs font-mono text-white/60">
          <div className="flex items-center gap-6">
            <span className="text-white/30 uppercase tracking-widest text-[10px]">CONNECT DIRECTLY:</span>
            
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#F27D26] transition flex items-center gap-1.5"
            >
              <Linkedin className="w-3.5 h-3.5" /> LINKEDIN
            </a>

            <a
              href={personalInfo.github}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#F27D26] transition flex items-center gap-1.5"
            >
              <Github className="w-3.5 h-3.5" /> GITHUB
            </a>

            <button
              onClick={handleCopyEmail}
              className="hover:text-[#F27D26] transition flex items-center gap-1.5"
              title="Click to copy email"
            >
              {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Mail className="w-3.5 h-3.5" />}
              {copiedEmail ? 'COPIED!' : personalInfo.email}
            </button>
          </div>

          <div className="text-white/40 text-[11px]">
            LAT: MANGALORE, IN // SYSTEM: ONLINE
          </div>
        </div>
      </div>
    </section>
  );
};
