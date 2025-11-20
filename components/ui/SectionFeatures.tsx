"use client"

import { Truck, ShieldCheck, Lock, Phone } from "lucide-react"

export default function SectionFeatures() {
    const features = [
        {
            icon: Truck,
            title: "Entrega Rápida",
            description: "Entregamos em toda a região com agilidade e segurança.",
        },
        {
            icon: ShieldCheck,
            title: "Garantia Total",
            description: "Todos os nossos produtos possuem garantia contra defeitos.",
        },
        {
            icon: Lock,
            title: "Segurança Máxima",
            description: "Cofres construídos com materiais de alta resistência.",
        },
        {
            icon: Phone,
            title: "Suporte Fácil",
            description: "Atendimento simples e direto pelo WhatsApp.",
        },
    ]

    return (
        <section id="diferenciais" className="w-full py-16 md:py-24 bg-white">
            <div className="container-width px-4 md:px-6">
                <div className="flex flex-col items-center gap-4 mb-12 text-center">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-foreground">
                        Por que escolher a Paulo Cofres?
                    </h2>
                    <p className="text-muted-foreground max-w-[600px] text-lg">
                        Compromisso com a sua segurança e satisfação.
                    </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, index) => (
                        <div key={index} className="flex flex-col items-center text-center gap-4 p-4 rounded-lg bg-background shadow-sm">
                            <div className="p-3 rounded-full bg-primary/10">
                                <feature.icon className="h-8 w-8 text-primary" />
                            </div>
                            <h3 className="text-xl font-bold">{feature.title}</h3>
                            <p className="text-muted-foreground">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
