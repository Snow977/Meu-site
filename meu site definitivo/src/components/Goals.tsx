import React from 'react';
import { Target, CheckCircle2, Circle, Trophy } from 'lucide-react';
import { goalsData } from '../data/portfolioData';

export const Goals: React.FC = () => {
  const completedCount = goalsData.filter((g) => g.completed).length;
  const totalCount = goalsData.length;
  const percentage = Math.round((completedCount / totalCount) * 100);

  return (
    <section id="objetivos" className="py-20 bg-[#0b0f17] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/60 border border-blue-800/50 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <Target className="w-3.5 h-3.5" />
            <span>Metas Profissionais</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Meus <span className="text-blue-500">Objetivos</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl mt-3">
            Onde quero chegar e os marcos fundamentais que estou buscando na área de Tecnologia da Informação.
          </p>

          {/* Overall Goal Tracker Progress Bar */}
          <div className="w-full max-w-md mt-6 bg-[#0f172a] p-4 rounded-xl border border-slate-800 shadow-md">
            <div className="flex items-center justify-between text-xs font-bold text-slate-300 mb-2">
              <span className="flex items-center gap-1.5 text-blue-400">
                <Trophy className="w-4 h-4" /> Status dos Objetivos
              </span>
              <span>Em Busca Ativa</span>
            </div>
            <div className="w-full bg-slate-800 rounded-full h-2.5 overflow-hidden">
              <div
                className="bg-blue-600 h-full rounded-full transition-all duration-500"
                style={{ width: `100%` }}
              />
            </div>
          </div>
        </div>

        {/* Goals Checklist Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {goalsData.map((goal) => (
            <div
              key={goal.id}
              className={`p-6 rounded-2xl border transition-all duration-300 flex flex-col justify-between ${
                goal.completed
                  ? 'bg-blue-950/20 border-blue-600/40 shadow-lg'
                  : 'bg-[#0f172a]/90 border-slate-800'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-blue-400">
                    {goal.completed ? (
                      <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                    ) : (
                      <Circle className="w-6 h-6 text-blue-400" />
                    )}
                  </div>

                  {goal.targetYear && (
                    <span className="text-[11px] font-mono font-medium px-2.5 py-1 rounded-md bg-slate-900 text-blue-400 border border-blue-900/60">
                      {goal.targetYear}
                    </span>
                  )}
                </div>

                <h3 className="text-lg font-bold mb-2 text-white">
                  {goal.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {goal.description}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs">
                <span
                  className={`font-semibold ${
                    goal.completed ? 'text-emerald-400' : 'text-blue-400'
                  }`}
                >
                  {goal.completed ? '✅ Conquistado' : '🚀 Em Busca'}
                </span>
                <span className="text-xs text-slate-500 font-medium">
                  Objetivo em Foco
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
