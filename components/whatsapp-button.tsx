import Link from "next/link"
import { Button } from "@/components/ui/button"
import { MessageCircleMore } from "lucide-react"

export function WhatsAppButton() {
  const whatsappNumber = "521234567890" // Reemplaza con tu número de WhatsApp
  const whatsappMessage = "Hola, me gustaría hacer un pedido de snacks."

  return (
    <Link
      href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50"
    >
      <Button className="rounded-full w-16 h-16 flex items-center justify-center shadow-lg bg-green-500 hover:bg-green-600 transition-colors">
        <MessageCircleMore className="w-8 h-8 text-white" />
        <span className="sr-only">Contactar por WhatsApp</span>
      </Button>
    </Link>
  )
}
