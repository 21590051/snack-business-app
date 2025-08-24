import Link from "next/link"
import Image from "next/image"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { AppHeader } from "@/components/app-header"
import { MapPin, Phone, Mail } from "lucide-react"

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <AppHeader />
      <main className="flex-1 py-12 md:py-16 lg:py-20">
        <div className="container mx-auto px-4 md:px-6">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-12 text-gray-800">Contáctanos y Encuéntranos</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="flex flex-col items-center text-center p-6 bg-white rounded-lg shadow-md">
              <h2 className="text-2xl font-semibold mb-6 text-gray-800">Nuestra Información</h2>
              <div className="space-y-4 text-gray-700">
                <div className="flex items-center gap-3">
                  <MapPin className="w-6 h-6 text-yellow-600" />
                  <p>Calle de los Snacks, #123, Colonia Delicias, Ciudad Sabor</p>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-6 h-6 text-yellow-600" />
                  <p>+52 123 456 7890</p>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-6 h-6 text-yellow-600" />
                  <p>info@snacktime.com</p>
                </div>
                <div className="flex items-center gap-3">
                  <Image alt="WhatsApp Icon" src="/placeholder.svg?height=24&width=24" width={24} height={24} />
                  <Link
                    href="https://wa.me/521234567890?text=Hola,%20tengo%20una%20consulta."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-green-600 hover:underline"
                  >
                    Envíanos un mensaje por WhatsApp
                  </Link>
                </div>
              </div>
            </div>
            <div className="flex flex-col items-center p-6 bg-white rounded-lg shadow-md">
              <h2 className="text-2xl font-semibold mb-6 text-gray-800">Nuestra Ubicación</h2>
              <div className="w-full h-64 rounded-lg overflow-hidden mb-4">
                <Image
                  alt="Mapa de ubicación de SnackTime"
                  className="w-full h-full object-cover"
                  height="400"
                  src="/placeholder.svg?height=400&width=600"
                  style={{
                    aspectRatio: "600/400",
                    objectFit: "cover",
                  }}
                  width="600"
                />
              </div>
              <p className="text-gray-600 text-center">¡Visítanos! Estamos listos para endulzar tu día.</p>
            </div>
          </div>
        </div>
      </main>
      <footer className="w-full py-8 px-4 md:px-6 bg-gray-800 text-white text-center">
        <div className="container mx-auto">
          <p>&copy; {new Date().getFullYear()} SnackTime. Todos los derechos reservados.</p>
          <nav className="flex justify-center gap-6 mt-4">
            <Link className="text-gray-400 hover:text-white" href="/">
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
    </div>
  )
}
