"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import type { Snack } from "@/types/snack"
import { SnackCustomizationModal } from "./snack-customization-modal"

interface SnackCardProps {
  snack: Snack
  isPopular?: boolean
}

export function SnackCard({ snack, isPopular }: SnackCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleButtonClick = () => {
    setIsModalOpen(true)
  }

  return (
    <>
      <Card className="w-full max-w-sm bg-white shadow-lg rounded-lg overflow-hidden relative">
        {isPopular && (
          <div className="absolute top-2 left-2 bg-yellow-400 text-black text-xs font-bold px-2 py-1 rounded-md z-10">
            Popular
          </div>
        )}
        <Image
          alt={`Imagen de ${snack.name}`}
          className="w-full h-48 object-cover"
          height="200"
          src={snack.imageUrl || "/placeholder.svg"}
          style={{
            aspectRatio: "300/200",
            objectFit: "cover",
          }}
          width="300"
        />
        <CardHeader className="p-4">
          <CardTitle className="text-xl font-bold text-black">{snack.name}</CardTitle>
          <CardDescription className="text-gray-600 text-sm">{snack.description}</CardDescription>
        </CardHeader>
        <CardContent className="p-4 pt-0">
          <div className="flex items-center justify-between">
            <span className="text-2xl font-semibold text-gray-900">${snack.price.toFixed(2)}</span>
            <Button
              className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-2 px-4 rounded-full"
              onClick={handleButtonClick}
            >
              Personalizar
            </Button>
          </div>
        </CardContent>
      </Card>
      <SnackCustomizationModal snack={snack} isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  )
}
