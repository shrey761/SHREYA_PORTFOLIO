import React from 'react';
import { GraduationCap, MapPin, Calendar, CheckCircle2, Award, BookOpen } from 'lucide-react';
import { educationHistory } from '../data/portfolioData';

export const EducationSection: React.FC = () => {
  return (
    <section id="education" className="py-20 md:py-28 bg-[#050505] relative border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col mb-16">
          <div className="flex items-center gap-2 text-[#F27D26] text-xs font-mono font-bold uppercase tracking-[0.4em] mb-3">
            <span>06</span>
            <span className="text-white/30">//</span>
            <span>ACADEMIC FOUNDATION</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black font-heading text-white uppercase tracking-tighter">
            ACADEMIC DEGREES & <br className="hidden sm:inline" />
            <span className="text-stroke-white hover:text-stroke-orange transition-all">HONOR DISTINCTIONS</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-white/60 max-w-3xl font-normal leading-relaxed">
            Rigorous foundations in theoretical computer science, distributed architectures, mathematical modeling, and physics.
          </p>
        </div>

        {/* Education Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {educationHistory.map((edu, idx) => (
            <div
              key={edu.id}
              className="p-6 sm:p-8 bg-[#0a0a0a] border border-white/10 hover:border-[#F27D26]/50 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-4 pb-3 border-b border-white/10 font-mono text-xs">
                  <div>
                    <h3 className="font-black text-2xl text-white font-heading uppercase tracking-tight group-hover:text-[#F27D26] transition">
                      {edu.institution}
                    </h3>
                    <p className="text-xs text-white/50 flex items-center gap-1.5 mt-1 font-mono uppercase">
                      <MapPin className="w-3.5 h-3.5 text-[#F27D26]" /> {edu.location}
                    </p>
                  </div>

                  <span className="px-3 py-1 bg-[#050505] text-[#F27D26] border border-[#F27D26]/40 text-xs font-bold font-mono">
                    {edu.grade}
                  </span>
                </div>

                <div className="my-4 p-3.5 bg-[#050505] border border-white/10 font-mono">
                  <div className="font-bold text-sm text-white uppercase">{edu.degree}</div>
                  <div className="text-xs text-white/50 mt-1 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#F27D26]" /> {edu.period} // {edu.gradeLabel}
                  </div>
                </div>

                <div className="space-y-2 mt-4">
                  <div className="text-[10px] font-bold text-white/40 uppercase tracking-widest font-mono flex items-center gap-1.5">
                    HIGHLIGHTS & COURSEWORK
                  </div>
                  <ul className="space-y-2 text-xs text-white/70 leading-relaxed font-normal">
                    {edu.highlights.map((item, hIdx) => (
                      <li key={hIdx} className="flex items-start gap-2">
                        <span className="text-[#F27D26] font-mono font-bold mt-0.5">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
