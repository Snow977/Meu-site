import React, { useState } from 'react';
import {
  TrendingUp,
  CheckCircle2,
  RefreshCw,
  Rocket,
  BookOpen,
  Sparkles,
  Award
} from 'lucide-react';
import { learningItemsData } from '../data/portfolioData';
import { LearningItem } from '../types';

export const LearningPath: React.FC = () => {
  const [items, setItems] = useState<LearningItem[]>(learningItemsData);
  const [filter, setFilter] = useState<'all' | 'completed' | 'in-progress' | 'next'>('all');

  const filteredItems = items.filter((item) => {
    if (filter === 'all') return true;
    return item.status === filter;
  });

  const getStatusBadge = (status: LearningItem['status']) => {
    switch (status) {
      case 'completed':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-950/90 text-emerald-300 border border-emerald-800/80 shadow-sm">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>Concluído / Domínio</span>
          </span>
        );
      case 'in-progress':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-950/90 text-blue-300 border border-blue-800/80 shadow-sm">
            <RefreshCw className="w-3.5 h-3.5 text-blue-400 animate-spin-slow" />
            <span>Em Progresso</span>
          </span>
        );
      case 'next':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-purple-950/90 text-purple-300 border border-purple-800/80 shadow-sm">
            <Rocket className="w-3.5 h-3.5 text-purple-400" />
            <span>Próximo Passo</span>
          </span>
        );
    }
  };

  const getIconForStatus = (status: LearningItem['status']) => {
    if (status === 'completed') return '✅';
    if (status === 'in-progress') return '🔄';
    return '🚀';
  };

  return (
    <section id="aprendendo" className="py-20 bg-[#0b0f17] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/60 border border-blue-800/50 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Roadmap de Conhecimento</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            O que Estou <span className="text-blue-500">Aprendendo</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl mt-3">
            Acompanhe minha evolução técnica constante, tecnologias dominadas e os próximos passos no meu aprendizado.
          </p>

          {/* Quick Filters */}
          <div className="flex flex-wrap justify-center gap-2 mt-8">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 text-xs font-semibold rounded-xl transition-all cursor-pointer min-h-[38px] ${
                filter === 'all'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                  : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-white'
              }`}
            >
              Todos ({items.length})
            </button>
            <button
              onClick={() => setFilter('completed')}
              className={`px-4 py-2 text-xs font-semibold rounded-xl transition-all cursor-pointer min-h-[38px] ${
                filter === 'completed'
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/30'
                  : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-white'
              }`}
            >
              ✅ Concluídos ({items.filter((i) => i.status === 'completed').length})
            </button>
            <button
              onClick={() => setFilter('in-progress')}
              className={`px-4 py-2 text-xs font-semibold rounded-xl transition-all cursor-pointer min-h-[38px] ${
                filter === 'in-progress'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                  : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-white'
              }`}
            >
              🔄 Em Progresso ({items.filter((i) => i.status === 'in-progress').length})
            </button>
            <button
              onClick={() => setFilter('next')}
              className={`px-4 py-2 text-xs font-semibold rounded-xl transition-all cursor-pointer min-h-[38px] ${
                filter === 'next'
                  ? 'bg-purple-600 text-white shadow-md shadow-purple-600/30'
                  : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-white'
              }`}
            >
              🚀 Próximos ({items.filter((i) => i.status === 'next').length})
            </button>
          </div>
        </div>

        {/* Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="group bg-[#0f172a]/90 border border-slate-800 hover:border-blue-500/50 rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 shadow-lg flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-2xl">{getIconForStatus(item.status)}</span>
                  <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                    {item.category}
                  </span>
                </div>

                <h3 className="text-base font-bold text-white group-hover:text-blue-400 transition-colors mb-2">
                  {item.name}
                </h3>

                <p className="text-xs text-slate-400 leading-relaxed mb-4">
                  {item.description}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-800/80">
                {getStatusBadge(item.status)}
              </div>
            </div>
          ))}
        </div>

        {/* Motivation Quote Box */}
        <div className="mt-12 p-6 rounded-2xl bg-gradient-to-r from-blue-950/40 via-slate-900 to-slate-900 border border-blue-800/40 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-blue-600/20 text-blue-400 border border-blue-500/30 shrink-0">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Mentalidade de Aprendizado Contínuo</h4>
              <p className="text-xs text-slate-400 mt-0.5">
                "O código de hoje constrói a tecnologia de amanhã. Todos os dias reservo horas para prática e novos projetos."
              </p>
            </div>
          </div>
          <span className="px-4 py-2 bg-blue-600/20 text-blue-300 border border-blue-500/30 rounded-xl text-xs font-semibold whitespace-nowrap">
            Foco em Prática
          </span>
        </div>

      </div>
    </section>
  );
};
