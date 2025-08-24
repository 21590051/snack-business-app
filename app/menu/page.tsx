"use client" // This page needs to be a client component to use useState for filtering

import { Button } from "@/components/ui/button"

import { useState } from "react"
import { SnackCard } from "@/components/snack-card"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { AppHeader } from "@/components/app-header" // Import the new header component
import { CategoryFilter } from "@/components/category-filter" // Import the new filter component
import { CartFloatingButton } from "@/components/cart-floating-button" // Import CartFloatingButton
import Link from "next/link"
import type { Snack } from "@/types/snack" // Import Snack type

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState("todos")

  const allSnacks: Snack[] = [
    {
      id: "mix-energetico",
      name: "Mix Energético",
      description: "Una mezcla perfecta de frutos secos, semillas y chocolate amargo.",
      imageUrl: "/placeholder.svg?height=200&width=300",
      price: 5.99,
      category: "dulce",
      isPopular: true,
      availableToppings: [
        { id: "chispas-chocolate", name: "Chispas de Chocolate", price: 0.5 },
        { id: "nueces", name: "Nueces", price: 0.75 },
        { id: "arandanos", name: "Arándanos Deshidratados", price: 0.6 },
      ],
    },
    {
      id: "chips-vegetales",
      name: "Chips de Vegetales",
      description: "Crujientes chips de camote, betabel y zanahoria, horneados a la perfección.",
      imageUrl: "/placeholder.svg?height=200&width=300",
      price: 4.5,
      category: "salado",
      availableToppings: [
        { id: "salsa-picante", name: "Salsa Picante", price: 0.25 },
        { id: "aderezo-queso", name: "Aderezo de Queso", price: 0.5 },
      ],
    },
    {
      id: "hotcakes",
      name: "Hotcakes Clásicos",
      description: "Deliciosos hotcakes esponjosos, listos para personalizar.",
      imageUrl: "/placeholder.svg?height=200&width=300",
      price: 7.0,
      category: "dulce",
      availableToppings: [
        { id: "fresas", name: "Fresas", price: 1.5 },
        { id: "platano", name: "Plátano", price: 1.0 },
        { id: "lechera", name: "Lechera", price: 0.75 },
        { id: "chocolate", name: "Sirope de Chocolate", price: 0.8 },
        { id: "miel", name: "Miel de Maple", price: 0.9 },
      ],
    },
    {
      id: "palomitas-gourmet",
      name: "Palomitas Gourmet",
      description: "Palomitas de maíz con un toque de caramelo salado y nueces.",
      imageUrl: "/placeholder.svg?height=200&width=300",
      price: 4.2,
      category: "salado",
    },
    {
      id: "bites-proteina",
      name: "Bites de Proteína",
      description: "Pequeños bocados ricos en proteína con mantequilla de maní y cacao.",
      imageUrl: "/placeholder.svg?height=200&width=300",
      price: 6.5,
      category: "dulce",
    },
    {
      id: "fruta-deshidratada",
      name: "Fruta Deshidratada Mix",
      description: "Una selección de mango, piña y manzana deshidratada, sin azúcares añadidos.",
      imageUrl: "/placeholder.svg?height=200&width=300",
      price: 5.0,
      category: "dulce",
    },
    {
      id: "agua-mineral",
      name: "Agua Mineral",
      description: "Agua mineral refrescante, perfecta para acompañar tu snack.",
      imageUrl: "/placeholder.svg?height=200&width=300",
      price: 1.5,
      category: "bebidas",
    },
    {
      id: "jugo-natural",
      name: "Jugo Natural",
      description: "Jugo de naranja 100% natural, sin conservantes.",
      imageUrl: "/placeholder.svg?height=200&width=300",
      price: 2.8,
      category: "bebidas",
    },
  ]

  const filteredSnacks =
    activeCategory === "todos" ? allSnacks : allSnacks.filter((snack) => snack.category === activeCategory)

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 pb-20">
      {" "}
      {/* Added pb-20 for bottom padding for filter */}
      <AppHeader /> {/* Use the new AppHeader component */}
      <main className="flex-1 py-12 md:py-16 lg:py-20">
        <div className="container mx-auto px-4 md:px-6">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-12 text-gray-800">Nuestro Menú de Snacks</h1>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredSnacks.map((snack, index) => (
              <SnackCard
                key={index}
                snack={snack} // Pass the whole snack object
              />
            ))}
          </div>
          <div className="text-center mt-12">
            <p className="text-lg text-gray-700 mb-4">¿No encuentras lo que buscas o quieres algo especial?</p>
            <Link
              href="https://wa.me/521234567890?text=Hola,%20me%20gustar%C3%ADa%20personalizar%20un%20pedido%20de%20snacks."
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-full text-lg shadow-md">
                ¡Pide tu snack personalizado por WhatsApp!
              </Button>
            </Link>
          </div>
        </div>
      </main>
      <footer className="w-full py-8 px-4 md:px-6 bg-gray-800 text-white text-center">
        <div className="container mx-auto">
          <p>&copy; {new Date().getFullYear()} Snackify. Todos los derechos reservados.</p>
          <nav className="flex justify-center gap-6 mt-4">
            <Link className="text-gray-400 hover:text-white" href="/menu">
              Menú
            </Link>
            <Link className="text-gray-400 hover:text-white" href="/contact">
              Contacto
            </Link>
            <Link
              className="text-gray-400 hover:text-white"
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
      <CategoryFilter onSelectCategory={setActiveCategory} activeCategory={activeCategory} />
      <CartFloatingButton /> {/* Render the CartFloatingButton component */}
    </div>
  )
}
