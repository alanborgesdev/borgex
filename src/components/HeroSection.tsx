// components/HeroSection.tsx
import { ArrowRight, Check, MessageCircle, Sparkles, Phone, Video, MoreVertical, Send, Smile } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SECTION_IDS } from "@/components/config/constants";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
    const trustBadges = [
        "Entrega em dias, não meses",
        "Você fala direto comigo",
        "Feito pro seu negócio",
    ];

    return (
        <section id={SECTION_IDS.hero} className="relative min-h-[92vh] flex items-center justify-center overflow-hidden pt-28 pb-16 lg:pt-32 lg:pb-24">
            {/* Background */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background z-10" />
                <img
                    src={heroBg}
                    alt=""
                    loading="eager"
                    className="w-full h-full object-cover opacity-20"
                />
            </div>

            {/* Decorative glows */}
            <div className="absolute top-1/4 left-5 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-float pointer-events-none" />
            <div className="absolute bottom-1/4 right-5 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-float animation-delay-200 pointer-events-none" />

            <div className="container mx-auto px-6 relative z-20">
                <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
                    {/* Left column - Content */}
                    <div className="lg:col-span-7 text-left">
                        {/* Badge */}
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
                            <Sparkles size={16} className="text-primary" aria-hidden="true" />
                            <span className="text-xs sm:text-sm font-semibold text-primary tracking-wide">
                                Presença digital que gera autoridade
                            </span>
                        </div>

                        {/* Title */}
                        <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-[1.15]">
                            Seu negócio cresce quando o digital{" "}
                            <span className="text-gradient-gold">trabalha por você.</span>
                        </h1>

                        {/* Subtitle */}
                        <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl leading-relaxed">
                            Crio sites, sistemas e agentes de IA para o seu negócio que quer atrair mais clientes e construir autoridade online, sem precisar entender nada de tecnologia.
                        </p>

                        {/* CTAs */}
                        <div className="flex flex-col sm:flex-row gap-4 mb-10">
                            <Button variant="hero" size="xl" asChild className="gap-2 shadow-gold">
                                <a
                                    href={getWhatsAppUrl("Olá! Gostaria de conversar com você sobre soluções para o meu negócio.")}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Falar comigo agora no WhatsApp"
                                >
                                    <MessageCircle size={20} aria-hidden="true" />
                                    <span>Falar comigo agora</span>
                                </a>
                            </Button>

                            <Button variant="gold-outline" size="xl" asChild>
                                <a href={`#${SECTION_IDS.services}`} className="gap-2">
                                    <span>Ver serviços</span>
                                    <ArrowRight size={18} aria-hidden="true" />
                                </a>
                            </Button>
                        </div>

                        {/* Trust Badges */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-6 border-t border-border/50">
                            {trustBadges.map((badge) => (
                                <div key={badge} className="flex items-center gap-2 text-xs sm:text-sm font-medium text-foreground/90">
                                    <div className="w-5 h-5 rounded-full bg-primary/20 text-primary flex items-center justify-center shrink-0">
                                        <Check size={12} className="stroke-[3]" aria-hidden="true" />
                                    </div>
                                    <span>{badge}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right column - WhatsApp Mockup */}
                    <div className="lg:col-span-5 flex justify-center items-center">
                        <div className="relative w-full max-w-[340px] sm:max-w-[360px]">
                            {/* Glow behind mockup */}
                            <div className="absolute -inset-2 bg-gradient-to-tr from-primary/20 to-[#25D366]/20 rounded-[46px] blur-xl opacity-75 -z-10" />

                            {/* Smartphone frame */}
                            <div className="w-full bg-[#111b21] rounded-[40px] p-2.5 shadow-2xl border-[5px] border-[#2a3942] ring-1 ring-white/10 overflow-hidden select-none">
                                {/* Speaker notch & camera */}
                                <div className="flex justify-center items-center pb-2 pt-1">
                                    <div className="w-20 h-3.5 bg-[#202c33] rounded-full flex items-center justify-end px-2">
                                        <div className="w-2 h-2 rounded-full bg-[#111b21]" />
                                    </div>
                                </div>

                                {/* WhatsApp screen container */}
                                <div className="rounded-[30px] bg-[#0b141a] overflow-hidden flex flex-col text-xs font-sans border border-border/20">
                                    {/* WhatsApp Top Header */}
                                    <div className="bg-[#1f2c34] text-white px-3 py-2.5 flex items-center justify-between border-b border-white/5">
                                        <div className="flex items-center gap-2.5">
                                            {/* Avatar with online indicator */}
                                            <div className="relative">
                                                <div className="w-9 h-9 rounded-full bg-gradient-gold text-primary-foreground flex items-center justify-center font-bold text-xs shadow">
                                                    BX
                                                </div>
                                                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-[#25D366] border-2 border-[#1f2c34]" />
                                            </div>
                                            <div>
                                                <h4 className="font-semibold text-xs leading-tight text-white">
                                                    Atendimento Inteligente
                                                </h4>
                                                <span className="text-[10px] text-[#25D366] font-medium flex items-center gap-1">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-[#25D366] animate-pulse" />
                                                    online agora
                                                </span>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-3 text-[#aebac1]">
                                            <Video size={16} />
                                            <Phone size={15} />
                                            <MoreVertical size={16} />
                                        </div>
                                    </div>

                                    {/* Chat Area */}
                                    <div className="p-3.5 space-y-3 min-h-[300px] flex flex-col justify-end bg-gradient-to-b from-[#0b141a] to-[#0d161d]">
                                        {/* Date Pill */}
                                        <div className="flex justify-center my-1">
                                            <span className="bg-[#182229] text-[#8696a0] text-[10px] px-2.5 py-0.5 rounded-md uppercase tracking-wide">
                                                Hoje
                                            </span>
                                        </div>

                                        {/* Message 1: Cliente */}
                                        <div className="self-start max-w-[85%] bg-[#202c33] text-[#e9edef] p-2.5 rounded-2xl rounded-tl-sm shadow-sm border border-white/5">
                                            <p className="text-[11px] leading-relaxed">
                                                Olá! Gostaria de agendar um horário para amanhã às 15h, ainda tem vaga?
                                            </p>
                                            <span className="block text-[9px] text-[#8696a0] text-right mt-1">
                                                09:40
                                            </span>
                                        </div>

                                        {/* Message 2: Agente / IA */}
                                        <div className="self-end max-w-[85%] bg-[#005c4b] text-[#e9edef] p-2.5 rounded-2xl rounded-tr-sm shadow-sm border border-emerald-500/20">
                                            <p className="text-[11px] leading-relaxed">
                                                Olá! Temos sim! O horário das 15h está reservado para você.
                                            </p>
                                            <span className="block text-[9px] text-[#8696a0] text-right mt-1">
                                                09:40 <span className="text-[#53bdeb] ml-1">✓✓</span>
                                            </span>
                                        </div>

                                        {/* Message 3: Confirmação */}
                                        <div className="self-end max-w-[85%] bg-[#005c4b] text-[#e9edef] p-2.5 rounded-2xl rounded-tr-sm shadow-sm border border-emerald-500/20">
                                            <p className="text-[11px] leading-relaxed font-medium">
                                                ✅ Agendamento confirmado para amanhã às 15:00. Te envio um lembrete 1h antes!
                                            </p>
                                            <span className="block text-[9px] text-[#8696a0] text-right mt-1">
                                                09:41 <span className="text-[#53bdeb] ml-1">✓✓</span>
                                            </span>
                                        </div>

                                        {/* Message 4: Cliente satisfeito */}
                                        <div className="self-start max-w-[85%] bg-[#202c33] text-[#e9edef] p-2.5 rounded-2xl rounded-tl-sm shadow-sm border border-white/5">
                                            <p className="text-[11px] leading-relaxed">
                                                Perfeito, muito obrigado! Rápido demais 👏
                                            </p>
                                            <span className="block text-[9px] text-[#8696a0] text-right mt-1">
                                                09:41
                                            </span>
                                        </div>
                                    </div>

                                    {/* Bottom input bar mockup */}
                                    <div className="bg-[#202c33] p-2 flex items-center gap-2 border-t border-white/5">
                                        <Smile size={16} className="text-[#8696a0]" />
                                        <div className="flex-1 bg-[#2a3942] rounded-full px-3 py-1.5 text-[11px] text-[#8696a0]">
                                            Mensagem
                                        </div>
                                        <div className="w-7 h-7 rounded-full bg-[#00a884] flex items-center justify-center text-white">
                                            <Send size={12} className="translate-x-0.5" />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Floating Highlight Badge */}
                            <div className="absolute -bottom-4 -left-4 sm:-left-6 bg-card/95 border border-primary/40 rounded-xl px-3 py-2 shadow-gold backdrop-blur-md flex items-center gap-2 z-30 animate-bounce duration-1000">
                                <span className="w-2.5 h-2.5 rounded-full bg-[#25D366] animate-ping" />
                                <span className="text-xs font-semibold text-foreground">
                                    Atendimento e vendas 24/7
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
