import React from 'react';
import { ArrowRight, MessageSquare, Code2, Sparkles, Terminal, Download, ArrowDown } from 'lucide-react';
import { personalDetails } from '../data/portfolioData';

export const Hero: React.FC = () => {
  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] pt-28 sm:pt-36 pb-16 flex items-center justify-center overflow-hidden bg-grid-pattern bg-radial-gradient"
    >
      {/* Background Subtle Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] bg-blue-600/15 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-blue-500/10 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Text Content Column */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Status Tag */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-800 shadow-md mb-6 backdrop-blur-md">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span className="text-xs font-semibold text-slate-300 tracking-wide">
                {personalDetails.availability}
              </span>
            </div>

            {/* Name */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.1] mb-4">
              <span className="block text-slate-100">{personalDetails.name}</span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-500 to-indigo-400 mt-2 text-2xl sm:text-4xl lg:text-5xl">
                {personalDetails.role}
              </span>
            </h1>

            {/* Sub-Role / Tech Stack Pill */}
            <div className="flex flex-wrap items-center gap-2 my-3">
              <span className="px-3 py-1 text-xs font-semibold bg-blue-950/80 text-blue-300 border border-blue-800/60 rounded-md">
                Vibe Coder & Dev Web
              </span>
              <span className="px-3 py-1 text-xs font-semibold bg-slate-900 text-slate-300 border border-slate-800 rounded-md">
                HTML5 & CSS3
              </span>
              <span className="px-3 py-1 text-xs font-semibold bg-slate-900 text-slate-300 border border-slate-800 rounded-md">
                JavaScript
              </span>
              <span className="px-3 py-1 text-xs font-semibold bg-blue-900/40 text-blue-200 border border-blue-700/50 rounded-md">
                React & IA Generativa
              </span>
            </div>

            {/* Description */}
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mt-3 mb-8">
              "{personalDetails.heroDescription}"
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
              <a
                href="#sobre"
                onClick={(e) => handleScrollTo(e, 'sobre')}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-bold text-white bg-blue-600 hover:bg-blue-500 rounded-xl shadow-lg shadow-blue-600/30 hover:shadow-blue-500/50 transition-all duration-200 active:scale-95 group cursor-pointer min-h-[48px]"
              >
                <span>Conheça Minha Trajetória</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#contato"
                onClick={(e) => handleScrollTo(e, 'contato')}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-semibold text-slate-200 hover:text-white bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 rounded-xl transition-all duration-200 active:scale-95 cursor-pointer min-h-[48px]"
              >
                <MessageSquare className="w-4 h-4 text-blue-400" />
                <span>Entrar em Contato</span>
              </a>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-3 gap-4 pt-8 mt-8 border-t border-slate-800/80 w-full max-w-xl">
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-white">ADS</span>
                <span className="text-xs text-slate-400">Análise de Sistemas</span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-blue-400">19 Anos</span>
                <span className="text-xs text-slate-400">Dev Iniciante & TI</span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-emerald-400">Ativo</span>
                <span className="text-xs text-slate-400">Trabalho em TI</span>
              </div>
            </div>

          </div>

          {/* Visual Interactive Code Card Column */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-md">
              {/* Decorative Glow */}
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 opacity-25 blur-lg group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-pulse" />
              
              <div className="relative bg-[#0d1322] border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-2xl">
                {/* Code Window Header */}
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block"></span>
                    <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block"></span>
                    <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block"></span>
                  </div>
                  <div className="flex items-center gap-1.5 px-3 py-1 bg-slate-900 rounded-md border border-slate-800 text-[11px] font-mono text-slate-400">
                    <Terminal className="w-3 h-3 text-blue-400" />
                    <span>developer.ts</span>
                  </div>
                </div>

                {/* Simulated Code Block */}
                <div className="font-mono text-xs sm:text-sm space-y-2 leading-relaxed text-slate-300">
                  <p className="text-slate-500">// Perfil do Desenvolvedor</p>
                  <p>
                    <span className="text-purple-400">const</span>{' '}
                    <span className="text-blue-400">dev</span> = &#123;
                  </p>
                  <p className="pl-4">
                    <span className="text-slate-400">nome:</span>{' '}
                    <span className="text-emerald-300">"Jhon Vitor"</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-slate-400">idade:</span>{' '}
                    <span className="text-amber-300">19</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-slate-400">nivel:</span>{' '}
                    <span className="text-emerald-300">"Iniciante em TI"</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-slate-400">curso:</span>{' '}
                    <span className="text-emerald-300">"ADS"</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-slate-400">foco:</span> [
                    <span className="text-amber-300">"HTML/CSS"</span>,{' '}
                    <span className="text-amber-300">"JS/React"</span>,{' '}
                    <span className="text-amber-300">"IA"</span>],
                  </p>
                  <p className="pl-4">
                    <span className="text-slate-400">objetivo:</span>{' '}
                    <span className="text-blue-300">"Trabalho na área de TI"</span>
                  </p>
                  <p>&#125;;</p>

                  <p className="pt-2 text-slate-500">// Função para evoluir continuamente</p>
                  <p className="text-blue-400">
                    <span className="text-purple-400">function</span> <span className="text-amber-300">aprenderSempre</span>() &#123;
                  </p>
                  <p className="pl-4 text-slate-300">
                    <span className="text-purple-400">return</span> <span className="text-blue-300">dev.foco</span>.<span className="text-yellow-300">map</span>(tech =&gt; <span className="text-emerald-300">`Estudando $&#123;tech&#125;`</span>);
                  </p>
                  <p>&#125;</p>
                </div>

                {/* Footer Tag inside code editor */}
                <div className="mt-5 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                  <span className="flex items-center gap-1.5 text-blue-400 font-medium">
                    <Sparkles className="w-3.5 h-3.5" /> Foco em Qualidade
                  </span>
                  <span>UTF-8</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Down Scroll Anchor */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center opacity-60 hover:opacity-100 transition-opacity">
        <a
          href="#sobre"
          onClick={(e) => handleScrollTo(e, 'sobre')}
          aria-label="Rolar para a seção sobre mim"
          className="p-2 text-slate-400 hover:text-blue-400 transition-colors animate-bounce cursor-pointer"
        >
          <ArrowDown className="w-5 h-5" />
        </a>
      </div>
    </section>
  );
};
