import React from 'react';
import { User, GraduationCap, Code, Sparkles, Target, Users, CheckCircle2, Award } from 'lucide-react';
import { personalDetails } from '../data/portfolioData';

export const About: React.FC = () => {
  return (
    <section id="sobre" className="py-20 bg-[#090d16] relative border-t border-b border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/60 border border-blue-800/50 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <User className="w-3.5 h-3.5" />
            <span>Perfil Profissional</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Sobre <span className="text-blue-500">Mim</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl mt-3">
            Conheça mais sobre minha trajetória acadêmica, dedicação ao desenvolvimento web e meus objetivos profissionais.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Main CV & Intro Card */}
          <div className="lg:col-span-7 bg-[#0f172a]/90 border border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-xl">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Jhon Vitor Cardoso dos Santos</h3>
                  <p className="text-xs text-blue-400 font-medium">Estudante de Análise e Desenvolvimento de Sistemas (ADS)</p>
                </div>
              </div>

              <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed">
                {personalDetails.aboutText.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Quick Status Bar */}
            <div className="mt-8 pt-6 border-t border-slate-800/80 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-start gap-3 bg-slate-900/80 p-3.5 rounded-xl border border-slate-800">
                <Target className="w-5 h-5 text-blue-400 mt-0.5 shrink-0" />
                <div>
                  <span className="text-xs text-slate-400 font-medium block">Objetivo Principal</span>
                  <span className="text-xs sm:text-sm font-semibold text-white">Trabalho na Área de TI</span>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-slate-900/80 p-3.5 rounded-xl border border-slate-800">
                <Users className="w-5 h-5 text-emerald-400 mt-0.5 shrink-0" />
                <div>
                  <span className="text-xs text-slate-400 font-medium block">Atendimento Freelance</span>
                  <span className="text-xs sm:text-sm font-semibold text-white">Aberto a Novos Clientes</span>
                </div>
              </div>
            </div>
          </div>

          {/* Highlights & Competencies Card */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            
            <div className="bg-[#0f172a]/90 border border-slate-800 rounded-2xl p-6 shadow-xl flex-1 flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <Award className="w-5 h-5 text-blue-400" />
                  <span>Destaques & Competências</span>
                </h3>

                <div className="space-y-3">
                  {personalDetails.highlights.map((highlight, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-3 p-3 rounded-xl bg-slate-900/60 border border-slate-800/80 hover:border-blue-500/40 transition-colors"
                    >
                      <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" />
                      <span className="text-xs sm:text-sm font-medium text-slate-200">
                        {highlight}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Special Interest in AI */}
              <div className="mt-6 p-4 rounded-xl bg-gradient-to-r from-blue-950/60 to-slate-900 border border-blue-800/40 flex items-center gap-3">
                <Sparkles className="w-6 h-6 text-blue-400 shrink-0 animate-pulse" />
                <div>
                  <p className="text-xs font-semibold text-blue-300">Entusiasta em IA Generativa</p>
                  <p className="text-[11px] text-slate-400">
                    Estudando como integrar inteligência artificial para otimizar aplicações web.
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
