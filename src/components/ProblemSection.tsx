// components/ProblemSection.tsx
import { XCircle, CheckCircle2, AlertTriangle, Sparkles } from "lucide-react";
import { SECTION_IDS } from "@/components/config/constants";
import { Section } from "@/components/layout/Section";

const ProblemSection = () => {
    const problems = [
        "Não tem clareza se seu site gera demanda de clientes pro negócio.",
        "Mensagem no WhatsApp fica horas sem resposta e a venda esfria.",
        "Agenda, cadastro e pedido tudo no caderno ou espalhado em vários grupos e planilhas.",
    ];

    const solutions = [
        "Uma página que gera demanda e vendas pro negócio.",
        "Um agente que responde na hora, dia e noite, e não deixa venda escapar.",
        "Um sistema simples pra organizar agenda, clientes e pedidos num lugar só.",
    ];

    return (
        <Section
            id={SECTION_IDS.problem}
            variant="secondary"
            badge="O Problema"
            title={
                <>
                    Você reconhece alguma dessas{" "}
                    <span className="text-gradient-gold">situações</span>?
                </>
            }
            description="Quase todo negócio perde cliente pelo mesmo motivo: a parte técnica trava. É exatamente aí que eu entro."
        >
            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                {/* Card: Sem Estrutura (Antes) */}
                <div className="rounded-2xl p-6 sm:p-8 bg-red-950/10 border-2 border-red-500/30 hover:border-red-500/50 transition-all duration-300 flex flex-col relative overflow-hidden shadow-lg">
                    <div className="flex items-center gap-3 mb-6 pb-4 border-b border-red-500/20">
                        <div className="w-10 h-10 rounded-xl bg-red-500/20 text-red-400 flex items-center justify-center shrink-0">
                            <XCircle size={22} className="stroke-[2.5]" />
                        </div>
                        <div>
                            <span className="text-xs uppercase font-bold tracking-wider text-red-400/80">
                                Cenário Atual
                            </span>
                            <h3 className="font-display text-xl font-bold text-red-200">
                                Hoje, sem estrutura
                            </h3>
                        </div>
                    </div>

                    <ul className="space-y-4 flex-1">
                        {problems.map((problem, idx) => (
                            <li key={idx} className="flex items-start gap-3 text-sm sm:text-base text-muted-foreground">
                                <div className="w-5 h-5 rounded-full bg-red-500/10 text-red-400 flex items-center justify-center shrink-0 mt-0.5">
                                    <XCircle size={14} className="stroke-[2.5]" />
                                </div>
                                <span>{problem}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Card: Comigo (Depois) */}
                <div className="rounded-2xl p-6 sm:p-8 bg-emerald-950/15 border-2 border-emerald-500/40 hover:border-emerald-500/70 transition-all duration-300 flex flex-col relative overflow-hidden shadow-xl shadow-emerald-950/20 hover:-translate-y-1">
                    <div className="flex items-center gap-3 mb-6 pb-4 border-b border-emerald-500/20">
                        <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                            <CheckCircle2 size={22} className="stroke-[2.5]" />
                        </div>
                        <div>
                            <span className="text-xs uppercase font-bold tracking-wider text-emerald-400/80">
                                Transformação Digital
                            </span>
                            <h3 className="font-display text-xl font-bold text-emerald-200">
                                Depois, comigo
                            </h3>
                        </div>
                    </div>

                    <ul className="space-y-4 flex-1">
                        {solutions.map((solution, idx) => (
                            <li key={idx} className="flex items-start gap-3 text-sm sm:text-base text-foreground font-medium">
                                <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                                    <CheckCircle2 size={14} className="stroke-[2.5]" />
                                </div>
                                <span>{solution}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </Section>
    );
};

export default ProblemSection;
