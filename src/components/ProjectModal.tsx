import React from 'react';
import { Project } from '../types';
import { X, ExternalLink, Github, Layers, CheckCircle, Award, Terminal, Cpu } from 'lucide-react';
import { CloudPulseSimulator } from './simulators/CloudPulseSimulator';
import { RecoverAISimulator } from './simulators/RecoverAISimulator';
import { HealthBridgeSimulator } from './simulators/HealthBridgeSimulator';
import { VoltixSimulator } from './simulators/VoltixSimulator';
import { AncestorsSimulator } from './simulators/AncestorsSimulator';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  const renderSimulator = () => {
    switch (project.demoType) {
      case 'cloudpulse':
        return <CloudPulseSimulator />;
      case 'recoverai':
        return <RecoverAISimulator />;
      case 'healthbridge':
        return <HealthBridgeSimulator />;
      case 'voltix':
        return <VoltixSimulator />;
      case 'ancestors':
        return <AncestorsSimulator />;
      default:
        return null;
    }
  };

  return (
    <div id="project-modal-backdrop" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div 
        id="project-modal-content"
        className="relative w-full max-w-4xl max-h-[90vh] bg-[#0a0a0a] border border-white/15 overflow-y-auto my-8 p-6 md:p-8 text-[#F5F5F5]"
      >
        {/* Close Button */}
        <button
          id="close-modal-btn"
          onClick={onClose}
          className="absolute top-5 right-5 p-2.5 bg-[#050505] hover:bg-white/10 text-white/70 hover:text-white border border-white/15 transition"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Top Header */}
        <div className="pr-12">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="px-2.5 py-0.5 text-[10px] font-mono font-bold uppercase tracking-wider bg-[#050505] text-[#F27D26] border border-[#F27D26]/40">
              {project.category.toUpperCase()}
            </span>

            {project.status && (
              <span className="px-2.5 py-0.5 text-[10px] font-mono font-bold uppercase tracking-wider bg-[#050505] text-white/60 border border-white/15">
                {project.status}
              </span>
            )}
          </div>

          <h2 className="text-3xl md:text-4xl font-black font-heading text-white uppercase tracking-tighter">{project.title}</h2>
          <p className="text-[#F27D26] text-xs font-mono font-bold mt-1 uppercase tracking-wider">{project.subtitle}</p>
          <p className="text-white/70 text-sm mt-3 font-normal leading-relaxed">{project.tagline}</p>
        </div>

        {/* Key Metrics Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 my-6">
          {project.metrics.map((metric, i) => (
            <div key={i} className="p-4 bg-[#050505] border border-white/10">
              <div className="text-[10px] text-white/40 uppercase tracking-widest font-mono">{metric.label}</div>
              <div className="text-xl md:text-2xl font-black font-heading text-white mt-1">{metric.value}</div>
            </div>
          ))}
        </div>

        {/* Live Interactive Simulator Section */}
        <div className="my-6">
          <div className="flex items-center gap-2 mb-3">
            <Cpu className="w-4 h-4 text-[#F27D26]" />
            <h3 className="font-bold text-xs font-mono uppercase tracking-widest text-white">LIVE INTERACTIVE SYSTEM SANDBOX</h3>
            <span className="text-[10px] text-white/40 font-mono hidden sm:inline">// TEST PARAMETERS & EMULATE RUNTIME</span>
          </div>
          {renderSimulator()}
        </div>

        {/* Engineering Highlights & Bullet Points */}
        <div className="my-6">
          <h3 className="font-bold text-xs font-mono uppercase tracking-widest text-white mb-3 flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#F27D26]" /> KEY ENGINEERING ACCOMPLISHMENTS
          </h3>
          <ul className="space-y-2.5">
            {project.bulletPoints.map((pt, idx) => (
              <li key={idx} className="text-xs text-white/80 flex items-start gap-2.5 leading-relaxed bg-[#050505] p-3.5 border border-white/10 font-normal">
                <span className="text-[#F27D26] font-mono font-bold mt-0.5">•</span>
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Architecture Pipeline */}
        <div className="my-6 p-4 bg-[#050505] border border-white/10">
          <div className="text-[10px] font-bold uppercase tracking-widest text-white/40 font-mono mb-2 flex items-center gap-2">
            <Terminal className="w-4 h-4 text-[#F27D26]" /> SYSTEM ARCHITECTURE & DATA FLOW
          </div>
          <p className="text-xs font-mono text-white/80 leading-relaxed bg-[#0a0a0a] p-3 border border-white/10">
            {project.architectureOverview}
          </p>
        </div>

        {/* Tech Stack Tags */}
        <div className="my-6">
          <div className="text-[10px] font-bold uppercase tracking-widest text-white/40 font-mono mb-2">STACK DECLARATION</div>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag, idx) => (
              <span key={idx} className="px-2.5 py-1 bg-[#050505] text-white/60 text-xs font-mono border border-white/15">
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Action Footer */}
        <div className="pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
          {project.githubUrl && (
            <a
              id="modal-github-link"
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#050505] hover:bg-white/10 text-white text-xs font-mono font-bold uppercase border border-white/15 transition"
            >
              <Github className="w-4 h-4" /> GITHUB REPOSITORY
            </a>
          )}

          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-[#F27D26] hover:bg-[#ff8f3d] text-black text-xs font-black uppercase tracking-wider transition"
          >
            DISMISS MODAL
          </button>
        </div>
      </div>
    </div>
  );
};
