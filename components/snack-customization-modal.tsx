"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useCart } from "@/context/cart-context"
import type { Snack, Topping } from "@/types/snack"

interface SnackCustomizationModalProps {
  snack: Snack
  isOpen: boolean
  onClose: () => void
}

export function SnackCustomizationModal({ snack, isOpen, onClose }: SnackCustomizationModalProps) {
  const { addItem } = useCart()
  const [selectedToppings, setSelectedToppings] = useState<Topping[]>([])
  const [specialInstructions, setSpecialInstructions] = useState("")

  useState(() => {
    if (!isOpen) {
      setSelectedToppings([])
      setSpecialInstructions("")
    }
  })

  const handleToppingChange = (topping: Topping, checked: boolean) => {
    if (checked) {
      setSelectedToppings((prev) => [...prev, topping])
    } else {
      setSelectedToppings((prev) => prev.filter((t) => t.id !== topping.id))
    }
  }

  const handleAddToCart = () => {
    addItem(snack, selectedToppings, specialInstructions)
    onClose()
  }

  const currentPrice = snack.price + selectedToppings.reduce((sum, t) => sum + t.price, 0)

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px] p-6">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-black">{snack.name}</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          {snack.availableToppings && snack.availableToppings.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-black">Selecciona tus Toppings:</h3>
              {snack.availableToppings.map((topping) => (
                <div key={topping.id} className="flex items-center space-x-2">
                  <Checkbox
                    id={`topping-${topping.id}`}
                    checked={selectedToppings.some((t) => t.id === topping.id)}
                    onCheckedChange={(checked) => handleToppingChange(topping, checked as boolean)}
                  />
                  <Label htmlFor={`topping-${topping.id}`} className="flex-1 flex justify-between items-center">
                    <span>{topping.name}</span>
                    <span className="font-medium">${topping.price.toFixed(2)}</span>
                  </Label>
                </div>
              ))}
            </div>
          )}
          <div className="space-y-2">
            <Label htmlFor="special-instructions" className="text-lg font-semibold text-black">
              Instrucciones Especiales (opcional)
            </Label>
            <Textarea
              id="special-instructions"
              placeholder="Ej. 'sin lechera', 'frutas aparte', 'extra dulce'"
              value={specialInstructions}
              onChange={(e) => setSpecialInstructions(e.target.value)}
              className="min-h-[80px]"
            />
          </div>
        </div>
        <DialogFooter className="flex flex-col sm:flex-row sm:justify-between sm:items-center pt-4 border-t">
          <div className="text-xl font-bold text-gray-900 mb-2 sm:mb-0">Total: ${currentPrice.toFixed(2)}</div>
          <Button
            className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-2 px-4 rounded-full"
            onClick={handleAddToCart}
          >
            Añadir al Carrito
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
