import React from 'react';
import { Award, Trophy, Users, Zap, CheckCircle2, Star, Sparkles } from 'lucide-react';
import { achievements } from '../data/portfolioData';

export const AchievementsSection: React.FC = () => {
  return (
    <section id="achievements" className="py-20 md:py-28 bg-[#050505] relative border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col mb-16">
          <div className="flex items-center gap-2 text-[#F27D26] text-xs font-mono font-bold uppercase tracking-[0.4em] mb-3">
            <span>04</span>
            <span className="text-white/30">//</span>
            <span>RECOGNITION & IMPACT</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black font-heading text-white uppercase tracking-tighter">
            HONORS, HACKATHONS & <br className="hidden sm:inline" />
            <span className="text-stroke-white hover:text-stroke-orange transition-all">LEADERSHIP COHORTS</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-white/60 max-w-3xl font-normal leading-relaxed">
            Demonstrated performance in high-pressure national hackathons, technical sprint presentations, and enterprise mentorship cohorts.
          </p>
        </div>

        {/* Timeline / Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {achievements.map((item, idx) => (
            <div
              key={item.id}
              className="p-6 sm:p-8 bg-[#0a0a0a] border border-white/10 hover:border-[#F27D26]/50 transition-all duration-300 flex flex-col justify-between group"
            >
              {/* Card Header */}
              <div>
                <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-white/10 font-mono text-xs">
                  <span className="px-2 py-0.5 bg-[#050505] text-[#F27D26] border border-[#F27D26]/40 text-[10px] font-bold uppercase tracking-wider">
                    {item.type}
                  </span>
                  {item.rankBadge && (
                    <span className="text-[11px] font-bold text-emerald-400 flex items-center gap-1 font-mono">
                      <Star className="w-3.5 h-3.5 fill-emerald-400" />
                      {item.rankBadge}
                    </span>
                  )}
                </div>

                <h3 className="font-black text-xl text-white font-heading uppercase tracking-tight group-hover:text-[#F27D26] transition">
                  {item.title}
                </h3>
                <div className="text-xs font-mono text-white/60 mt-1 uppercase">{item.organization}</div>

                <div className="my-4 p-3 bg-[#050505] border border-white/10 text-xs font-mono font-bold text-[#F27D26]">
                  {item.highlightText}
                </div>

                <p className="text-xs text-white/70 leading-relaxed font-normal">
                  {item.description}
                </p>
              </div>

              {/* Tags */}
              <div className="pt-4 border-t border-white/10 mt-6">
                <div className="flex flex-wrap gap-1.5">
                  {item.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="px-2 py-0.5 bg-[#050505] text-white/50 text-[10px] font-mono border border-white/10">
                      {tag}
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
