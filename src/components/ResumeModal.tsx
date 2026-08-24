import React, { useState } from 'react';
import { X, Download, Printer, Copy, Check, ExternalLink, Mail, Phone, MapPin, Award, GraduationCap, Code2, Briefcase, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { personalInfo, educationHistory, skillCategories, projects, achievements, certifications } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handlePrint = () => {
    confetti({ particleCount: 50, spread: 60, origin: { y: 0.8 } });
    window.print();
  };

  const handleCopyMarkdown = () => {
    const markdownResume = `# Shreya P
${personalInfo.phone} | ${personalInfo.email} | ${personalInfo.linkedin} | ${personalInfo.github}

## EDUCATION
**Canara Engineering College**, Mangalore, India
Bachelor of Engineering in Computer Science – CGPA: 8.7 (Sep. 2023 – Present)

**Canara Pre-University College**, Mangalore, Karnataka
Pre-University Course – PCMS – 94% (Jun. 2020 – May. 2022)

## TECHNICAL SKILLS
- Programming Languages: Java, Python, SQL
- Cloud & DevOps: AWS, Docker, Jenkins, CI/CD, Linux, Prometheus, Grafana
- Backend & Frameworks: FastAPI, React, Flutter, Streamlit
- Databases & Cloud Services: PostgreSQL, Firebase, Firestore, Cloud Storage
- Tools: Git, GitHub, VS Code

## PROJECTS
- **CloudPulse – Cloud Infrastructure Monitoring Dashboard** | AWS, Docker, Prometheus, Grafana, Node Exporter
  - Built a containerized infrastructure monitoring platform using Prometheus, Grafana, and Node Exporter to collect and visualize real-time CPU, memory, network, and system metrics.
  - Automated monitoring service deployment using Docker Compose and structured the platform for AWS-based deployment with centralized metrics collection and Git-based version control.

- **RecoverAI – AI-Powered Payment Recovery Platform** | Python, FastAPI, React, XGBoost, PostgreSQL, Docker
  - Developed an AI-powered payment recovery platform using XGBoost to predict recovery probability for failed payments and recommend suitable recovery actions.
  - Implemented policy-guarded recovery workflows with human-in-the-loop review, explainable AI decisions, audit logging, and Razorpay test/simulation integration.

- **HealthBridge – Sustainable Medical Resource Redistribution** | Flutter, Firebase
  - Developed a Flutter application for donating and requesting unused medicines and reusable medical equipment.
  - Implemented Firebase Authentication, Firestore, and Cloud Storage for user management, donation/request data, and real-time synchronization.

- **Voltix – IoT Energy Monitoring & Load Forecasting** | ESP32, PZEM-004T, Random Forest, Firebase (Ongoing)
  - Developing an IoT-based energy monitoring system using ESP32 and PZEM-004T sensors for real-time electricity measurement and cloud-based data collection.
  - Building a Random Forest model for time-based load forecasting to predict expected energy consumption and support energy optimization.

## ACHIEVEMENTS AND EXPERIENCE
- **Code for Innovex – National Level Hackathon**: Built Living Ancestors, a multimodal AI platform integrating chat, voice, vision, and image generation within 24 hours; secured Top 48 among 300+ teams.
- **Infosys Pragati – Path to Future**: Selected for the ongoing Infosys Pragati cohort, participating in structured learning and professional development in technology, communication, leadership, and career readiness.
- **Code4EdTech Hack-A-Thon’25 – Innomatics Research Labs**: Participated in a 24-hour hackathon focused on developing innovative technology solutions.

## COURSES AND CERTIFICATIONS
- AWS Academy Graduate – AWS Academy Cloud Foundations
- AI Engineer Bootcamp – Udemy
- Salesforce Trailhead – Agentblazer Champion 2026
`;
    navigator.clipboard.writeText(markdownResume);
    setCopied(true);
    confetti({ particleCount: 30, spread: 50, origin: { y: 0.8 } });
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div id="resume-modal-backdrop" className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md overflow-y-auto">
      <div 
        id="resume-modal-content"
        className="relative w-full max-w-4xl max-h-[92vh] bg-[#0a0a0a] border border-white/15 overflow-y-auto p-4 sm:p-8 text-[#F5F5F5] flex flex-col"
      >
        {/* Controls Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
          <div>
            <h2 className="text-xl font-black font-heading text-white uppercase tracking-tight flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-[#F27D26]" /> SHREYA P — VERIFIED CURRICULUM VITAE
            </h2>
            <p className="text-xs text-white/50 font-mono mt-0.5">ATS-Optimized and printable technical engineering résumé</p>
          </div>

          <div className="flex items-center gap-2">
            <button
              id="copy-resume-btn"
              onClick={handleCopyMarkdown}
              className="inline-flex items-center gap-1.5 px-3 py-2 bg-[#050505] hover:bg-white/10 text-white text-xs font-mono font-bold uppercase border border-white/15 transition"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-[#F27D26]" />}
              {copied ? 'Copied' : 'Copy Text'}
            </button>

            <button
              id="print-resume-btn"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#F27D26] hover:bg-[#ff8f3d] text-black text-xs font-black uppercase tracking-wider transition"
            >
              <Printer className="w-4 h-4" /> Print / Save PDF
            </button>

            <button
              id="close-resume-btn"
              onClick={onClose}
              className="p-2 bg-[#050505] hover:bg-white/10 text-white/70 hover:text-white border border-white/15 transition ml-1"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Paper Sheet Preview */}
        <div className="my-6 p-6 sm:p-10 bg-white text-slate-900 shadow-2xl font-serif max-w-3xl mx-auto w-full border border-slate-200 leading-normal">
          {/* Resume Header */}
          <div className="text-center pb-4 border-b border-slate-300">
            <h1 className="text-3xl font-bold tracking-tight font-heading text-slate-900">Shreya P</h1>
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-slate-700 font-sans mt-2">
              <span>{personalInfo.phone}</span>
              <span>•</span>
              <a href={`mailto:${personalInfo.email}`} className="text-blue-700 hover:underline">{personalInfo.email}</a>
              <span>•</span>
              <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="text-blue-700 hover:underline">linkedin.com/in/shreya-palan-47b2922a4</a>
              <span>•</span>
              <a href={personalInfo.github} target="_blank" rel="noreferrer" className="text-blue-700 hover:underline">github.com/shrey761</a>
            </div>
          </div>

          {/* Education */}
          <div className="mt-5">
            <h2 className="text-xs font-bold font-sans uppercase tracking-widest text-slate-900 border-b border-slate-900 pb-0.5 mb-2.5">
              Education
            </h2>
            <div className="space-y-3 font-sans text-xs text-slate-800">
              <div className="flex justify-between items-start">
                <div>
                  <div className="font-bold text-slate-900">Canara Engineering College</div>
                  <div className="italic text-slate-700">Bachelor of Engineering in Computer Science – <span className="font-semibold text-slate-900">CGPA: 8.7</span></div>
                </div>
                <div className="text-right text-slate-600">
                  <div>Mangalore, India</div>
                  <div>Sep. 2023 – Present</div>
                </div>
              </div>

              <div className="flex justify-between items-start">
                <div>
                  <div className="font-bold text-slate-900">Canara Pre-University College</div>
                  <div className="italic text-slate-700">Pre-University Course – PCMS – <span className="font-semibold text-slate-900">94%</span></div>
                </div>
                <div className="text-right text-slate-600">
                  <div>Mangalore, Karnataka</div>
                  <div>Jun. 2020 – May. 2022</div>
                </div>
              </div>
            </div>
          </div>

          {/* Technical Skills */}
          <div className="mt-5">
            <h2 className="text-xs font-bold font-sans uppercase tracking-widest text-slate-900 border-b border-slate-900 pb-0.5 mb-2.5">
              Technical Skills
            </h2>
            <div className="space-y-1 font-sans text-xs text-slate-800">
              <div><strong className="text-slate-900">Programming Languages:</strong> Java, Python, SQL</div>
              <div><strong className="text-slate-900">Cloud & DevOps:</strong> AWS, Docker, Jenkins, CI/CD, Linux, Prometheus, Grafana</div>
              <div><strong className="text-slate-900">Backend & Frameworks:</strong> FastAPI, React, Flutter, Streamlit</div>
              <div><strong className="text-slate-900">Databases & Cloud Services:</strong> PostgreSQL, Firebase, Firestore, Cloud Storage</div>
              <div><strong className="text-slate-900">Tools:</strong> Git, GitHub, VS Code</div>
            </div>
          </div>

          {/* Projects */}
          <div className="mt-5">
            <h2 className="text-xs font-bold font-sans uppercase tracking-widest text-slate-900 border-b border-slate-900 pb-0.5 mb-2.5">
              Projects
            </h2>
            <div className="space-y-4 font-sans text-xs text-slate-800">
              {/* CloudPulse */}
              <div>
                <div className="font-bold text-slate-900">
                  CloudPulse – Cloud Infrastructure Monitoring Dashboard <span className="font-normal italic text-slate-600">| AWS, Docker, Prometheus, Grafana, Node Exporter</span>
                </div>
                <ul className="list-disc list-outside pl-4 space-y-1 mt-1 text-slate-700 leading-relaxed">
                  <li>Built a containerized infrastructure monitoring platform using Prometheus, Grafana, and Node Exporter to collect and visualize real-time CPU, memory, network, and system metrics.</li>
                  <li>Automated monitoring service deployment using Docker Compose and structured the platform for AWS-based deployment with centralized metrics collection and Git-based version control.</li>
                </ul>
              </div>

              {/* RecoverAI */}
              <div>
                <div className="font-bold text-slate-900">
                  RecoverAI – AI-Powered Payment Recovery Platform <span className="font-normal italic text-slate-600">| Python, FastAPI, React, XGBoost, PostgreSQL, Docker</span>
                </div>
                <ul className="list-disc list-outside pl-4 space-y-1 mt-1 text-slate-700 leading-relaxed">
                  <li>Developed an AI-powered payment recovery platform using XGBoost to predict recovery probability for failed payments and recommend suitable recovery actions.</li>
                  <li>Implemented policy-guarded recovery workflows with human-in-the-loop review, explainable AI decisions, audit logging, and Razorpay test/simulation integration.</li>
                </ul>
              </div>

              {/* HealthBridge */}
              <div>
                <div className="font-bold text-slate-900">
                  HealthBridge – Sustainable Medical Resource Redistribution <span className="font-normal italic text-slate-600">| Flutter, Firebase</span>
                </div>
                <ul className="list-disc list-outside pl-4 space-y-1 mt-1 text-slate-700 leading-relaxed">
                  <li>Developed a Flutter application for donating and requesting unused medicines and reusable medical equipment.</li>
                  <li>Implemented Firebase Authentication, Firestore, and Cloud Storage for user management, donation/request data, and real-time synchronization.</li>
                </ul>
              </div>

              {/* Voltix */}
              <div>
                <div className="font-bold text-slate-900">
                  Voltix – IoT Energy Monitoring & Load Forecasting <span className="font-normal italic text-slate-600">| ESP32, PZEM-004T, Random Forest, Firebase (Ongoing)</span>
                </div>
                <ul className="list-disc list-outside pl-4 space-y-1 mt-1 text-slate-700 leading-relaxed">
                  <li>Developing an IoT-based energy monitoring system using ESP32 and PZEM-004T sensors for real-time electricity measurement and cloud-based data collection.</li>
                  <li>Building a Random Forest model for time-based load forecasting to predict expected energy consumption and support energy optimization.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Achievements and Experience */}
          <div className="mt-5">
            <h2 className="text-xs font-bold font-sans uppercase tracking-widest text-slate-900 border-b border-slate-900 pb-0.5 mb-2.5">
              Achievements and Experience
            </h2>
            <ul className="list-disc list-outside pl-4 space-y-2 font-sans text-xs text-slate-700 leading-relaxed">
              <li>
                <strong className="text-slate-900">Code for Innovex – National Level Hackathon:</strong> Built <em>Living Ancestors</em>, a multimodal AI platform integrating chat, voice, vision, and image generation within 24 hours; secured <strong className="text-slate-900">Top 48 among 300+ teams</strong>.
              </li>
              <li>
                <strong className="text-slate-900">Infosys Pragati – Path to Future:</strong> Selected for the ongoing Infosys Pragati cohort, participating in structured learning and professional development in technology, communication, leadership, and career readiness.
              </li>
              <li>
                <strong className="text-slate-900">Code4EdTech Hack-A-Thon’25 – Innomatics Research Labs:</strong> Participated in a 24-hour hackathon focused on developing innovative technology solutions.
              </li>
            </ul>
          </div>

          {/* Courses and Certifications */}
          <div className="mt-5">
            <h2 className="text-xs font-bold font-sans uppercase tracking-widest text-slate-900 border-b border-slate-900 pb-0.5 mb-2.5">
              Courses and Certifications
            </h2>
            <ul className="list-disc list-outside pl-4 space-y-1 font-sans text-xs text-slate-700 leading-relaxed">
              <li><strong className="text-slate-900">AWS Academy Graduate</strong> – AWS Academy Cloud Foundations</li>
              <li><strong className="text-slate-900">AI Engineer Bootcamp</strong> – Udemy</li>
              <li><strong className="text-slate-900">Salesforce Trailhead</strong> – Agentblazer Champion 2026</li>
            </ul>
          </div>
        </div>

        {/* Footer Note */}
        <div className="text-center text-xs text-slate-400 pt-2 font-mono">
          Last updated: 2026 • Verified Academic & Project Portfolio of Shreya P
        </div>
      </div>
    </div>
  );
};
