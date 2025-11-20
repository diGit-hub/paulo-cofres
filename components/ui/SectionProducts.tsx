"use client"

import { useState, useEffect, useRef } from "react"

import CardProduct from "@/components/ui/CardProduct"
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import { FreeMode, Autoplay, Navigation } from "swiper/modules"

export default function SectionProducts() {
    const products = [
        {
            id: 1,
            name: "Cofre Doméstico",
            description: "• Trava eletrônica\n• Aço reforçado",
            price: "R$ 1.200",
            image: "/cofre.png",
        },
        {
            id: 2,
            name: "Cofre Comercial",
            description: "• Alta capacidade\n• Sistema biométrico",
            price: "R$ 2.400",
            image: "/cofre.png",
        },
        {
            id: 3,
            name: "Cofre Digital",
            description: "• Senha configurável\n• Estrutura maciça",
            price: "R$ 1.800",
            image: "/cofre.png",
        },
        {
            id: 4,
            name: "Cofre Residencial",
            description: "• Proteção anti-fogo\n• Chave mecânica",
            price: "R$ 1.500",
            image: "/cofre.png",
        },
        {
            id: 5,
            name: "Cofre Empresarial",
            description: "• Capacidade expandida\n• Alarme integrado",
            price: "R$ 3.200",
            image: "/cofre.png",
        },
        {
            id: 6,
            name: "Cofre Inteligente",
            description: "• Conexão Wi-Fi\n• App de controle",
            price: "R$ 2.800",
            image: "/cofre.png",
        },
    ]

    const [isCarousel, setIsCarousel] = useState(false)
    const [displayProducts, setDisplayProducts] = useState(products)
    const containerRef = useRef<HTMLDivElement>(null)
    const swiperRef = useRef<any>(null)
    const autoplayTimeoutRef = useRef<NodeJS.Timeout | null>(null)

    useEffect(() => {
        if (!containerRef.current) return

        const observer = new ResizeObserver((entries) => {
            const containerWidth = entries[0].contentRect.width

            // Calculate card width based on current container width (responsive)
            // We need to match the breakpoints defined in CSS/Swiper
            let cardWidth = 280
            let gap = 16

            if (window.innerWidth >= 640) {
                cardWidth = 300
                gap = 20
            }
            if (window.innerWidth >= 1024) {
                gap = 24
            }

            const totalSingleSetWidth = products.length * (cardWidth + gap) - gap
            const shouldBeCarousel = totalSingleSetWidth > containerWidth

            setIsCarousel(shouldBeCarousel)

            if (shouldBeCarousel) {
                // Ensure we have enough slides for a smooth loop (at least 2x container width or minimum count)
                // Swiper loop mode needs enough slides to fill the view + buffer
                let cloned = [...products]
                while (cloned.length * (cardWidth + gap) < containerWidth * 3 || cloned.length < 10) {
                    cloned = [...cloned, ...products]
                }
                setDisplayProducts(cloned)
            } else {
                setDisplayProducts(products)
            }
        })

        observer.observe(containerRef.current)
        return () => observer.disconnect()
    }, [products])

    const handleInteraction = () => {
        if (!swiperRef.current) return

        const swiper = swiperRef.current.swiper
        if (swiper.autoplay.running) {
            swiper.autoplay.stop()
        }

        if (autoplayTimeoutRef.current) {
            clearTimeout(autoplayTimeoutRef.current)
        }

        autoplayTimeoutRef.current = setTimeout(() => {
            if (swiper && !swiper.destroyed) {
                swiper.autoplay.start()
            }
        }, 5000)
    }

    return (
        <section id="modelos" className="w-full py-12 md:py-24 bg-muted/30">
            <div className="container-width flex flex-col items-center gap-4 mb-12 text-center">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                    Modelos Disponíveis
                </h2>
                <p className="text-muted-foreground max-w-[600px]">
                    Escolha o cofre ideal para sua necessidade. Temos opções para residências, comércios e empresas.
                </p>
            </div>

            <div ref={containerRef} className="container-width mx-auto relative px-4 md:px-12">
                {!isCarousel ? (
                    <div className="flex flex-wrap justify-center gap-6">
                        {products.map((product) => (
                            <div key={product.id} className="w-full max-w-[280px] sm:max-w-[300px] h-[450px] py-1">
                                <CardProduct {...product} />
                            </div>
                        ))}
                    </div>
                ) : (
                    <>
                        <Swiper
                            ref={swiperRef}
                            modules={[FreeMode, Autoplay, Navigation]}
                            navigation={{
                                nextEl: '.swiper-button-next-custom',
                                prevEl: '.swiper-button-prev-custom',
                            }}
                            slidesPerView="auto"
                            spaceBetween={16}
                            loop={true}
                            freeMode={{
                                enabled: true,
                                sticky: false,
                                momentum: true,
                                momentumRatio: 0.5,
                                momentumVelocityRatio: 0.5
                            }}
                            autoplay={{
                                delay: 0,
                                disableOnInteraction: false,
                                pauseOnMouseEnter: false,
                            }}
                            speed={5000}
                            centeredSlides={false}
                            className="w-full"
                            onTouchStart={handleInteraction}
                            onClick={handleInteraction}
                            breakpoints={{
                                640: {
                                    spaceBetween: 20,
                                },
                                1024: {
                                    spaceBetween: 24,
                                },
                            }}
                        >
                            {displayProducts.map((product, index) => (
                                <SwiperSlide key={`${product.id}-${index}`} className="!w-auto max-w-[280px] sm:max-w-[300px] !h-[450px]">
                                    <div className="h-full py-1" onMouseEnter={handleInteraction}>
                                        <CardProduct {...product} />
                                    </div>
                                </SwiperSlide>
                            ))}
                        </Swiper>

                        {/* Custom Navigation Buttons */}
                        <button className="swiper-button-prev-custom absolute left-0 top-1/2 -translate-y-1/2 z-10 p-2 bg-white/80 hover:bg-white rounded-full shadow-md transition-all disabled:opacity-50 hidden md:block text-primary" onClick={handleInteraction}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6" /></svg>
                        </button>
                        <button className="swiper-button-next-custom absolute right-0 top-1/2 -translate-y-1/2 z-10 p-2 bg-white/80 hover:bg-white rounded-full shadow-md transition-all disabled:opacity-50 hidden md:block text-primary" onClick={handleInteraction}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6" /></svg>
                        </button>
                    </>
                )}
            </div>
        </section>
    )
}
