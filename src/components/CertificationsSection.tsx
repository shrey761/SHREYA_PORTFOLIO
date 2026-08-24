import React from 'react';
import { Award, ShieldCheck, CheckCircle2, Cloud, BrainCircuit, Sparkles, ExternalLink } from 'lucide-react';
import { certifications } from '../data/portfolioData';

export const CertificationsSection: React.FC = () => {
  const getBadgeIcon = (type: string) => {
    switch (type) {
      case 'aws':
        return <Cloud className="w-5 h-5 text-[#F27D26]" />;
      case 'ai':
        return <BrainCircuit className="w-5 h-5 text-[#F27D26]" />;
      case 'salesforce':
        return <Sparkles className="w-5 h-5 text-[#F27D26]" />;
      default:
        return <Award className="w-5 h-5 text-[#F27D26]" />;
    }
  };

  return (
    <section id="certifications" className="py-20 md:py-28 bg-[#050505] relative border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col mb-16">
          <div className="flex items-center gap-2 text-[#F27D26] text-xs font-mono font-bold uppercase tracking-[0.4em] mb-3">
            <span>05</span>
            <span className="text-white/30">//</span>
            <span>INDUSTRY CREDENTIALS</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black font-heading text-white uppercase tracking-tighter">
            COURSES, CREDENTIALS & <br className="hidden sm:inline" />
            <span className="text-stroke-white hover:text-stroke-orange transition-all">VERIFICATIONS</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-white/60 max-w-3xl font-normal leading-relaxed">
            Formal coursework and professional cloud, AI, and enterprise automation certifications verified through industry organizations.
          </p>
        </div>

        {/* Certifications Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {certifications.map((cert, idx) => (
            <div
              key={cert.id}
              className="p-6 sm:p-8 bg-[#0a0a0a] border border-white/10 hover:border-[#F27D26]/50 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-white/10">
                  <div className="w-8 h-8 bg-[#050505] border border-white/10 flex items-center justify-center">
                    {getBadgeIcon(cert.badgeType)}
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 bg-[#050505] text-white/60 border border-white/10">
                    {cert.year}
                  </span>
                </div>

                <h3 className="font-black text-lg text-white font-heading uppercase tracking-tight group-hover:text-[#F27D26] transition">
                  {cert.name}
                </h3>
                <div className="text-xs font-mono text-white/60 mt-1 uppercase">{cert.issuer}</div>

                <p className="text-xs text-white/70 leading-relaxed mt-4 font-normal">
                  {cert.description}
                </p>
              </div>

              {/* Skills Tag Strip */}
              <div className="pt-4 border-t border-white/10 mt-6">
                <div className="text-[10px] font-mono text-white/40 uppercase tracking-widest mb-2">FOCUS DOMAINS:</div>
                <div className="flex flex-wrap gap-1.5">
                  {cert.skillsLearned.map((s, sIdx) => (
                    <span key={sIdx} className="px-2 py-0.5 bg-[#050505] text-white/60 text-[10px] font-mono border border-white/10">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
