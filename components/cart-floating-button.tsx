"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { ShoppingCart } from "lucide-react"
import { useCart } from "@/context/cart-context"
import { CartSummary } from "./cart-summary"

export function CartFloatingButton() {
  const { cartItemCount, cartTotal } = useCart()
  const [isCartSummaryOpen, setIsCartSummaryOpen] = useState(false)

  if (cartItemCount === 0) {
    return null
  }

  return (
    <>
      <Button
        className="fixed bottom-6 left-6 rounded-full w-16 h-16 flex items-center justify-center shadow-lg bg-yellow-400 hover:bg-yellow-500 transition-colors z-50"
        onClick={() => setIsCartSummaryOpen(true)}
        aria-label={`Ver carrito: ${cartItemCount} ítems, total $${cartTotal.toFixed(2)}`}
      >
        <ShoppingCart className="w-8 h-8 text-black" />
        {cartItemCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
            {cartItemCount}
          </span>
        )}
      </Button>
      <CartSummary isOpen={isCartSummaryOpen} onClose={() => setIsCartSummaryOpen(false)} />
    </>
  )
}
