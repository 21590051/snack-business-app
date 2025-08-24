import type { MetadataRoute } from "next"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "SnackTime - Snacks frescos y deliciosos",
    short_name: "SnackTime",
    description: "Tu destino favorito para snacks deliciosos y personalizados.",
    start_url: "/",
    display: "standalone",
    background_color: "#f8f8f8",
    theme_color: "#FFD700", // Un color amarillo dorado para snacks
    icons: [
      {
        src: "/icon-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  }
}
