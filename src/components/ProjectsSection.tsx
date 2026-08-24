import React, { useState } from 'react';
import { Project } from '../types';
import { projects } from '../data/portfolioData';
import { FolderGit2, ExternalLink, Github, Cpu, ArrowUpRight, CheckCircle2, Terminal, Play, Sparkles, Layers } from 'lucide-react';

interface ProjectsSectionProps {
  onSelectProject: (project: Project) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onSelectProject }) => {
  const [filter, setFilter] = useState<'all' | 'cloud' | 'ai' | 'fullstack' | 'iot'>('all');

  const filteredProjects = projects.filter((p) => {
    if (filter === 'all') return true;
    return p.category === filter;
  });

  return (
    <section id="projects" className="py-20 md:py-28 bg-[#050505] relative border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="flex flex-col mb-16">
          <div className="flex items-center gap-2 text-[#F27D26] text-xs font-mono font-bold uppercase tracking-[0.4em] mb-3">
            <span>03</span>
            <span className="text-white/30">//</span>
            <span>SYSTEM REPOSITORY</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black font-heading text-white uppercase tracking-tighter">
            FEATURED SYSTEMS & <br className="hidden sm:inline" />
            <span className="text-stroke-white hover:text-stroke-orange transition-all">DEPLOYMENTS</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-white/60 max-w-3xl font-normal leading-relaxed">
            Click any project to trigger its <strong className="text-white font-bold font-mono">Live Interactive Sandbox Simulator</strong> to inspect metric scraping flows, ML feature importance plots, or IoT packet telemetry.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-10 pb-6 border-b border-white/10">
          <div className="flex flex-wrap gap-2">
            {[
              { label: 'All Projects (04)', value: 'all' },
              { label: 'Cloud & DevOps', value: 'cloud' },
              { label: 'AI & ML Systems', value: 'ai' },
              { label: 'Full-Stack & Mobile', value: 'fullstack' },
              { label: 'IoT & Hardware', value: 'iot' }
            ].map((tab, idx) => (
              <button
                key={tab.value}
                onClick={() => setFilter(tab.value as any)}
                className={`px-3.5 py-1.5 rounded-none text-xs font-mono uppercase tracking-wider transition ${
                  filter === tab.value
                    ? 'bg-[#F27D26] text-black font-bold'
                    : 'bg-[#0a0a0a] text-white/60 hover:text-white border border-white/10'
                }`}
              >
                0{idx + 1}. {tab.label}
              </button>
            ))}
          </div>

          <div className="text-xs font-mono text-white/40 uppercase">
            ACTIVE VIEW: <span className="text-[#F27D26]">{filter.toUpperCase()}</span>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredProjects.map((project, pIdx) => (
            <div
              key={project.id}
              className="group p-6 sm:p-8 bg-[#0a0a0a] border border-white/10 hover:border-[#F27D26]/50 transition-all duration-300 flex flex-col justify-between relative overflow-hidden"
            >
              {/* Top Meta Line */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-3 border-b border-white/10 font-mono text-xs">
                  <div className="flex items-center gap-2">
                    <span className="text-white/40">0{pIdx + 1} //</span>
                    <span className="px-2 py-0.5 bg-[#050505] text-[#F27D26] border border-[#F27D26]/40 text-[10px] font-bold uppercase tracking-wider">
                      {project.category}
                    </span>

                    {project.status && (
                      <span className="px-2 py-0.5 bg-[#050505] text-white/70 border border-white/10 text-[10px]">
                        {project.status}
                      </span>
                    )}
                  </div>

                  <button
                    onClick={() => onSelectProject(project)}
                    className="text-xs text-white/70 hover:text-[#F27D26] font-mono uppercase tracking-wider inline-flex items-center gap-1 transition"
                  >
                    <span>SANDBOX</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <h3 className="text-2xl sm:text-3xl font-black font-heading text-white uppercase tracking-tight group-hover:text-[#F27D26] transition">
                  {project.title}
                </h3>
                <p className="text-xs sm:text-sm font-mono text-white/60 mt-1 uppercase tracking-tight">{project.subtitle}</p>

                {/* Tagline */}
                <p className="text-xs text-white/80 mt-4 border-l-2 border-[#F27D26] pl-3 italic font-normal">
                  "{project.tagline}"
                </p>

                {/* Bullet Points */}
                <ul className="space-y-2 mt-4 text-xs text-white/70 leading-relaxed">
                  {project.bulletPoints.map((pt, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-[#F27D26] font-mono font-bold mt-0.5">•</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                {/* Key Metrics Quick Bar */}
                <div className="grid grid-cols-3 gap-2 my-5 pt-4 border-t border-white/10 text-xs font-mono">
                  {project.metrics.map((m, mIdx) => (
                    <div key={mIdx} className="p-2.5 bg-[#050505] border border-white/10">
                      <div className="text-white/40 text-[10px] uppercase">{m.label}</div>
                      <div className="font-bold text-white mt-0.5 truncate">{m.value}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Actions & Tech Tags */}
              <div className="pt-4 border-t border-white/10 mt-4 space-y-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="px-2 py-0.5 bg-[#050505] text-white/60 text-[10px] font-mono border border-white/10">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between gap-3 pt-1">
                  <button
                    id={`open-project-btn-${project.id}`}
                    onClick={() => onSelectProject(project)}
                    className="px-5 py-2.5 bg-[#F27D26] hover:bg-[#ff8f3d] text-black font-black uppercase tracking-wider text-xs flex items-center gap-1.5 shadow-lg shadow-[#F27D26]/20 transition"
                  >
                    <Play className="w-3.5 h-3.5 fill-black" />
                    <span>LAUNCH SIMULATOR</span>
                  </button>

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2.5 bg-[#050505] hover:bg-white/10 text-white/70 hover:text-white border border-white/15 transition"
                      title="View GitHub Repository"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
