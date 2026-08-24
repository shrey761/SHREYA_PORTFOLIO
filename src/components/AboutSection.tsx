import React from 'react';
import { User, Code2, Server, Award, GraduationCap, MapPin, Compass, CheckCircle2, ShieldCheck, Cpu } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 md:py-28 bg-[#050505] relative border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col mb-16">
          <div className="flex items-center gap-2 text-[#F27D26] text-xs font-mono font-bold uppercase tracking-[0.4em] mb-3">
            <span>01</span>
            <span className="text-white/30">//</span>
            <span>PROFILE & ARCHITECTURE</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black font-heading text-white uppercase tracking-tighter">
            ENGINEERING SYSTEMS <br className="hidden sm:inline" />
            <span className="text-stroke-white hover:text-stroke-orange transition-all">BUILT FOR RELIABILITY</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-white/60 max-w-3xl font-normal leading-relaxed">
            Computer Science undergraduate at Canara Engineering College (8.7 CGPA). Bridging hardware instrumentation, containerized cloud infrastructure, and predictive machine learning models.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Bio Narrative (Col 1-7) */}
          <div className="lg:col-span-7 p-6 sm:p-8 bg-[#0a0a0a] border border-white/10 flex flex-col justify-between space-y-6">
            <div className="space-y-4 text-white/80 text-sm sm:text-base leading-relaxed font-normal">
              <p>
                I am a Computer Science Engineering student holding an <strong className="text-white font-bold font-mono">8.7 CGPA</strong>. My technical ethos is anchored in system design: crafting resilient observability pipelines, low-latency microservices, and explainable ML inference loops.
              </p>

              <p>
                In the cloud & DevOps realm, I construct <strong className="text-white font-bold">Prometheus & Grafana metric pipelines</strong> with custom Docker container telemetry on AWS. On the intelligence side, I train <strong className="text-white font-bold">XGBoost and Random Forest architectures</strong> that incorporate SHAP-based feature importance, automated recovery thresholds, and audit logging.
              </p>

              <p>
                Beyond academics, I placed in the <strong className="text-[#F27D26] font-bold font-mono">Top 48 of 300+ national teams</strong> in the Code for Innovex hackathon, and was chosen for the selective <strong className="text-white font-bold">Infosys Pragati</strong> leadership cohort.
              </p>
            </div>

            {/* Core Pillars 3-Column Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-6 border-t border-white/10 font-mono text-xs">
              <div className="p-4 bg-[#050505] border border-white/10 group hover:border-[#F27D26] transition-colors">
                <div className="text-[#F27D26] font-black text-sm mb-1">01. DEVOPS</div>
                <div className="font-bold text-white uppercase text-[11px]">Observability</div>
                <div className="text-white/40 text-[10px] mt-1 leading-snug">Prometheus scraping & Docker metrics</div>
              </div>

              <div className="p-4 bg-[#050505] border border-white/10 group hover:border-[#F27D26] transition-colors">
                <div className="text-[#F27D26] font-black text-sm mb-1">02. ML OPS</div>
                <div className="font-bold text-white uppercase text-[11px]">Explainability</div>
                <div className="text-white/40 text-[10px] mt-1 leading-snug">SHAP audit trails & policy guards</div>
              </div>

              <div className="p-4 bg-[#050505] border border-white/10 group hover:border-[#F27D26] transition-colors">
                <div className="text-[#F27D26] font-black text-sm mb-1">03. EMBEDDED</div>
                <div className="font-bold text-white uppercase text-[11px]">IoT Streaming</div>
                <div className="text-white/40 text-[10px] mt-1 leading-snug">ESP32 telemetry & real-time sync</div>
              </div>
            </div>
          </div>

          {/* Quick Snapshot Profile Sidebar (Col 8-12) */}
          <div className="lg:col-span-5 space-y-4 flex flex-col justify-between">
            {/* Quick Bio Info Card */}
            <div className="p-6 sm:p-8 bg-[#0a0a0a] border border-white/10 space-y-4">
              <div className="flex justify-between items-center pb-3 border-b border-white/10">
                <h3 className="text-xs font-bold font-mono uppercase tracking-[0.3em] text-white flex items-center gap-2">
                  <Compass className="w-3.5 h-3.5 text-[#F27D26]" /> SYSTEM ATTRIBUTES
                </h3>
                <span className="text-[10px] font-mono text-emerald-400 font-bold">STATUS: READY</span>
              </div>

              <div className="space-y-3 font-mono text-xs">
                <div className="flex justify-between items-center py-1.5 border-b border-white/5">
                  <span className="text-white/40">DEGREE:</span>
                  <span className="text-white font-bold">B.E. COMPUTER SCIENCE</span>
                </div>

                <div className="flex justify-between items-center py-1.5 border-b border-white/5">
                  <span className="text-white/40">COLLEGE:</span>
                  <span className="text-white">Canara Engineering College</span>
                </div>

                <div className="flex justify-between items-center py-1.5 border-b border-white/5">
                  <span className="text-white/40">ACADEMIC CGPA:</span>
                  <span className="font-bold text-[#F27D26]">8.7 / 10.0 (PCMS 94%)</span>
                </div>

                <div className="flex justify-between items-center py-1.5 border-b border-white/5">
                  <span className="text-white/40">LOCATION:</span>
                  <span className="text-white">Mangalore, Karnataka, India</span>
                </div>

                <div className="flex justify-between items-center py-1.5">
                  <span className="text-white/40">CORE STACK:</span>
                  <span className="text-white font-bold">Java • Python • SQL • Docker</span>
                </div>
              </div>
            </div>

            {/* Certifications Badge Snapshot */}
            <div className="p-6 bg-[#0a0a0a] border border-white/10 space-y-3 font-mono text-xs">
              <div className="flex items-center justify-between text-white/40 uppercase tracking-widest text-[10px]">
                <span>CREDENTIALS SNAPSHOT</span>
                <span className="text-[#F27D26]">03 ACTIVE</span>
              </div>

              <div className="space-y-2">
                <div className="p-2.5 bg-[#050505] border border-white/10 flex items-center justify-between text-xs">
                  <span className="text-white font-bold">AWS Academy Cloud Foundations</span>
                  <span className="text-[10px] text-white/40">2024</span>
                </div>
                <div className="p-2.5 bg-[#050505] border border-white/10 flex items-center justify-between text-xs">
                  <span className="text-white font-bold">AI Engineer Bootcamp</span>
                  <span className="text-[10px] text-white/40">2024</span>
                </div>
                <div className="p-2.5 bg-[#050505] border border-white/10 flex items-center justify-between text-xs">
                  <span className="text-white font-bold">Salesforce Agentblazer Champion</span>
                  <span className="text-[10px] text-[#F27D26]">2026</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
