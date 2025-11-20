import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

// Importa Inter com suporte completo
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Paulo Cofres",
  description: "Landing page de cofres digitais e de aço",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt">
      <body className="font-sans antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  )
}
