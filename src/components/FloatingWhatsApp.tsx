// components/FloatingWhatsApp.tsx
import { MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/whatsapp";

const FloatingWhatsApp = () => {
    return (
        <aside aria-label="Atendimento rápido via WhatsApp">
            <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Falar no WhatsApp"
                title="Falar no WhatsApp"
                className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 flex items-center justify-center w-14 h-14 bg-[#25D366] hover:bg-[#20BA5A] text-white rounded-full shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 focus:outline-none focus:ring-4 focus:ring-[#25D366]/40 group"
            >
                <span className="sr-only">Falar no WhatsApp</span>
                <MessageCircle className="w-7 h-7 fill-white text-white transition-transform duration-300 group-hover:rotate-12" />
                <span className="absolute -inset-1 rounded-full bg-[#25D366]/30 animate-ping -z-10 pointer-events-none" />
            </a>
        </aside>
    );
};

export default FloatingWhatsApp;
