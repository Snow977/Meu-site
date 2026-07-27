import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Technologies } from './components/Technologies';
import { LearningPath } from './components/LearningPath';
import { Goals } from './components/Goals';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { defaultContactInfo } from './data/portfolioData';

export default function App() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#0b0f17] text-slate-100 flex flex-col font-sans selection:bg-blue-500/30 selection:text-blue-300">
      {/* Fixed Navigation Bar */}
      <Navbar contactWhatsApp={defaultContactInfo.whatsapp} />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* 1. Hero */}
        <Hero />

        {/* 2. Sobre Mim */}
        <About />

        {/* 3. Tecnologias */}
        <Technologies />

        {/* 4. O que estou aprendendo */}
        <LearningPath />

        {/* 5. Objetivos */}
        <Goals />

        {/* 6. Contato */}
        <Contact
          contactInfo={defaultContactInfo}
        />
      </main>

      {/* 7. Rodapé */}
      <Footer contactInfo={defaultContactInfo} />

      {/* Floating Back-To-Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-40 p-3.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white shadow-xl shadow-blue-600/30 transition-all duration-300 hover:scale-110 active:scale-95 cursor-pointer min-h-[48px] min-w-[48px] flex items-center justify-center border border-blue-400/30"
          aria-label="Voltar ao topo da página"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}
