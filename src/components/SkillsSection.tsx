import React, { useState } from 'react';
import { Code2, Cloud, Layers, Database, Cpu, BrainCircuit, Terminal, Sparkles, CheckCircle2, Wrench } from 'lucide-react';
import { skillCategories } from '../data/portfolioData';

export const SkillsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code2':
        return <Code2 className="w-4 h-4 text-[#F27D26]" />;
      case 'Cloud':
        return <Cloud className="w-4 h-4 text-[#F27D26]" />;
      case 'Layers':
        return <Layers className="w-4 h-4 text-[#F27D26]" />;
      case 'BrainCircuit':
        return <BrainCircuit className="w-4 h-4 text-[#F27D26]" />;
      case 'Database':
        return <Database className="w-4 h-4 text-[#F27D26]" />;
      case 'Cpu':
        return <Cpu className="w-4 h-4 text-[#F27D26]" />;
      default:
        return <Wrench className="w-4 h-4 text-[#F27D26]" />;
    }
  };

  const filteredCategories = skillCategories.filter(cat => {
    if (selectedCategory !== 'all' && cat.title !== selectedCategory) {
      return false;
    }
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      const hasSkill = cat.skills.some(s => s.name.toLowerCase().includes(q));
      const hasTitle = cat.title.toLowerCase().includes(q);
      return hasSkill || hasTitle;
    }
    return true;
  });

  return (
    <section id="skills" className="py-20 md:py-28 bg-[#050505] relative border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="flex flex-col mb-16">
          <div className="flex items-center gap-2 text-[#F27D26] text-xs font-mono font-bold uppercase tracking-[0.4em] mb-3">
            <span>02</span>
            <span className="text-white/30">//</span>
            <span>TECHNICAL ARSENAL</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black font-heading text-white uppercase tracking-tighter">
            CORE STACK & <br className="hidden sm:inline" />
            <span className="text-stroke-white hover:text-stroke-orange transition-all">SPECIALIZATIONS</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-white/60 max-w-3xl font-normal leading-relaxed">
            Hands-on expertise spanning containerized telemetry on AWS, predictive tree algorithms with SHAP explainability, asynchronous backend APIs, and hardware IoT streaming.
          </p>
        </div>

        {/* Filters and Search Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10 pb-6 border-b border-white/10">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-3.5 py-1.5 rounded-none text-xs font-mono uppercase tracking-wider transition ${
                selectedCategory === 'all'
                  ? 'bg-[#F27D26] text-black font-bold'
                  : 'bg-[#0a0a0a] text-white/60 hover:text-white border border-white/10'
              }`}
            >
              All (06)
            </button>
            {skillCategories.map((cat, i) => (
              <button
                key={cat.title}
                onClick={() => setSelectedCategory(cat.title)}
                className={`px-3.5 py-1.5 rounded-none text-xs font-mono uppercase tracking-wider transition ${
                  selectedCategory === cat.title
                    ? 'bg-[#F27D26] text-black font-bold'
                    : 'bg-[#0a0a0a] text-white/60 hover:text-white border border-white/10'
                }`}
              >
                0{i + 1}. {cat.title}
              </button>
            ))}
          </div>

          <div className="w-full sm:w-72">
            <input
              type="text"
              placeholder="SEARCH STACK (DOCKER, PYTHON)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#0a0a0a] border border-white/15 rounded-none px-3.5 py-2 text-xs font-mono uppercase text-white placeholder:text-white/30 focus:outline-none focus:border-[#F27D26] transition"
            />
          </div>
        </div>

        {/* Skill Category Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCategories.map((cat, idx) => (
            <div
              key={idx}
              className="p-6 bg-[#0a0a0a] border border-white/10 hover:border-[#F27D26]/50 transition-colors flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4 pb-3 border-b border-white/10">
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 bg-[#050505] border border-white/10 flex items-center justify-center">
                      {getCategoryIcon(cat.iconName)}
                    </div>
                    <h3 className="font-bold text-sm text-white uppercase tracking-wider font-mono">{cat.title}</h3>
                  </div>
                  <span className="text-[10px] font-mono text-white/30">0{idx + 1}</span>
                </div>

                <p className="text-xs text-white/50 mb-4 font-normal">{cat.description}</p>

                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill, sIdx) => (
                    <div
                      key={sIdx}
                      className={`px-2.5 py-1 rounded-none border text-xs font-mono flex items-center gap-1.5 transition ${
                        skill.highlight
                          ? 'bg-[#050505] text-white border-[#F27D26] font-bold'
                          : 'bg-[#050505] text-white/70 border-white/10 hover:border-white/30'
                      }`}
                    >
                      <span className={`w-1 h-1 ${skill.highlight ? 'bg-[#F27D26]' : 'bg-white/40'}`}></span>
                      <span>{skill.name}</span>
                      <span className="text-[9px] text-white/40">[{skill.level}]</span>
                    </div>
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
