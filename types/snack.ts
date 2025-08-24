export interface Topping {
  id: string
  name: string
  price: number
}

export interface Snack {
  id: string
  name: string
  description: string
  imageUrl: string
  price: number
  category: string
  isPopular?: boolean
  availableToppings?: Topping[]
}

export interface CartItem extends Snack {
  quantity: number
  selectedToppings?: Topping[]
  specialInstructions?: string
}
