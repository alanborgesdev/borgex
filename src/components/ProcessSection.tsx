// components/ProcessSection.tsx
import { MessageSquareText, FileCheck, Rocket } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { FeatureGrid } from "@/components/ui/feature-card";
import { SECTION_IDS } from "@/components/config/constants";

const ProcessSection = () => {
    const steps = [
        {
            icon: MessageSquareText,
            title: "Você me chama no WhatsApp",
            description:
                "A gente conversa sobre o seu negócio e onde dá pra ganhar mais cliente. Sem termo técnico.",
        },
        {
            icon: FileCheck,
            title: "Eu monto a proposta",
            description:
                "Mostro o que faz sentido pro seu momento e combino um valor especial pro primeiro trabalho.",
        },
        {
            icon: Rocket,
            title: "Entrego e acompanho",
            description:
                "Coloco no ar e fico por perto pra ajustar o que precisar. Você não fica sozinho depois.",
        },
    ];

    return (
        <Section
            id={SECTION_IDS.process}
            variant="secondary"
            badge="Como Funciona"
            title={
                <>
                    Simples, do primeiro contato até a{" "}
                    <span className="text-gradient-gold">entrega</span>
                </>
            }
            description="Um processo direto, transparente e sem burocracia para você focar no que importa: seu negócio."
        >
            <FeatureGrid features={steps} columns={3} variant="numbered" showConnectors={true} />
        </Section>
    );
};

export default ProcessSection;
