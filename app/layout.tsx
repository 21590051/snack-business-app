import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { CartProvider } from "@/context/cart-context" // Import CartProvider

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "SnackTime",
  description: "Snacks frescos y deliciosos",
  manifest: "/manifest.ts", // Link to your PWA manifest
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className={inter.className}>
        <CartProvider>
          {" "}
          {/* Wrap children with CartProvider */}
          {children}
        </CartProvider>
      </body>
    </html>
  )
}
