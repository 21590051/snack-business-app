"use client"

import type React from "react"
import { createContext, useState, useContext, useCallback, useMemo } from "react"
import type { Snack, CartItem, Topping } from "@/types/snack"

interface CartContextType {
  cartItems: CartItem[]
  addItem: (snack: Snack, selectedToppings?: Topping[], specialInstructions?: string) => void
  removeItem: (snackId: string, selectedToppingIds?: string[], specialInstructions?: string) => void
  clearCart: () => void
  cartTotal: number
  cartItemCount: number
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([])

  const addItem = useCallback((snack: Snack, selectedToppings: Topping[] = [], specialInstructions = "") => {
    setCartItems((prevItems) => {
      const toppingIds = selectedToppings
        .map((t) => t.id)
        .sort()
        .join(",")

      const existingItemIndex = prevItems.findIndex((item) => {
        const existingToppingIds =
          item.selectedToppings
            ?.map((t) => t.id)
            .sort()
            .join(",") || ""
        const existingInstructions = item.specialInstructions || ""
        return item.id === snack.id && existingToppingIds === toppingIds && existingInstructions === specialInstructions
      })

      if (existingItemIndex > -1) {
        const updatedItems = [...prevItems]
        updatedItems[existingItemIndex] = {
          ...updatedItems[existingItemIndex],
          quantity: updatedItems[existingItemIndex].quantity + 1,
        }
        return updatedItems
      } else {
        const itemPriceWithToppings = snack.price + selectedToppings.reduce((sum, t) => sum + t.price, 0)
        return [
          ...prevItems,
          { ...snack, quantity: 1, selectedToppings, specialInstructions, price: itemPriceWithToppings },
        ]
      }
    })
  }, [])

  const removeItem = useCallback((snackId: string, selectedToppingIds: string[] = [], specialInstructions = "") => {
    setCartItems((prevItems) => {
      const toppingIdsString = selectedToppingIds.sort().join(",")
      const existingItemIndex = prevItems.findIndex(
        (item) =>
          item.id === snackId &&
          (item.selectedToppings
            ?.map((t) => t.id)
            .sort()
            .join(",") || "") === toppingIdsString &&
          (item.specialInstructions || "") === specialInstructions,
      )

      if (existingItemIndex > -1) {
        const existingItem = prevItems[existingItemIndex]
        if (existingItem.quantity > 1) {
          const updatedItems = [...prevItems]
          updatedItems[existingItemIndex] = { ...existingItem, quantity: existingItem.quantity - 1 }
          return updatedItems
        } else {
          return prevItems.filter((_, index) => index !== existingItemIndex)
        }
      }
      return prevItems
    })
  }, [])

  const clearCart = useCallback(() => {
    setCartItems([])
  }, [])

  const cartTotal = useMemo(() => {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0)
  }, [cartItems])

  const cartItemCount = useMemo(() => {
    return cartItems.reduce((count, item) => count + item.quantity, 0)
  }, [cartItems])

  const value = useMemo(
    () => ({
      cartItems,
      addItem,
      removeItem,
      clearCart,
      cartTotal,
      cartItemCount,
    }),
    [cartItems, addItem, removeItem, clearCart, cartTotal, cartItemCount],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider")
  }
  return context
}
