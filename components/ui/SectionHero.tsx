"use client"

export default function SectionHero() {
    return (
        <section className="w-full bg-muted/30 py-12 md:py-24 lg:py-32 xl:py-48">
            <div className="container-width flex flex-col items-center text-center">
                <div className="space-y-4 max-w-3xl">
                    <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
                        Cofres para guardar o que é <span className="text-primary">importante</span>.
                    </h1>
                    <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                        Segurança máxima para sua casa ou comércio com a melhor tecnologia do mercado.
                    </p>
                </div>
                <div className="mt-8 flex flex-col sm:flex-row gap-4 items-center">
                    <a
                        href="#"
                        className="inline-flex h-12 items-center justify-center rounded-md bg-[#25D366] px-8 text-sm font-medium text-white shadow transition-colors hover:bg-[#1ebe5d] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            fill="none"
                            viewBox="0 0 24 24"
                            className="mr-2 h-5 w-5"
                        >
                            <path
                                fill="currentColor"
                                d="M20.52 3.48A11.93 11.93 0 0 0 12 0C5.37 0 0 5.37 0 12c0 2.11.55 4.12 1.6 5.92L0 24l6.27-1.6A11.92 11.92 0 0 0 12 24c6.63 0 12-5.37 12-12 0-3.19-1.24-6.19-3.48-8.52ZM12 22c-1.83 0-3.61-.5-5.14-1.46l-.37-.22-3.73.95.99-3.63-.24-.38A9.93 9.93 0 0 1 2 12C2 6.48 6.48 2 12 2s10 4.48 10 10-4.48 10-10 10Zm5.16-7.13c-.28-.14-1.64-.81-1.9-.9-.26-.1-.45-.14-.64.14-.18.26-.73.9-.9 1.08-.17.18-.33.2-.61.07-.28-.14-1.18-.43-2.25-1.38-.83-.74-1.38-1.65-1.54-1.93-.16-.28-.02-.43.12-.56.13-.13.28-.33.42-.5.14-.17.18-.28.28-.46.1-.18.05-.35-.02-.5-.07-.14-.64-1.54-.88-2.12-.23-.55-.47-.48-.64-.49h-.55c-.18 0-.47.07-.72.35-.25.26-.95.93-.95 2.26s.97 2.63 1.11 2.81c.14.18 1.9 2.89 4.6 4.05 2.7 1.16 2.7.77 3.19.73.48-.04 1.64-.66 1.87-1.3.23-.64.23-1.19.16-1.3-.07-.11-.25-.18-.53-.32Z"
                            />
                        </svg>
                        Comprar pelo WhatsApp
                    </a>
                    <p className="text-sm text-muted-foreground">
                        Atendimento rápido e personalizado
                    </p>
                </div>
            </div>
        </section>
    )
}
