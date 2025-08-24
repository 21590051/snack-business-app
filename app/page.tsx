"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { AppHeader } from "@/components/app-header"
import { CategoryFilter } from "@/components/category-filter"
import { SnackCard } from "@/components/snack-card"
import { Phone, Clock, MapPin } from "lucide-react"
import { CartFloatingButton } from "@/components/cart-floating-button"
import type { Snack } from "@/types/snack"

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState("todos")

  const allSnacks: Snack[] = [
    {
      id: "hotcakes-mini",
      name: "Mini Hot Cakes",
      description: "Deliciosos mini hot cakes esponjosos, perfectos para personalizar con tus toppings favoritos.",
      imageUrl: "/images/hotcakes-menu.png",
      price: 34,
      category: "hotcakes",
      isPopular: true,
      availableToppings: [
        { id: "fresa", name: "Fresa", price: 5 },
        { id: "platano", name: "Plátano", price: 4 },
        { id: "chispas", name: "Chispas de Chocolate", price: 3 },
        { id: "chochitos", name: "Chochitos", price: 3 },
        { id: "nuez", name: "Nuez", price: 6 },
        { id: "lechera", name: "Lechera", price: 4 },
        { id: "miel", name: "Miel", price: 4 },
      ],
    },
    {
      id: "frappes",
      name: "Frappes",
      description: "Refrescantes frappes preparados al momento con ingredientes de calidad.",
      imageUrl: "/frappe-bebida-fria.png",
      price: 42,
      category: "bebidas",
      isPopular: true,
      availableToppings: [
        { id: "crema", name: "Crema Batida", price: 5 },
        { id: "caramelo", name: "Jarabe de Caramelo", price: 4 },
        { id: "chocolate-extra", name: "Chocolate Extra", price: 6 },
      ],
    },
    {
      id: "gomiboing",
      name: "Gomiboing",
      description: "Deliciosos dulces gomiboing, perfectos para cualquier momento del día.",
      imageUrl: "/dulces-gomitas-colores.png",
      price: 28,
      category: "dulces",
    },
    {
      id: "hielos-5kg",
      name: "Hielos 5 kg",
      description: "Bolsa de hielos de 5 kg, perfecta para fiestas y eventos.",
      imageUrl: "/bolsa-hielos-5kg.png",
      price: 30,
      category: "hielos",
    },
    {
      id: "hielos-3kg",
      name: "Hielos 3 kg",
      description: "Bolsa de hielos de 3 kg, ideal para uso doméstico.",
      imageUrl: "/bolsa-hielos-3kg.png",
      price: 20,
      category: "hielos",
    },
    {
      id: "agua-botella",
      name: "Botella de Agua",
      description: "Agua purificada en botella, refrescante y de calidad.",
      imageUrl: "/botella-agua-purificada.png",
      price: 7,
      category: "bebidas",
    },
  ]

  const filteredSnacks =
    activeCategory === "todos" ? allSnacks : allSnacks.filter((snack) => snack.category === activeCategory)

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <AppHeader />
      <main className="flex-1">
        <section className="w-full py-8 md:py-12 lg:py-16 bg-gradient-to-r from-yellow-400 to-yellow-500 text-black">
          {/* Cambié py-12 md:py-24 lg:py-32 a py-8 md:py-12 lg:py-16 para hacerlo menos alto */}
          <div className="container mx-auto px-4 md:px-6 text-center">
            <div className="max-w-4xl mx-auto">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight mb-3">
                {/* Reduje los tamaños de texto: text-4xl md:text-5xl lg:text-6xl a text-3xl md:text-4xl lg:text-5xl */}
                Carranza's Snacks
              </h1>
              <p className="text-base md:text-lg mb-6 text-black">Hot-cakes frescos y snacks deliciosos</p>
              {/* Cambié text-lg md:text-xl mb-8 a text-base md:text-lg mb-6 */}
              <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 text-sm md:text-base font-medium">
                {/* Reduje gap-4 sm:gap-6 a gap-3 sm:gap-4 y text-lg md:text-xl a text-sm md:text-base */}
                <div className="flex items-center justify-center gap-2">
                  <Phone className="w-5 h-5 text-black" />
                  {/* Reduje w-6 h-6 a w-5 h-5 */}
                  <span>+52 123 456 7890</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <Clock className="w-5 h-5 text-black" />
                  <span>Entrega rápida</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <MapPin className="w-5 h-5 text-black" />
                  <span>Servicio local</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <CategoryFilter onSelectCategory={setActiveCategory} activeCategory={activeCategory} />

        <section className="w-full py-8 md:py-12 lg:py-16 bg-gray-50">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {filteredSnacks.map((snack) => (
                <SnackCard key={snack.id} snack={snack} isPopular={snack.isPopular} />
              ))}
            </div>
            <div className="text-center mt-12">
              <p className="text-lg text-gray-700 mb-4">¿Quieres algo especial o tienes alguna duda?</p>
              <Link
                href="https://wa.me/521234567890?text=Hola,%20me%20gustar%C3%ADa%20hacer%20una%20consulta%20sobre%20sus%20productos."
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-full text-lg shadow-md">
                  ¡Contáctanos por WhatsApp!
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <footer className="w-full py-8 px-4 md:px-6 bg-black text-yellow-400 text-center">
        <div className="container mx-auto">
          <p>&copy; {new Date().getFullYear()} Carranza's Snacks. Todos los derechos reservados.</p>
          <nav className="flex justify-center gap-6 mt-4">
            <Link className="text-yellow-300 hover:text-yellow-400" href="/contact">
              Contacto
            </Link>
            <Link
              className="text-yellow-300 hover:text-yellow-400"
              href="https://wa.me/521234567890"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </Link>
          </nav>
        </div>
      </footer>
      <WhatsAppButton />
      <CartFloatingButton />
    </div>
  )
}
