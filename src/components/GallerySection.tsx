import { SECTION_IDS } from "@/components/config/constants";
import { Section } from "@/components/layout/Section";
import type { GalleryModel } from "@/components/types";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { ExternalLink, MessageCircle } from "lucide-react";

import modelBarber from "@/assets/model-barber.webp";
import modelBeauty from "@/assets/model-beauty.webp";
import modelDental from "@/assets/model-dental.webp";

const GallerySection = () => {
    // 1. Dados organizados corretamente
    const items: Array<GalleryModel & { category: string; tags: string[] }> = [
        {
            image: modelBarber,
            title: "BarberPro",
            plan: "Plano Básico",
            description:
                "Barbearia moderna, rápida e prática, focada em agendamentos e conversão.",
            style: "dark",
            url: "https://model-barbershop.vercel.app/",
            category: "Modelo",
            tags: ["barbearia", "agendamento"],
        },
        {
            image: modelBeauty,
            title: "Brow Designer",
            plan: "Plano Standard",
            description:
                "Estúdio de sobrancelhas com design personalizado e seções que destacam serviços.",
            style: "feminine",
            url: "https://model-brow-designer.vercel.app/",
            category: "Modelo",
            tags: ["beleza", "estética"],
        },
        {
            image: modelDental,
            title: "Clínica Estética Dental",
            plan: "Plano Premium",
            description:
                "Clínica profissional com estrutura completa, visual premium e foco em autoridade.",
            style: "professional",
            url: "https://model-cosmetic-dentistry.vercel.app/",
            category: "Modelo",
            tags: ["saúde", "odontologia"],
        },
    ];

    return (
        <Section
            id={SECTION_IDS.models}
            badge="Portfólio"
            title={<span className="text-gradient-gold">Projetos</span>}
            description="Uma seleção de modelos de alta conversão que mostram o tipo de trabalho que posso criar para o seu negócio"
        >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                {items.map((item) => (
                    <article
                        key={item.title}
                        className="group flex flex-col overflow-hidden rounded-xl bg-card border border-border/50 hover:border-primary/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-gold"
                    >
                        {/* Imagem */}
                        <div className="relative aspect-video overflow-hidden">
                            <img
                                src={item.image}
                                alt={item.title}
                                loading="lazy"
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute top-3 left-3 z-10">
                                <Badge
                                    variant={item.category === "Projeto Real" ? "default" : "secondary"}
                                    className={
                                        item.category === "Projeto Real"
                                            ? "shadow-gold/30 font-semibold"
                                            : "bg-background/80 backdrop-blur-md border border-border/60 text-foreground font-semibold"
                                    }
                                >
                                    {item.category}
                                </Badge>
                            </div>
                        </div>

                        {/* Conteúdo */}
                        <div className="p-6 flex flex-col flex-1">
                            <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                                {item.title}
                            </h3>

                            <p className="text-sm text-muted-foreground mb-6 line-clamp-2">
                                {item.description}
                            </p>

                            {/* Rodapé do Card: Tags e Link separados verticalmente */}
                            <div className="mt-auto flex flex-col gap-4">
                                <div className="flex flex-wrap gap-2">
                                    {item.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="text-[10px] uppercase tracking-wider text-muted-foreground/70 bg-muted/5 border border-border/40 px-2 py-0.5 rounded"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                <a
                                    href={item.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2 text-primary text-sm font-medium hover:brightness-125 transition-all w-fit"
                                >
                                    <ExternalLink size={14} />
                                    <span>Ver detalhes do projeto</span>
                                </a>
                            </div>
                        </div>
                    </article>
                ))}
            </div>

            {/* CTA Final */}
            <div className="mt-16 flex justify-center text-center">
                <div className="max-w-xl p-8 rounded-2xl border border-border/50 bg-card/40 backdrop-blur-sm">
                    <h3 className="font-display text-2xl font-bold mb-4">
                        Gostou do que viu?
                    </h3>
                    <p className="text-muted-foreground mb-6">
                        Posso criar algo exclusivo para sua marca.
                    </p>
                    <Button variant="whatsapp" size="lg" asChild>
                        <a
                            href={getWhatsAppUrl()}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="gap-2"
                        >
                            <MessageCircle size={18} />
                            Falar no WhatsApp
                        </a>
                    </Button>
                </div>
            </div>
        </Section>
    );
};

export default GallerySection;
