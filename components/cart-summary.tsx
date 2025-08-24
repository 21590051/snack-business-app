"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { X } from "lucide-react"
import { useCart } from "@/context/cart-context"

interface CartSummaryProps {
  isOpen: boolean
  onClose: () => void
}

export function CartSummary({ isOpen, onClose }: CartSummaryProps) {
  const { cartItems, removeItem, clearCart, cartTotal, cartItemCount } = useCart()
  const whatsappNumber = "521234567890" // Reemplaza con el número real de Carranza's
  const [showConfirmation, setShowConfirmation] = useState(false)

  const generateWhatsAppMessage = () => {
    let message = "¡Hola! Me gustaría hacer el siguiente pedido en Carranza's Snacks:\n\n"
    cartItems.forEach((item) => {
      message += `${item.quantity}x ${item.name}`
      if (item.selectedToppings && item.selectedToppings.length > 0) {
        message += ` con ${item.selectedToppings.map((t) => t.name).join(", ")}`
      }
      if (item.specialInstructions && item.specialInstructions.trim() !== "") {
        message += ` (Notas: ${item.specialInstructions.trim()})`
      }
      message += ` - $${item.price.toFixed(2)} c/u\n`
    })
    message += `\nTotal: $${cartTotal.toFixed(2)}\n\n`
    message += "Mis datos son:\nNombre: [Tu Nombre]\nDirección: [Tu Dirección]\n\n"
    message += "Por favor, confirma mi pedido y los detalles de entrega. ¡Gracias!"
    return encodeURIComponent(message)
  }

  const handleSendOrder = () => {
    const whatsappLink = `https://wa.me/${whatsappNumber}?text=${generateWhatsAppMessage()}`
    window.open(whatsappLink, "_blank")
    setShowConfirmation(true)
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[400px] p-6">
        <DialogHeader className="flex flex-row items-center justify-between pb-2 border-b">
          <DialogTitle className="text-xl font-bold text-black">Tu Pedido ({cartItemCount} ítems)</DialogTitle>
          <Button variant="ghost" size="icon" onClick={clearCart} className="text-gray-500 hover:text-red-500">
            <X className="h-5 w-5" />
            <span className="sr-only">Vaciar Carrito</span>
          </Button>
        </DialogHeader>
        <div className="p-0 pt-4 max-h-64 overflow-y-auto">
          {cartItemCount === 0 ? (
            <p className="text-center text-gray-500 py-4">Tu carrito está vacío.</p>
          ) : (
            cartItems.map((item, index) => (
              <div
                key={`${item.id}-${index}`}
                className="flex items-center justify-between py-2 border-b last:border-b-0"
              >
                <div className="flex flex-col items-start gap-0 flex-grow pr-2">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-gray-800">{item.quantity}x</span>
                    <span className="text-gray-700">{item.name}</span>
                  </div>
                  {item.selectedToppings && item.selectedToppings.length > 0 && (
                    <span className="text-xs text-gray-500 ml-6">
                      con: {item.selectedToppings.map((t) => t.name).join(", ")}
                    </span>
                  )}
                  {item.specialInstructions && item.specialInstructions.trim() !== "" && (
                    <span className="text-xs text-gray-500 ml-6 italic">Notas: {item.specialInstructions.trim()}</span>
                  )}
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className="text-gray-900 font-medium">${(item.price * item.quantity).toFixed(2)}</span>
                  <Button
                    variant="ghost"
                    onClick={() =>
                      removeItem(
                        item.id,
                        item.selectedToppings?.map((t) => t.id),
                        item.specialInstructions,
                      )
                    }
                    className="h-6 w-6 p-0 flex items-center justify-center"
                  >
                    <X className="h-4 w-4 text-red-500" />
                    <span className="sr-only">Quitar uno</span>
                  </Button>
                </div>
              </div>
            ))
          )}
        </div>
        <DialogFooter className="flex flex-col gap-4 pt-4 border-t mt-4">
          <div className="flex justify-between items-center w-full">
            <span className="text-lg font-bold text-black">Total:</span>
            <span className="text-2xl font-bold text-green-600">${cartTotal.toFixed(2)}</span>
          </div>
          {showConfirmation ? (
            <div className="text-center text-green-600 font-semibold text-lg py-2">
              En breve nos ponemos en contacto contigo.
            </div>
          ) : (
            <Button
              className="max-w-[280px] mx-auto bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-full text-base"
              onClick={handleSendOrder}
            >
              Enviar Pedido por WhatsApp
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
