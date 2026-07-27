import React from 'react';
import { X, ExternalLink, Github, Code, Layers, Sparkles, CheckCircle2 } from 'lucide-react';
import { Project } from '../types';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-3xl bg-[#0f172a] border border-slate-800 rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        
        {/* Header Bar */}
        <div className="flex items-center justify-between p-4 sm:p-5 border-b border-slate-800 bg-[#0b0f17]">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block"></span>
            <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block"></span>
            <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block"></span>
            <span className="ml-2 text-xs font-mono text-slate-400 truncate max-w-[200px] sm:max-w-none">
              {project.name} - Detalhes
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-xl bg-slate-900 border border-slate-800 hover:bg-slate-800 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[40px] min-w-[40px] flex items-center justify-center"
            aria-label="Fechar modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Content */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-6">
          
          {/* Project Image Banner */}
          <div className="relative h-48 sm:h-72 w-full rounded-xl overflow-hidden border border-slate-800 group bg-slate-900">
            <img
              src={project.image}
              alt={project.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-transparent to-transparent opacity-80" />
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-600/90 text-white backdrop-blur-md">
                {project.category.toUpperCase()}
              </span>
            </div>
          </div>

          {/* Project Info */}
          <div>
            <h3 className="text-2xl font-extrabold text-white mb-2">
              {project.name}
            </h3>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-4">
              {project.fullDescription || project.description}
            </p>

            {/* Technologies List */}
            <div className="mb-6">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 block mb-2.5">
                Tecnologias Utilizadas
              </span>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 text-xs font-medium bg-slate-900 text-blue-300 border border-slate-800 rounded-lg flex items-center gap-1.5"
                  >
                    <Code className="w-3.5 h-3.5 text-blue-400" />
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Highlights bullet list */}
            <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-xl space-y-2 mb-6 text-xs sm:text-sm text-slate-300">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Layout 100% Responsivo para Mobile & Desktop</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Código limpo, organizado e semântico</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Otimizado para rápida renderização</span>
              </div>
            </div>

          </div>

        </div>

        {/* Modal Footer Actions */}
        <div className="p-4 sm:p-5 border-t border-slate-800 bg-[#0b0f17] flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-3">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-slate-200 hover:text-white bg-slate-900 hover:bg-slate-800 border border-slate-700/80 rounded-xl transition-colors cursor-pointer min-h-[44px]"
            >
              <Github className="w-4 h-4" />
              <span>Ver no GitHub</span>
            </a>
          )}

          {project.demoUrl && (
            <a
              href={project.demoUrl !== '#' ? project.demoUrl : project.githubUrl}
              target={project.demoUrl !== '#' ? '_blank' : '_self'}
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-bold text-white bg-blue-600 hover:bg-blue-500 rounded-xl shadow-md shadow-blue-600/30 transition-colors cursor-pointer min-h-[44px]"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Acessar Projeto</span>
            </a>
          )}
        </div>

      </div>
    </div>
  );
};
