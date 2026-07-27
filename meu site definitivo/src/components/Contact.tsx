import React, { useState } from 'react';
import {
  Mail,
  MessageSquare,
  Github,
  Linkedin,
  Send,
  Copy,
  Check,
  Phone,
  ArrowUpRight
} from 'lucide-react';
import { ContactInfo } from '../types';

interface ContactProps {
  contactInfo: ContactInfo;
  onUpdateContactInfo?: (info: ContactInfo) => void;
}

export const Contact: React.FC<ContactProps> = ({ contactInfo }) => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(contactInfo.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    // Simulate sending form / opening WhatsApp with formatted text
    const encodedMsg = encodeURIComponent(
      `Olá Jhon! Meu nome é ${name} (${email}).\nAssunto: ${subject || 'Contato via Portfólio'}\n\nMensagem:\n${message}`
    );
    
    // Trigger WhatsApp web or mobile
    const waUrl = `${contactInfo.whatsapp}?text=${encodedMsg}`;
    window.open(waUrl, '_blank');

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    }, 4000);
  };

  return (
    <section id="contato" className="py-20 bg-[#090d16] relative border-t border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/60 border border-blue-800/50 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Vamos Conversar</span>
          </div>
          
          <div className="flex items-center justify-center gap-3">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Entrar em <span className="text-blue-500">Contato</span>
            </h2>
          </div>

          <p className="text-slate-400 text-sm sm:text-base max-w-2xl mt-3">
            Seja para oportunidades na área de TI, criação de sites para seu negócio ou para trocar uma ideia sobre tecnologia.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Contact Cards Column */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* WhatsApp Card */}
            <a
              href={contactInfo.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-5 rounded-2xl bg-[#0f172a]/90 hover:bg-[#131d35] border border-slate-800 hover:border-emerald-500/50 transition-all duration-300 flex items-center justify-between shadow-lg"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-950/80 border border-emerald-800/80 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs text-emerald-400 font-semibold block">WhatsApp</span>
                  <span className="text-sm font-bold text-white group-hover:text-emerald-300 transition-colors">
                    {contactInfo.whatsappFormatted || 'Conversar no WhatsApp'}
                  </span>
                </div>
              </div>
              <ArrowUpRight className="w-5 h-5 text-slate-500 group-hover:text-emerald-400 transition-colors" />
            </a>

            {/* Email Card with Copy button */}
            <div className="p-5 rounded-2xl bg-[#0f172a]/90 border border-slate-800 flex items-center justify-between shadow-lg">
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-12 h-12 rounded-xl bg-blue-950/80 border border-blue-800/80 flex items-center justify-center text-blue-400 shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div className="min-w-0">
                  <span className="text-xs text-blue-400 font-semibold block">E-mail Direto</span>
                  <span className="text-xs sm:text-sm font-bold text-white truncate block">
                    {contactInfo.email}
                  </span>
                </div>
              </div>

              <button
                onClick={handleCopyEmail}
                className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-blue-500/50 text-slate-300 hover:text-white transition-colors cursor-pointer shrink-0 min-h-[42px] min-w-[42px] flex items-center justify-center"
                title="Copiar email"
              >
                {copiedEmail ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            {/* Social Network Grid (GitHub & LinkedIn) */}
            <div className="grid grid-cols-2 gap-4 pt-2">
              <a
                href={contactInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-4 rounded-2xl bg-[#0f172a]/90 hover:bg-[#131d35] border border-slate-800 hover:border-blue-500/50 transition-all flex items-center gap-3 shadow-lg"
              >
                <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                  <Github className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] text-slate-400 block font-medium">Perfil</span>
                  <span className="text-xs sm:text-sm font-bold text-white group-hover:text-blue-400">GitHub</span>
                </div>
              </a>

              <a
                href={contactInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-4 rounded-2xl bg-[#0f172a]/90 hover:bg-[#131d35] border border-slate-800 hover:border-blue-500/50 transition-all flex items-center gap-3 shadow-lg"
              >
                <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-blue-400 group-hover:scale-110 transition-transform">
                  <Linkedin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] text-slate-400 block font-medium">Conectar</span>
                  <span className="text-xs sm:text-sm font-bold text-white group-hover:text-blue-400">LinkedIn</span>
                </div>
              </a>
            </div>

            {/* Availability Box */}
            <div className="p-5 rounded-2xl bg-gradient-to-r from-blue-950/40 via-slate-900 to-slate-900 border border-blue-800/40">
              <p className="text-xs font-bold text-white mb-1 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                Status de Disponibilidade
              </p>
              <p className="text-xs text-slate-300">
                {contactInfo.status}
              </p>
            </div>

          </div>

          {/* Interactive Contact Form Column */}
          <div className="lg:col-span-7 bg-[#0f172a]/90 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl">
            <h3 className="text-xl font-bold text-white mb-2">Envie uma Mensagem Direta</h3>
            <p className="text-xs sm:text-sm text-slate-400 mb-6">
              Preencha os campos abaixo. Ao enviar, você poderá disparar a mensagem via WhatsApp ou E-mail.
            </p>

            {submitted ? (
              <div className="p-6 rounded-2xl bg-emerald-950/60 border border-emerald-800/80 text-center space-y-2">
                <Check className="w-10 h-10 text-emerald-400 mx-auto" />
                <h4 className="text-lg font-bold text-white">Mensagem Preparada!</h4>
                <p className="text-xs text-slate-300">
                  O aplicativo abriu a conversa no WhatsApp para envio imediato. Obrigado pelo contato!
                </p>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Seu Nome *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ex: Carlos Silva"
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[44px]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Seu E-mail *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="carlos@empresa.com"
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[44px]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Assunto
                  </label>
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Ex: Oportunidade de Estágio / Orçamento de Site"
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[44px]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Sua Mensagem *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Olá Jhon, vi seu portfólio e gostaria de conversar sobre..."
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-bold text-white bg-blue-600 hover:bg-blue-500 rounded-xl shadow-lg shadow-blue-600/30 hover:shadow-blue-500/40 transition-all cursor-pointer min-h-[48px]"
                >
                  <Send className="w-4 h-4" />
                  <span>Enviar Mensagem via WhatsApp</span>
                </button>
              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};
