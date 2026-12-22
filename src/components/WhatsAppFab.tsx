import { MessageCircle } from 'lucide-react';
import { buildDirectWhatsAppInquiryUrl } from '../utils/whatsapp';

export function WhatsAppFab() {
  return (
    <a
      href={buildDirectWhatsAppInquiryUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Ayan Medical Store on WhatsApp"
      className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2.5 px-4 py-3 sm:px-5 sm:py-3.5 rounded-full bg-gradient-to-r from-[#16B978] to-[#0EA368] text-white font-semibold text-sm shadow-lg shadow-emerald-600/35 hover:scale-105 transition-transform animate-whatsapp-pulse"
    >
      <MessageCircle className="w-5 h-5 shrink-0" />
      <span className="hidden sm:inline whitespace-nowrap">WhatsApp Order</span>
    </a>
  );
}
