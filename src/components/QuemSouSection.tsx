// components/QuemSouSection.tsx
import { MessageCircle, MapPin } from "lucide-react";
import { SECTION_IDS } from "@/components/config/constants";
import { COMPANY_INFO } from "@/components/config/contacts";
import { Button } from "@/components/ui/button";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import perfilFoto from "@/assets/perfil.webp";

const QuemSouSection = () => {
    return (
        <section id={SECTION_IDS.aboutMe} className="py-24 bg-card/40 border-y border-border/40 relative overflow-hidden">
            {/* Ambient Background Glow */}
            <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid md:grid-cols-12 gap-12 lg:gap-16 items-center max-w-5xl mx-auto">
                    {/* Left Column: Photo */}
                    <div className="md:col-span-5 flex justify-center">
                        <div className="relative w-full max-w-sm aspect-square md:aspect-[4/5] rounded-3xl overflow-hidden shadow-xl shadow-primary/5 border border-border/50">
                            <img
                                src={perfilFoto}
                                alt={`Foto de ${COMPANY_INFO.founder}`}
                                className="w-full h-full object-cover object-top"
                            />

                            {/* Badge sobre a imagem */}
                            <div className="absolute bottom-4 left-4 right-4 bg-background/90 backdrop-blur-md border border-border/50 rounded-xl py-2 px-3 flex items-center justify-center gap-2 shadow-sm">
                                <MapPin size={14} className="text-primary shrink-0" />
                                <span className="text-xs font-semibold text-foreground">
                                    {COMPANY_INFO.founder} • {COMPANY_INFO.city}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Narrative & CTA */}
                    <div className="md:col-span-7 text-left">
                        <span className="inline-block text-primary text-xs font-bold tracking-wider uppercase mb-3 px-3 py-1 rounded-full bg-primary/10 border border-primary/20">
                            Quem Sou
                        </span>

                        <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 leading-tight">
                            Sou o <span className="text-gradient-gold">{COMPANY_INFO.founder}</span>, de {COMPANY_INFO.city}.
                        </h2>

                        <p className="text-base md:text-lg text-muted-foreground leading-relaxed mb-5">
                            Comecei a trabalhar com tecnologia por um motivo simples: ajudar dono de negócio a vender mais e perder menos tempo com tarefa manual. Não gosto de complicar.
                        </p>

                        <p className="text-base md:text-lg text-foreground/90 leading-relaxed mb-8">
                            Meu trabalho é resolver um problema concreto do seu negócio e deixar a parte técnica comigo. Se você topar, o primeiro passo é uma conversa rápida no WhatsApp, sem compromisso.
                        </p>

                        <Button variant="whatsapp" size="xl" asChild className="gap-2 shadow-lg hover:shadow-xl">
                            <a
                                href={getWhatsAppUrl(`Olá ${COMPANY_INFO.founder}! Gostaria de conversar com você sobre o meu negócio.`)}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Conversar comigo no WhatsApp"
                            >
                                <MessageCircle size={20} />
                                <span>Conversar comigo</span>
                            </a>
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default QuemSouSection;
