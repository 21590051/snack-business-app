"use client"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface CategoryFilterProps {
  onSelectCategory: (category: string) => void
  activeCategory: string
}

export function CategoryFilter({ onSelectCategory, activeCategory }: CategoryFilterProps) {
  const categories = [
    { name: "Todos", value: "todos" },
    { name: "Hot-cakes", value: "hotcakes" },
    { name: "Bebidas", value: "bebidas" },
    { name: "Hielos", value: "hielos" },
    { name: "Dulces", value: "dulces" },
  ]

  return (
    <div className="flex justify-center gap-2 p-4 bg-gray-50">
      {categories.map((category) => (
        <Button
          key={category.value}
          variant="outline"
          className={cn(
            "py-2 px-5 text-base font-medium rounded-full transition-colors",
            activeCategory === category.value
              ? "bg-yellow-400 hover:bg-yellow-500 text-black border-yellow-400"
              : "border-gray-300 text-gray-700 hover:bg-gray-100",
          )}
          onClick={() => onSelectCategory(category.value)}
        >
          {category.name}
        </Button>
      ))}
    </div>
  )
}
