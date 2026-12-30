// components/ServicesSection.tsx
import {
    Globe,
    Bot,
    Cpu,
    ArrowRight,
    MessageCircle,
    Check,
} from "lucide-react";
import { SECTION_IDS } from "@/components/config/constants";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/button";
import { getWhatsAppUrl } from "@/lib/whatsapp";

const ServicesSection = () => {
    const services = [
        {
            icon: Bot,
            title: "Agente no WhatsApp",
            badge: "Automação & IA",
            description:
                "Inteligência artificial personalizada para o seu WhatsApp que responde clientes em segundos, tira dúvidas frequentes, qualifica interessados e fecha agendamentos dia e noite.",
            features: [
                "Atendimento automático 24 horas por dia",
                "Respostas no tom e na linguagem da sua marca",
                "Agendamento direto e captação de contatos",
            ],
            whatsappMessage:
                "Olá! Tenho interesse no Agente de IA para WhatsApp para o meu negócio.",
        },
        {
            icon: Globe,
            title: "Site ou página que vende",
            badge: "Presença & Conversão",
            highlight: true,
            description:
                "Desenvolvimento de landing pages e sites profissionais projetados para transformar visitantes em clientes reais, com foco em clareza, alta velocidade e autoridade.",
            features: [
                "Design moderno, exclusivo e persuasivo",
                "100% responsivo para celulares e computadores",
                "Estrutura rápida e otimizada para o Google",
            ],
            whatsappMessage:
                "Olá! Gostaria de criar um site ou landing page que vende para o meu negócio.",
        },
        {
            icon: Cpu,
            title: "Sistema sob medida",
            badge: "Gestão & Produtividade",
            description:
                "Soluções e painéis personalizados para organizar os processos do seu negócio: gestão de agenda, pedidos, clientes e tarefas sem a confusão de planilhas manuais.",
            features: [
                "Centralização de pedidos, agenda e contatos",
                "Elimina processos manuais e perdas de tempo",
                "Interface simples e fácil de usar no dia a dia",
            ],
            whatsappMessage:
                "Olá! Gostaria de saber mais sobre um sistema sob medida para o meu negócio.",
        },
    ];

    return (
        <Section
            id={SECTION_IDS.services}
            badge="O que eu faço por você"
            title={
                <>
                    Três formas de trazer mais{" "}
                    <span className="text-gradient-gold">resultado</span> pro
                    seu negócio
                </>
            }
            description="Soluções práticas e estratégicas para destravar suas vendas e modernizar o seu atendimento."
        >
            <div className="grid md:grid-cols-3 gap-8 items-stretch">
                {services.map((service) => {
                    const Icon = service.icon;
                    return (
                        <div
                            key={service.title}
                            className={`rounded-2xl p-7 flex flex-col justify-between transition-all duration-500 hover:-translate-y-2 ${
                                service.highlight
                                    ? "bg-card border-2 border-primary shadow-gold relative"
                                    : "bg-card/60 border border-border/60 hover:border-primary/40 hover:shadow-lg"
                            }`}
                        >
                            {service.highlight && (
                                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                                    <span className="px-3.5 py-1 rounded-full bg-gradient-gold text-primary-foreground text-xs font-bold shadow uppercase tracking-wide">
                                        Destaque
                                    </span>
                                </div>
                            )}

                            <div>
                                <div className="flex items-center justify-between mb-6">
                                    <div className="w-12 h-12 rounded-xl bg-primary/20 text-primary flex items-center justify-center">
                                        <Icon size={24} />
                                    </div>
                                    <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground bg-muted/40 px-2.5 py-1 rounded-md border border-border/30">
                                        {service.badge}
                                    </span>
                                </div>

                                <h3 className="font-display text-2xl font-bold text-foreground mb-3">
                                    {service.title}
                                </h3>

                                <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                                    {service.description}
                                </p>

                                <ul className="space-y-2.5 mb-8 border-t border-border/40 pt-4">
                                    {service.features.map((feat) => (
                                        <li
                                            key={feat}
                                            className="flex items-start gap-2.5 text-xs sm:text-sm text-foreground/90 font-medium"
                                        >
                                            <div className="w-4 h-4 rounded-full bg-primary/20 text-primary flex items-center justify-center shrink-0 mt-0.5">
                                                <Check
                                                    size={11}
                                                    className="stroke-[3]"
                                                />
                                            </div>
                                            <span>{feat}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <Button
                                variant={
                                    service.highlight ? "hero" : "gold-outline"
                                }
                                className="w-full gap-2"
                                asChild
                            >
                                <a
                                    href={getWhatsAppUrl(
                                        service.whatsappMessage,
                                    )}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`Falar no WhatsApp sobre ${service.title}`}
                                >
                                    <MessageCircle size={18} />
                                    <span>Falar no WhatsApp</span>
                                </a>
                            </Button>
                        </div>
                    );
                })}
            </div>
        </Section>
    );
};

export default ServicesSection;
