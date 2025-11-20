"use client"

import { Star } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export default function SectionTestimonials() {
    const testimonials = [
        {
            id: 1,
            name: "Dona Maria",
            role: "Aposentada",
            content: "Muito fácil de usar. O rapaz explicou tudo direitinho e agora me sinto muito mais segura em casa.",
            rating: 5,
        },
        {
            id: 2,
            name: "Sr. Antônio",
            role: "Comerciante",
            content: "Comprei para minha loja. O cofre é muito forte e o atendimento foi excelente. Recomendo!",
            rating: 5,
        },
        {
            id: 3,
            name: "Ana Paula",
            role: "Dona de Casa",
            content: "Adorei o cofre digital. Não preciso ficar guardando chave e é muito simples de colocar a senha.",
            rating: 5,
        },
    ]

    return (
        <section id="depoimentos" className="w-full py-16 md:py-24 bg-white">
            <div className="container-width px-4 md:px-6">
                <div className="flex flex-col items-center gap-4 mb-12 text-center">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-foreground">
                        O que nossos clientes dizem
                    </h2>
                    <p className="text-muted-foreground max-w-[600px] text-lg">
                        Veja a opinião de quem já comprou e aprovou nossos cofres.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial) => (
                        <Card key={testimonial.id} className="h-full border-border/50 shadow-sm hover:shadow-md transition-shadow duration-300">
                            <CardContent className="px-6 py-4 flex flex-col gap-3 h-full">
                                <div className="flex gap-1">
                                    {[...Array(testimonial.rating)].map((_, i) => (
                                        <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                                    ))}
                                </div>
                                <p className="text-base italic text-muted-foreground flex-1 leading-relaxed">
                                    "{testimonial.content}"
                                </p>
                                <div className="mt-auto pt-2 border-t border-border/50">
                                    <div className="flex items-center gap-3">
                                        <div className="h-9 w-9 rounded-full bg-gradient-to-br from-primary/80 to-primary flex items-center justify-center text-white font-semibold text-xs flex-shrink-0">
                                            {testimonial.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                                        </div>
                                        <div>
                                            <p className="font-bold text-foreground text-sm">{testimonial.name}</p>
                                            <p className="text-xs text-muted-foreground font-medium">{testimonial.role}</p>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    )
}
