import React from 'react';
import { Hammer, Sparkles, CheckCircle2, ArrowUpRight, Clock } from 'lucide-react';
import { currentlyBuildingData } from '../data/portfolioData';

export const CurrentlyBuilding: React.FC = () => {
  return (
    <section id="desenvolvendo" className="py-20 bg-[#090d16] relative border-t border-b border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/60 border border-blue-800/50 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <Hammer className="w-3.5 h-3.5" />
            <span>Em Construção</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Atualmente <span className="text-blue-500">Desenvolvendo</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl mt-3">
            Projetos ativos na minha bancada de trabalho no momento, focando em aperfeiçoamento de código e entregas de valor.
          </p>
        </div>

        {/* Building Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {currentlyBuildingData.map((item) => (
            <div
              key={item.id}
              className="group bg-[#0f172a]/90 border border-slate-800 hover:border-blue-500/50 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 shadow-xl flex flex-col justify-between"
            >
              <div>
                {/* Header Tag */}
                <div className="flex items-center justify-between mb-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-950/80 text-blue-300 border border-blue-800/60">
                    <Clock className="w-3.5 h-3.5 text-blue-400" />
                    <span>{item.statusTag}</span>
                  </span>

                  <span className="text-xs font-mono font-bold text-blue-400">
                    {item.progress}%
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors mb-2">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-4">
                  {item.description}
                </p>

                {/* Tech Pills */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {item.techs.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-0.5 text-[11px] font-medium bg-slate-900 text-slate-300 border border-slate-800/80 rounded-md"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Progress Bar */}
              <div className="pt-4 border-t border-slate-800/80">
                <div className="flex justify-between text-xs text-slate-400 mb-1.5 font-medium">
                  <span>Progresso do Projeto</span>
                  <span>{item.progress}% Concluído</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-blue-600 to-indigo-500 h-full rounded-full transition-all duration-500"
                    style={{ width: `${item.progress}%` }}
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
