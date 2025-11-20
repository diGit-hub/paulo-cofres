"use client"

export default function Footer() {
    return (
        <footer className="bg-muted/50 py-12 md:py-16 mt-auto">
            <div className="container-width flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
                <div className="flex items-center gap-2">
                    <img src="/logo.svg" alt="Paulo Cofres" className="h-8 w-auto opacity-80 grayscale" />
                </div>
                <p className="text-base text-muted-foreground">
                    © 2025 Paulo Cofres. Todos os direitos reservados.
                </p>
            </div>
        </footer>
    )
}