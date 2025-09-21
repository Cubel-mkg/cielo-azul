import type React from "react"
import type { Metadata } from "next"
import { Great_Vibes, Poppins } from "next/font/google"
import "./globals.css"

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
  variable: "--font-script",
})

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
  variable: "--font-poppins",
})

export const metadata: Metadata = {
  title: "Cielo Azul - Salón de Eventos | Bodas, Quinceaños y Eventos Corporativos en Buenos Aires",
  description:
    "Cielo Azul es el salón de eventos más elegante de Buenos Aires. Especialistas en bodas, quinceaños y eventos corporativos. Donde tus momentos se hacen eternos.",
  keywords: "salón de eventos, bodas Buenos Aires, quinceaños, eventos corporativos, banquetes Argentina",
  openGraph: {
    title: "Cielo Azul - Donde tus momentos se hacen eternos",
    description: "Bodas • Quinceaños • Eventos Corporativos en Buenos Aires, Argentina",
    type: "website",
    locale: "es_AR",
  },
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <head>
        <style>{`
html {
  font-family: ${poppins.style.fontFamily};
  --font-script: ${greatVibes.variable};
  --font-poppins: ${poppins.variable};
}
        `}</style>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": ["LocalBusiness", "EventVenue"],
              name: "Cielo Azul",
              description: "Salón de eventos elegante especializado en bodas, quinceaños y eventos corporativos",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Buenos Aires",
                addressCountry: "AR",
              },
              telephone: "+54-11-XXXX-XXXX",
              url: "https://cieloazul.com.ar",
              priceRange: "$$$",
              amenityFeature: [
                "Catering gourmet propio",
                "Ambientación personalizada",
                "Estacionamiento privado",
                "Equipo de coordinación profesional",
              ],
            }),
          }}
        />
      </head>
      <body className={`${greatVibes.variable} ${poppins.variable} antialiased`}>{children}</body>
    </html>
  )
}
