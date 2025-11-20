"use client"

import { useState, useEffect, useRef } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "./button"

export default function CustomHeader() {
    const [menuOpen, setMenuOpen] = useState(false)
    const menuRef = useRef<HTMLDivElement>(null)
    const buttonRef = useRef<HTMLButtonElement>(null)

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (
                menuRef.current &&
                buttonRef.current &&
                !menuRef.current.contains(event.target as Node) &&
                !buttonRef.current.contains(event.target as Node)
            ) {
                setMenuOpen(false)
            }
        }

        if (menuOpen) {
            document.addEventListener('mousedown', handleClickOutside)
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside)
        }
    }, [menuOpen])

    return (
        <header className="sticky top-0 z-50 w-full bg-muted/50 backdrop-blur-md border-b border-border/30 transition-all">
            <div className="container-width flex h-20 items-center justify-between px-6 md:px-8">
                {/* Logo */}
                <div className="flex items-center gap-2">
                    <img src="/logo.svg" alt="Paulo Cofres" className="h-8 w-auto" />
                </div>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center gap-6">
                    <a href="#modelos" className="text-sm font-medium transition-colors hover:text-primary">
                        Modelos
                    </a>
                    <a href="#diferenciais" className="text-sm font-medium transition-colors hover:text-primary">
                        Vantagens
                    </a>
                    <a href="#depoimentos" className="text-sm font-medium transition-colors hover:text-primary">
                        Depoimentos
                    </a>
                </nav>

                {/* Mobile Menu Button */}
                <button
                    ref={buttonRef}
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="md:hidden p-2 text-muted-foreground hover:text-foreground"
                    aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
                >
                    {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                </button>

                {/* Mobile Menu */}
                {menuOpen && (
                    <div
                        ref={menuRef}
                        className="absolute top-20 left-0 right-0 border-b bg-background/95 backdrop-blur-md p-4 shadow-lg md:hidden flex flex-col gap-4 animate-in slide-in-from-top-5"
                    >
                        <a
                            href="#modelos"
                            className="text-sm font-medium transition-colors hover:text-primary p-2"
                            onClick={() => setMenuOpen(false)}
                        >
                            Modelos
                        </a>
                        <a
                            href="#diferenciais"
                            className="text-sm font-medium transition-colors hover:text-primary p-2"
                            onClick={() => setMenuOpen(false)}
                        >
                            Vantagens
                        </a>
                        <a
                            href="#depoimentos"
                            className="text-sm font-medium transition-colors hover:text-primary p-2"
                            onClick={() => setMenuOpen(false)}
                        >
                            Depoimentos
                        </a>
                    </div>
                )}
            </div>
        </header>
    )
}
