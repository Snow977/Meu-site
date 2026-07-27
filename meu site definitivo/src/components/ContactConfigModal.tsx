import React, { useState } from 'react';
import { X, Copy, Check, Settings, Sparkles, ExternalLink } from 'lucide-react';
import { ContactInfo } from '../types';

interface ContactConfigModalProps {
  isOpen: boolean;
  onClose: () => void;
  contactInfo: ContactInfo;
  onSave: (newInfo: ContactInfo) => void;
}

export const ContactConfigModal: React.FC<ContactConfigModalProps> = ({
  isOpen,
  onClose,
  contactInfo,
  onSave,
}) => {
  if (!isOpen) return null;

  const [formData, setFormData] = useState<ContactInfo>({ ...contactInfo });
  const [copied, setCopied] = useState(false);

  const handleCopyCode = () => {
    const codeSnippet = `export const defaultContactInfo: ContactInfo = {
  github: "${formData.github}",
  linkedin: "${formData.linkedin}",
  email: "${formData.email}",
  whatsapp: "${formData.whatsapp}",
  whatsappFormatted: "${formData.whatsappFormatted}",
  location: "${formData.location}",
  status: "${formData.status}"
};`;

    navigator.clipboard.writeText(codeSnippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-lg bg-[#0f172a] border border-slate-800 rounded-2xl shadow-2xl p-6 max-h-[90vh] overflow-y-auto">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <Settings className="w-5 h-5 text-blue-400" />
            <h3 className="text-lg font-bold text-white">Configurar Links de Contato</h3>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg bg-slate-900 border border-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-xs text-slate-400 mb-6">
          Preencha seus links e redes reais abaixo. Eles atualizarão os botões do site em tempo real e você poderá copiar a variável formatada para colar no código!
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Seu GitHub (URL completa)
            </label>
            <input
              type="url"
              value={formData.github}
              onChange={(e) => setFormData({ ...formData, github: e.target.value })}
              placeholder="https://github.com/jhonvitorcardoso"
              className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Seu LinkedIn (URL completa)
            </label>
            <input
              type="url"
              value={formData.linkedin}
              onChange={(e) => setFormData({ ...formData, linkedin: e.target.value })}
              placeholder="https://linkedin.com/in/jhonvitorcardoso"
              className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Seu E-mail
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="jhonvitor.dev@gmail.com"
              className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Link do WhatsApp (URL wa.me/55...)
            </label>
            <input
              type="url"
              value={formData.whatsapp}
              onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
              placeholder="https://wa.me/5511999999999"
              className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Número Exibido na Tela (Formatado)
            </label>
            <input
              type="text"
              value={formData.whatsappFormatted}
              onChange={(e) => setFormData({ ...formData, whatsappFormatted: e.target.value })}
              placeholder="+55 (11) 99999-9999"
              className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="pt-4 flex flex-col gap-3">
            <button
              type="button"
              onClick={handleCopyCode}
              className="w-full py-2.5 bg-slate-900 border border-slate-800 hover:border-blue-500/50 text-slate-200 rounded-xl text-xs font-semibold flex items-center justify-center gap-2"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-blue-400" />}
              <span>{copied ? 'Código Copiado!' : 'Copiar Variáveis para Código'}</span>
            </button>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={onClose}
                className="w-1/2 py-2.5 bg-slate-900 border border-slate-800 text-slate-300 rounded-xl text-xs font-semibold hover:bg-slate-800"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="w-1/2 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold shadow-md shadow-blue-600/30"
              >
                Salvar Alterações
              </button>
            </div>
          </div>
        </form>

      </div>
    </div>
  );
};
