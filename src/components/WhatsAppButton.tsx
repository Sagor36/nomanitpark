import React from 'react';
import { MessageCircle } from 'lucide-react';
import { agencyInfo } from '../data/agencyData';

export const WhatsAppButton: React.FC = () => {
  const href = `${agencyInfo.whatsapp}?text=${encodeURIComponent('Hi Noman IT Park, I want to grow my brand. Please share details.')}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Noman IT Park on WhatsApp"
      className="fixed bottom-6 left-6 z-50 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-bold text-white shadow-2xl shadow-emerald-500/30 hover:scale-105 transition-transform"
    >
      <MessageCircle className="w-5 h-5" />
      <span className="hidden sm:inline">WhatsApp Us</span>
    </a>
  );
};
