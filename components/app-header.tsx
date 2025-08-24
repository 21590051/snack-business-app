"use client"

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Clock, MessageCircleMore } from "lucide-react"
import { useCart } from "@/context/cart-context"

export function AppHeader() {
  const whatsappNumber = "521234567890" // Reemplaza con el número real de Carranza's
  const whatsappMessage = "Hola, me gustaría hacer un pedido de snacks."
  const { cartItemCount } = useCart()

  return (
    <header className="w-full py-4 px-4 md:px-6 bg-white shadow-sm sticky top-0 z-40">
      <div className="container mx-auto flex items-center justify-between flex-wrap gap-2">
        <Link className="flex items-center gap-2 text-lg font-semibold text-gray-800" href="/">
          <Image
            alt="Logo de Carranza's Snacks"
            src="/images/carranza-logo.png"
            width={50}
            height={40}
            className="rounded-lg"
          />
          <div className="flex flex-col">
            <span className="text-xl font-bold text-black">Carranza's Snacks</span>
            <span className="text-sm text-gray-600">Hot-cakes y snacks deliciosos</span>
          </div>
        </Link>
        <div className="flex flex-col items-end gap-2 md:flex-row md:items-center md:gap-4 text-sm md:text-base">
          <div className="flex items-center gap-1 text-gray-600 font-medium">
            <Clock className="w-4 h-4" />
            <span>9:00 AM - 8:00 PM</span>
          </div>
          <Link
            href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-full flex items-center gap-2">
              <MessageCircleMore className="w-5 h-5" />
              Pedir por WhatsApp ({cartItemCount})
            </Button>
          </Link>
        </div>
      </div>
    </header>
  )
}
