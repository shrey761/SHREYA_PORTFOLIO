import React, { useState } from 'react';
import { Mail, Phone, MapPin, Linkedin, Github, Send, Copy, Check, Sparkles, MessageSquare, ArrowRight, ShieldCheck } from 'lucide-react';
import confetti from 'canvas-confetti';
import { personalInfo } from '../data/portfolioData';

export const ContactSection: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [subjectTemplate, setSubjectTemplate] = useState('Internship / SDE Opportunity for Shreya P');
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('Hi Shreya, I reviewed your telemetry and ML systems engineering work. We would like to discuss an engineering opportunity with you.');

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopiedEmail(true);
    confetti({ particleCount: 30, spread: 50, origin: { y: 0.8 } });
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(personalInfo.phone);
    setCopiedPhone(true);
    confetti({ particleCount: 30, spread: 50, origin: { y: 0.8 } });
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  const handleSendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoUrl = `mailto:${personalInfo.email}?subject=${encodeURIComponent(subjectTemplate)}&body=${encodeURIComponent(
      `From: ${senderName || 'Recruiter/Team'} (${senderEmail || 'N/A'})\n\n${message}`
    )}`;
    window.location.href = mailtoUrl;
    confetti({ particleCount: 45, spread: 60, origin: { y: 0.8 } });
  };

  const templates = [
    { label: '01. SDE / Intern Opportunity', val: 'Internship / SDE Opportunity for Shreya P' },
    { label: '02. Cloud & DevOps Role', val: 'Cloud & DevOps Engineer Role' },
    { label: '03. AI / ML Engineering', val: 'AI/ML Systems Engineering Opportunity' },
    { label: '04. Technical Collaboration', val: 'Technical Collaboration Inquiry' }
  ];

  return (
    <section id="contact" className="py-20 md:py-28 bg-[#050505] relative border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col mb-16">
          <div className="flex items-center gap-2 text-[#F27D26] text-xs font-mono font-bold uppercase tracking-[0.4em] mb-3">
            <span>07</span>
            <span className="text-white/30">//</span>
            <span>DIRECT INQUIRY</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black font-heading text-white uppercase tracking-tighter">
            INITIATE CONTACT & <br className="hidden sm:inline" />
            <span className="text-stroke-white hover:text-stroke-orange transition-all">COLLABORATION</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-white/60 max-w-3xl font-normal leading-relaxed">
            Actively open for Software Engineering, Cloud & DevOps Observability, and Machine Learning engineering roles. Connect directly below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Cards: Contact Info & Quick Direct Links (Col 1-5) */}
          <div className="lg:col-span-5 space-y-4">
            {/* Email Card */}
            <div className="p-6 bg-[#0a0a0a] border border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 bg-[#050505] border border-white/10 text-[#F27D26] flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] text-white/40 uppercase tracking-widest font-mono">Email Address</div>
                  <a href={`mailto:${personalInfo.email}`} className="text-sm font-bold text-white hover:text-[#F27D26] font-mono transition">
                    {personalInfo.email}
                  </a>
                </div>
              </div>

              <button
                id="copy-email-btn"
                onClick={handleCopyEmail}
                className="p-2.5 bg-[#050505] hover:bg-white/10 text-white/70 hover:text-white border border-white/15 transition"
                title="Copy Email"
              >
                {copiedEmail ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            {/* Phone Card */}
            <div className="p-6 bg-[#0a0a0a] border border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 bg-[#050505] border border-white/10 text-[#F27D26] flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] text-white/40 uppercase tracking-widest font-mono">Direct Phone</div>
                  <a href={`tel:${personalInfo.phone}`} className="text-sm font-bold text-white hover:text-[#F27D26] font-mono transition">
                    {personalInfo.phone}
                  </a>
                </div>
              </div>

              <button
                id="copy-phone-btn"
                onClick={handleCopyPhone}
                className="p-2.5 bg-[#050505] hover:bg-white/10 text-white/70 hover:text-white border border-white/15 transition"
                title="Copy Phone"
              >
                {copiedPhone ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            {/* Social Channels Box */}
            <div className="p-6 bg-[#0a0a0a] border border-white/10 space-y-4">
              <div className="text-[10px] font-bold uppercase tracking-widest text-white/40 font-mono">PROFESSIONAL NETWORKS</div>
              
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 bg-[#050505] hover:bg-white/10 border border-white/10 flex items-center gap-2 text-xs font-bold text-white hover:text-[#F27D26] font-mono transition uppercase"
                >
                  <Linkedin className="w-4 h-4 text-[#F27D26]" /> LINKEDIN
                </a>

                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 bg-[#050505] hover:bg-white/10 border border-white/10 flex items-center gap-2 text-xs font-bold text-white hover:text-[#F27D26] font-mono transition uppercase"
                >
                  <Github className="w-4 h-4 text-white" /> GITHUB
                </a>
              </div>

              <div className="p-3 bg-[#050505] border border-white/10 text-xs font-mono text-white/60 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#F27D26] flex-shrink-0" />
                <span>MANGALORE, KARNATAKA, INDIA</span>
              </div>
            </div>
          </div>

          {/* Right Form: Interactive Quick Mail Composer (Col 6-12) */}
          <div className="lg:col-span-7 p-6 sm:p-8 bg-[#0a0a0a] border border-white/10">
            <div className="flex items-center justify-between gap-2 mb-6 pb-4 border-b border-white/10">
              <h3 className="font-bold text-xs font-mono uppercase tracking-widest text-white flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-[#F27D26]" /> DISPATCH INQUIRY
              </h3>
              <span className="text-[10px] font-mono text-white/40">SMTP / CLIENT DISPATCH</span>
            </div>

            {/* Template Selector Chips */}
            <div className="mb-5">
              <label className="block text-[10px] font-bold text-white/40 uppercase tracking-widest mb-2 font-mono">QUICK SELECT TOPIC:</label>
              <div className="flex flex-wrap gap-2">
                {templates.map((tpl) => (
                  <button
                    key={tpl.val}
                    type="button"
                    onClick={() => setSubjectTemplate(tpl.val)}
                    className={`px-3 py-1 text-xs font-mono uppercase tracking-wider transition ${
                      subjectTemplate === tpl.val
                        ? 'bg-[#F27D26] text-black font-bold'
                        : 'bg-[#050505] hover:bg-white/10 text-white/60 border border-white/10'
                    }`}
                  >
                    {tpl.label}
                  </button>
                ))}
              </div>
            </div>

            <form onSubmit={handleSendEmail} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-widest text-white/40 mb-1.5">SENDER NAME</label>
                  <input
                    type="text"
                    placeholder="e.g. Engineering Lead / Recruiter"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    className="w-full bg-[#050505] border border-white/15 rounded-none px-3.5 py-2.5 text-xs font-mono text-white placeholder:text-white/30 focus:outline-none focus:border-[#F27D26] transition"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-widest text-white/40 mb-1.5">CORPORATE EMAIL</label>
                  <input
                    type="email"
                    placeholder="lead@company.com"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    className="w-full bg-[#050505] border border-white/15 rounded-none px-3.5 py-2.5 text-xs font-mono text-white placeholder:text-white/30 focus:outline-none focus:border-[#F27D26] transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase tracking-widest text-white/40 mb-1.5">SUBJECT LINE</label>
                <input
                  type="text"
                  value={subjectTemplate}
                  onChange={(e) => setSubjectTemplate(e.target.value)}
                  className="w-full bg-[#050505] border border-white/15 rounded-none px-3.5 py-2.5 text-xs font-mono text-white focus:outline-none focus:border-[#F27D26] transition"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase tracking-widest text-white/40 mb-1.5">MESSAGE PAYLOAD</label>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-[#050505] border border-white/15 rounded-none p-3 text-xs font-mono text-white focus:outline-none focus:border-[#F27D26] transition leading-relaxed"
                ></textarea>
              </div>

              <button
                id="send-message-btn"
                type="submit"
                className="w-full py-3.5 px-5 bg-[#F27D26] hover:bg-[#ff8f3d] text-black font-black uppercase tracking-wider text-xs sm:text-sm flex items-center justify-center gap-2 shadow-xl shadow-[#F27D26]/20 transition"
              >
                <Send className="w-4 h-4 fill-black" />
                <span>TRANSMIT DISPATCH VIA EMAIL</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
