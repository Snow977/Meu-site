import React, { useState } from 'react';
import {
  Code,
  Palette,
  FileCode,
  Atom,
  GitBranch,
  Github,
  Sparkles,
  Layers,
  CheckCircle,
  Clock
} from 'lucide-react';
import { technologiesData } from '../data/portfolioData';
import { Technology } from '../types';

export const Technologies: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code':
        return <Code className="w-6 h-6" />;
      case 'Palette':
        return <Palette className="w-6 h-6" />;
      case 'FileCode':
        return <FileCode className="w-6 h-6" />;
      case 'Atom':
        return <Atom className="w-6 h-6 animate-spin-slow" />;
      case 'GitBranch':
        return <GitBranch className="w-6 h-6" />;
      case 'Github':
        return <Github className="w-6 h-6" />;
      case 'Sparkles':
        return <Sparkles className="w-6 h-6" />;
      default:
        return <Code className="w-6 h-6" />;
    }
  };

  const categories = [
    { id: 'all', label: 'Todas as Techs' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'tools', label: 'Ferramentas' },
    { id: 'ai', label: 'Inteligência Artificial' },
  ];

  const filteredTechs = selectedCategory === 'all'
    ? technologiesData
    : technologiesData.filter(t => t.category === selectedCategory);

  return (
    <section id="tecnologias" className="py-20 bg-[#0b0f17] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/60 border border-blue-800/50 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <Layers className="w-3.5 h-3.5" />
            <span>Stack de Tecnologias</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Tecnologias & <span className="text-blue-500">Ferramentas</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl mt-3">
            Ferramentas e linguagens que domino e utilizo diariamente na criação de soluções web.
          </p>

          {/* Filter Pills */}
          <div className="flex flex-wrap justify-center gap-2 mt-8">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-all cursor-pointer min-h-[40px] ${
                  selectedCategory === cat.id
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                    : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-white hover:bg-slate-800'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tech Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredTechs.map((tech) => (
            <div
              key={tech.id}
              className="group relative bg-[#0f172a]/90 hover:bg-[#131d35] border border-slate-800 hover:border-blue-500/50 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 shadow-lg hover:shadow-blue-500/10 flex flex-col justify-between"
            >
              <div>
                {/* Top Icon & Level Badge */}
                <div className="flex items-center justify-between mb-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center border transition-transform group-hover:scale-110"
                    style={{
                      backgroundColor: `${tech.color}15`,
                      borderColor: `${tech.color}40`,
                      color: tech.color === '#FFFFFF' ? '#e2e8f0' : tech.color,
                    }}
                  >
                    {getIcon(tech.iconName)}
                  </div>

                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold ${
                      tech.level === 'Avançado'
                        ? 'bg-emerald-950/80 text-emerald-300 border border-emerald-800/60'
                        : tech.level === 'Intermediário'
                        ? 'bg-blue-950/80 text-blue-300 border border-blue-800/60'
                        : 'bg-amber-950/80 text-amber-300 border border-amber-800/60'
                    }`}
                  >
                    {tech.level === 'Avançado' || tech.level === 'Intermediário' ? (
                      <CheckCircle className="w-3 h-3" />
                    ) : (
                      <Clock className="w-3 h-3" />
                    )}
                    <span>{tech.level}</span>
                  </span>
                </div>

                {/* Tech Name */}
                <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors mb-2">
                  {tech.name}
                </h3>

                {/* Description */}
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-4">
                  {tech.description}
                </p>
              </div>

              {/* Progress visual bar */}
              <div className="pt-3 border-t border-slate-800/80">
                <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width:
                        tech.level === 'Avançado'
                          ? '90%'
                          : tech.level === 'Intermediário'
                          ? '75%'
                          : '50%',
                      backgroundColor: tech.color === '#FFFFFF' ? '#3b82f6' : tech.color,
                    }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
