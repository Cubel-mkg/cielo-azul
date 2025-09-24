"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export default function CieloAzulVenue() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeFilter, setActiveFilter] = useState("Todas")
  const [lightboxImage, setLightboxImage] = useState<string | null>(null)
  const [currentTestimonial, setCurrentTestimonial] = useState(0)
  const [currentEventIndex, setCurrentEventIndex] = useState(0)
  const [touchStart, setTouchStart] = useState<number | null>(null)
  const [touchEnd, setTouchEnd] = useState<number | null>(null)
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    telefono: "",
    tipoEvento: "",
    fecha: "",
    invitados: "",
    mensaje: "",
  })

  const navItems = ["Inicio", "Servicios", "Paquetes", "Ubicación", "Contacto"]

  const eventTypes = [
    {
      title: "Bodas",
      description:
        "Ceremonias y recepciones que reflejan la personalidad de cada pareja, con atención integral desde la planificación hasta el último detalle.",
      image: "/boda.jpg",
      color: "from-rose-500 to-pink-600",
    },
    {
      title: "Quinceaños",
      description:
        "Celebraciones que marcan el paso a la adultez con la elegancia y distinción que este momento único merece.",
      image: "/quince.jpg ",
      color: "from-purple-500 to-indigo-600",
    },
    {
      title: "Bar/Bat Mitzvá",
      description:
        "Ceremonias tradicionales que celebran este importante rito de paso con respeto, elegancia y significado cultural.",
      image: "/barmitzva.jpg",
      color: "from-blue-500 to-cyan-600",
    },
    {
      title: "Egresados",
      description:
        "Celebraciones de graduación que honran el logro académico con la distinción que este momento merece.",
      image: "/egresados.jpg",
      color: "from-emerald-500 to-teal-600",
    },
    {
      title: "Eventos Corporativos",
      description:
        "Reuniones de trabajo, lanzamientos y celebraciones empresariales con el profesionalismo que su empresa necesita.",
      image: "/eventos.jpg",
      color: "from-slate-500 to-gray-600",
    },
  ]

  const testimonials = [
    {
      text: "Elegimos Cielo Azul para nuestra boda después de visitar varios salones. La diferencia fue notable desde el primer encuentro: profesionalismo, atención al detalle y un equipo que realmente entiende lo que significa este día para una pareja.",
      author: "María Elena y Roberto",
      event: "Boda - Marzo 2024",
      rating: 5,
    },
    {
      text: "Los quince de Valentina superaron todas nuestras expectativas. El salón se transformó completamente y cada invitado comentó la calidad del servicio. Tres meses después, seguimos recibiendo felicitaciones por la elección del lugar.",
      author: "Familia Rodríguez",
      event: "Quinceaños - Septiembre 2024",
      rating: 5,
    },
    {
      text: "Como empresa, necesitábamos un lugar que transmitiera seriedad y elegancia para nuestro evento anual. Cielo Azul no solo cumplió sino que superó nuestras expectativas. La logística fue impecable.",
      author: "Directorio TechSolutions",
      event: "Evento Corporativo - Noviembre 2024",
      rating: 5,
    },
  ]

  const positioningPillars = [
    {
      icon: "🏆",
      title: "15 años de trayectoria",
      description: "Experiencia consolidada en eventos de alto nivel",
    },
    {
      icon: "👥",
      title: "Equipo especializado",
      description: "Profesionales dedicados exclusivamente a tu evento",
    },
    {
      icon: "🍽️",
      title: "Gastronomía propia",
      description: "Cocina in-house con ingredientes de primera calidad",
    },
    {
      icon: "🛡️",
      title: "Garantía total",
      description: "Respaldo integral en cada aspecto de tu celebración",
    },
  ]

  const galleryImages = [
    { src: "/elegant-wedding-ceremony.png", category: "Bodas" },
    { src: "/quinceanera-dance-floor-blue.png", category: "Quinceaños" },
    { src: "/corporate-event-presentation.png", category: "Corporativos" },
    { src: "/golden-wedding-tables.png", category: "Bodas" },
    { src: "/quinceanera-cake-table.png", category: "Quinceaños" },
    { src: "/corporate-networking-cocktails.png", category: "Corporativos" },
    { src: "/romantic-wedding-dance-floor.png", category: "Bodas" },
    { src: "/quinceañera-elegant-ballroom.png", category: "Quinceaños" },
  ]

  const filteredImages =
    activeFilter === "Todas" ? galleryImages : galleryImages.filter((img) => img.category === activeFilter)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 6000)
    return () => clearInterval(interval)
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const nombre = formData.nombre || "Usuario"
    const tipoEvento = formData.tipoEvento || "un evento"
    const fecha = formData.fecha || "fecha por definir"
    const invitados = formData.invitados || "cantidad por definir"
    const telefono = formData.telefono || "no especificado"
    const email = formData.email || "no especificado"
    const mensaje = formData.mensaje || "sin detalles adicionales"

    // Convert event type to readable format
    const eventTypeMap: { [key: string]: string } = {
      boda: "Boda",
      quinceanios: "Quinceaños",
      corporativo: "Evento Corporativo",
      barbatmitvah: "Bar/Bat Mitzvá",
      egresados: "Egresados",
      otro: "otro tipo de evento",
    }

    const eventTypeText = eventTypeMap[tipoEvento] || tipoEvento

    // Create detailed WhatsApp message with all form information
    const message = `Hola, soy ${nombre} y quiero organizar un evento tipo ${eventTypeText}.

📅 Fecha tentativa: ${fecha}
👥 Cantidad de invitados: ${invitados}
📞 Teléfono: ${telefono}
📧 Email: ${email}

💬 Detalles adicionales: ${mensaje}

Espero su contacto para coordinar una reunión. ¡Gracias!`

    const whatsappUrl = `https://wa.me/5491164053284?text=${encodeURIComponent(message)}`

    // Redirect to WhatsApp
    window.open(whatsappUrl, "_blank")
  }

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId.toLowerCase())
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setIsMenuOpen(false)
  }

  const getCardsPerView = () => {
    if (typeof window !== "undefined") {
      return window.innerWidth >= 1024 ? 4 : window.innerWidth >= 768 ? 2 : 1.25
    }
    return 1.25
  }

  const getMaxIndex = () => {
    const cardsPerView = getCardsPerView()
    if (cardsPerView === 1.25) {
      // Mobile: allow scrolling to show each card centered, but not beyond the last one
      return Math.max(0, eventTypes.length - 1)
    }
    return Math.max(0, eventTypes.length - Math.floor(cardsPerView))
  }

  const nextEvents = () => {
    setCurrentEventIndex((prev) => {
      const maxIndex = getMaxIndex()
      const cardsPerView = getCardsPerView()

      if (cardsPerView === 1.25) {
        // Mobile: don't allow infinite scroll, stop at last card
        return prev >= maxIndex ? maxIndex : prev + 1
      } else {
        // Desktop: keep infinite scroll
        return prev >= maxIndex ? 0 : prev + 1
      }
    })
  }

  const prevEvents = () => {
    setCurrentEventIndex((prev) => {
      const maxIndex = getMaxIndex()
      const cardsPerView = getCardsPerView()

      if (cardsPerView === 1.25) {
        // Mobile: don't allow infinite scroll, stop at first card
        return prev <= 0 ? 0 : prev - 1
      } else {
        // Desktop: keep infinite scroll
        return prev <= 0 ? maxIndex : prev - 1
      }
    })
  }

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null)
    setTouchStart(e.targetTouches[0].clientX)
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX)
  }

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return

    const distance = touchStart - touchEnd
    const isLeftSwipe = distance > 50
    const isRightSwipe = distance < -50

    if (isLeftSwipe) {
      nextEvents()
    }
    if (isRightSwipe) {
      prevEvents()
    }
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/5491164053284?text=Hola,%20vengo%20de%20la%20web%20de%20Cielo%20Azul%20y%20quiero%20más%20información%20para%20organizar%20un%20evento"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl hover:shadow-green-500/25 hover:scale-110 transition-all duration-300 group"
        aria-label="Contactar por WhatsApp"
      >
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.173-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488" />
        </svg>
      </a>

      {/* Navigation */}
      <nav
        className="fixed top-0 w-full z-40 border-b border-blue-700/30 bg-blue-900"
        style={{ backgroundColor: "rgb(30, 58, 138)" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" style={{ backgroundColor: "rgb(30, 58, 138)" }}>
          <div
            className="flex justify-between items-center py-6 min-h-[80px]"
            style={{ backgroundColor: "rgb(30, 58, 138)" }}
          >
            <button
              onClick={() => scrollToSection("inicio")}
              className="font-script text-3xl font-bold leading-none py-2 px-4 mx-2 text-white hover:text-yellow-200 transition-colors duration-300 cursor-pointer"
              style={{ backgroundColor: "rgb(30, 58, 138)" }}
            >
              Cielo Azul
            </button>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex space-x-8" style={{ backgroundColor: "rgb(30, 58, 138)" }}>
              {navItems.map((item) => (
                <button
                  key={item}
                  onClick={() =>
                    scrollToSection(item === "Ubicación" ? "ubicacion" : item.toLowerCase().replace(/\s+/g, "-"))
                  }
                  className="text-white hover:text-yellow-200 transition-all duration-300 font-medium relative group px-2 py-1"
                  style={{ backgroundColor: "rgb(30, 58, 138)" }}
                >
                  {item}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-yellow-200 to-yellow-400 group-hover:w-full transition-all duration-300"></span>
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-white/20 transition-colors"
              style={{ backgroundColor: "rgb(30, 58, 138)" }}
            >
              <span className="text-xl font-bold text-white">☰</span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation - moved outside of main nav container */}
        {isMenuOpen && (
          <div className="lg:hidden fixed top-[80px] left-0 right-0 bg-white/95 backdrop-blur-md border-t border-gray-200/50 py-6 mx-4 rounded-b-2xl shadow-lg z-30">
            {navItems.map((item) => (
              <button
                key={item}
                onClick={() =>
                  scrollToSection(item === "Ubicación" ? "ubicacion" : item.toLowerCase().replace(/\s+/g, "-"))
                }
                className="block w-full text-left px-6 py-4 text-gray-700 hover:text-cielo-blue hover:bg-cielo-blue/5 transition-all duration-300 rounded-xl mx-2 font-medium"
              >
                {item}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* Hero Section - Adjusted padding and height for proper navbar clearance */}
      <section
        id="inicio"
        className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 md:pt-32"
      >
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('/Hero-new.jpg')`,
          }}
        ></div>
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="absolute top-20 right-10 w-40 h-40 bg-gradient-to-br from-soft-gold/30 to-amber-300/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 left-10 w-32 h-32 bg-gradient-to-br from-cielo-blue/25 to-blue-400/15 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-gradient-to-br from-white/10 to-gray-200/5 rounded-full blur-2xl animate-bounce delay-2000"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center py-8 md:py-12 min-h-[calc(100vh-6rem)] md:min-h-[calc(100vh-8rem)]">
          <div className="text-white space-y-8">
            <div className="space-y-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-0.5 bg-soft-gold"></div>
                <span className="text-soft-gold font-medium tracking-wider text-sm uppercase">
                  Salón de Eventos Premium
                </span>
              </div>

              <h1 className="font-script text-6xl md:text-8xl lg:text-9xl font-bold leading-tight text-white drop-shadow-2xl">
                Cielo Azul
              </h1>

              <p className="text-2xl md:text-3xl font-light text-white leading-relaxed">
                El lugar donde cada celebración se convierte en un{" "}
                <span className="text-soft-gold font-medium">recuerdo perfecto</span>
              </p>

              <div className="flex flex-wrap gap-6 text-soft-gold font-medium">
                <div className="flex items-center gap-2">
                  <span className="text-yellow-400 text-2xl">👥</span>
                  <span className="text-white font-medium">500+ eventos realizados</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-yellow-400 text-2xl">🏆</span>
                  <span className="text-white font-medium">15 años de experiencia</span>
                </div>
              </div>

              <div className="flex items-center gap-6 text-sm">
                <div className="flex items-center gap-2 bg-black/30 backdrop-blur-sm rounded-full px-4 py-2 border border-white/20">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="text-amber-400">
                        ⭐
                      </span>
                    ))}
                  </div>
                  <span className="text-white font-medium">4.9/5</span>
                </div>
                <span className="text-gray-300">• Más de 200 reseñas</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="https://wa.me/5491164053284?text=Hola,%20vengo%20de%20la%20web%20de%20Cielo%20Azul,%20y%20quiero%20agendar%20una%20reunión"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center bg-gradient-to-r from-soft-gold to-amber-500 hover:from-amber-500 hover:to-soft-gold text-white px-8 py-4 rounded-full shadow-2xl hover:shadow-soft-gold/25 transition-all duration-300 group font-semibold text-center"
              >
                Agendar visita • Reservar
              </a>
              <a
                href="https://wa.me/5491164053284?text=Hola,%20vengo%20de%20la%20web%20de%20Cielo%20Azul%20y%20tengo%20una%20consulta%20rápida"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center border-2 border-white text-white hover:bg-white hover:text-gray-900 px-8 py-4 bg-black/30 backdrop-blur-sm rounded-full transition-all duration-300 font-semibold text-center"
              >
                Consulta rápida
              </a>
            </div>
          </div>

          <div id="consulta-rapida" className="hidden lg:block">
            <div className="bg-black/40 backdrop-blur-2xl rounded-3xl p-8 border border-white/30 shadow-2xl hover:bg-black/50 transition-all duration-300">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                <h3 className="text-white text-xl font-semibold">Consulta sin compromiso</h3>
              </div>
              <p className="text-white text-sm mb-6">Te contactamos en menos de 24 horas</p>
              <form
                onSubmit={(e) => {
                  e.preventDefault()

                  const formElement = e.target as HTMLFormElement
                  const formData = new FormData(formElement)
                  const nombre = (formData.get("nombre") as string) || "Usuario"
                  const telefono = (formData.get("telefono") as string) || "no especificado"
                  const tipoEvento = formData.get("tipoEvento") as string

                  let mensaje = ""

                  if (tipoEvento === "boda") {
                    mensaje = `Hola, soy ${nombre} y quiero organizar mi boda en Cielo Azul. Me gustaría recibir información sobre paquetes, disponibilidad y precios. Mi teléfono es ${telefono}.`
                  } else if (tipoEvento === "quinceanios") {
                    mensaje = `Hola, soy ${nombre} y quiero organizar los 15 años de mi hija en Cielo Azul. Necesito información sobre el salón, servicios incluidos y presupuesto. Mi teléfono es ${telefono}.`
                  } else if (tipoEvento === "corporativo") {
                    mensaje = `Hola, soy ${nombre} y represento a una empresa. Queremos organizar un evento corporativo en Cielo Azul. Necesitamos información sobre capacidad, servicios y tarifas empresariales. Mi teléfono es ${telefono}.`
                  } else if (tipoEvento === "barbatmitvah") {
                    mensaje = `Hola, soy ${nombre} y quiero organizar un Bar/Bat Mitzvá en Cielo Azul. Me interesa conocer los servicios kosher disponibles y opciones de celebración. Mi teléfono es ${telefono}.`
                  } else if (tipoEvento === "egresados") {
                    mensaje = `Hola, soy ${nombre} y quiero organizar una fiesta de egresados en Cielo Azul. Necesito información sobre paquetes para jóvenes, horarios y precios especiales. Mi teléfono es ${telefono}.`
                  } else {
                    mensaje = `Hola, soy ${nombre} y quiero organizar un evento en Cielo Azul. Me gustaría recibir más información sobre sus servicios. Mi teléfono es ${telefono}.`
                  }

                  const whatsappUrl = `https://wa.me/5491164053284?text=${encodeURIComponent(mensaje)}`
                  window.open(whatsappUrl, "_blank")
                }}
                className="space-y-4"
              >
                <Input
                  name="nombre"
                  placeholder="Tu nombre"
                  required
                  className="bg-white/25 backdrop-blur-sm border-white/40 text-white placeholder:text-white/70 rounded-xl focus:bg-white/30 transition-all duration-300"
                />
                <Input
                  name="telefono"
                  placeholder="Tu teléfono"
                  required
                  className="bg-white/25 backdrop-blur-sm border-white/40 text-white placeholder:text-white/70 rounded-xl focus:bg-white/30 transition-all duration-300"
                />
                <div className="relative">
                  <select
                    name="tipoEvento"
                    required
                    className="w-full h-10 bg-white/25 backdrop-blur-sm border border-white/40 text-white/70 rounded-xl px-3 py-2 focus:bg-white/30 transition-all duration-300 text-sm appearance-none cursor-pointer"
                  >
                    <option value="" className="text-white/70 bg-gray-800">
                      Tipo de evento
                    </option>
                    <option value="boda" className="text-gray-900 bg-white">
                      Boda
                    </option>
                    <option value="quinceanios" className="text-gray-900 bg-white">
                      Quinceaños
                    </option>
                    <option value="corporativo" className="text-gray-900 bg-white">
                      Evento Corporativo
                    </option>
                    <option value="barbatmitvah" className="text-gray-900 bg-white">
                      Bar/Bat Mitzvá
                    </option>
                    <option value="egresados" className="text-gray-900 bg-white">
                      Egresados
                    </option>
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                    <svg className="w-4 h-4 text-white/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-soft-gold to-amber-500 hover:from-amber-500 hover:to-soft-gold text-white font-semibold rounded-xl shadow-lg transition-all duration-300 hover:scale-105"
                >
                  Enviar consulta
                </Button>
                <p className="text-xs text-gray-300 text-center">
                  🔒 Tus datos están protegidos. No compartamos información personal.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Event Types - Redesigned as horizontal carousel */}
      <section
        id="servicios"
        className="py-32 px-4 bg-gradient-to-br from-slate-50 via-gray-50 to-blue-50/30 relative overflow-hidden"
      >
        <div className="absolute top-20 right-20 w-96 h-96 bg-gradient-to-tl from-gray-200/30 to-blue-100/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-40 left-20 w-64 h-64 bg-gradient-to-br from-soft-gold/10 to-amber-200/15 rounded-full blur-3xl"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="w-12 h-0.5 bg-cielo-blue"></div>
              <span className="text-gray-900 font-medium tracking-wider text-sm uppercase">Nuestros Servicios</span>
              <div className="w-12 h-0.5 bg-cielo-blue"></div>
            </div>
            <h2 className="font-script text-4xl md:text-5xl font-bold mb-8 text-cielo-blue pt-8">
              Eventos que organizamos
            </h2>
            <p className="text-gray-800 text-lg max-w-3xl mx-auto leading-relaxed bg-white/80 backdrop-blur-sm rounded-lg px-6 py-4">
              Cada tipo de celebración requiere un enfoque especializado. Conocemos las particularidades de cada evento
              y creamos experiencias únicas.
            </p>
          </div>

          <div className="relative">
            {/* Navigation Arrows */}
            <button
              onClick={prevEvents}
              className="hidden md:block absolute -left-16 top-1/3 -translate-y-1/2 z-10 shadow-lg rounded-full p-3 transition-all duration-300 hover:scale-110 border border-gray-200 bg-white hover:bg-gray-50"
              aria-label="Evento anterior"
            >
              <span className="text-black text-xl font-bold">←</span>
            </button>

            <button
              onClick={nextEvents}
              className="hidden md:block absolute -right-16 top-1/3 -translate-y-1/2 z-10 shadow-lg rounded-full p-3 transition-all duration-300 hover:scale-110 border border-gray-200 bg-white hover:bg-gray-50"
              aria-label="Siguiente evento"
            >
              <span className="text-black text-xl font-bold">→</span>
            </button>

            {/* Carousel Container */}
            <div>
              <div
                className="flex transition-transform duration-500 ease-in-out gap-8 px-4"
                style={{
                  transform: `translateX(-${currentEventIndex * (100 / (getCardsPerView() === 1.25 ? 1.25 : Math.floor(getCardsPerView())))}%)`,
                }}
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
              >
                {eventTypes.map((event, index) => (
                  <div key={index} className="w-4/5 md:w-1/2 lg:w-1/4 xl:w-1/4 flex-shrink-0">
                    {" "}
                    {/* Changed mobile width from w-full to w-4/5 to show peek of next card */}
                    <Card className="group cursor-pointer overflow-hidden hover:shadow-2xl transition-all duration-700 transform hover:-translate-y-2 bg-white/90 backdrop-blur-sm border border-white/50 shadow-xl h-full">
                      <div className="relative overflow-hidden h-72">
                        <img
                          src={event.image || "/placeholder.svg"}
                          alt={event.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

                        <div className="absolute top-4 right-4"></div>

                        <div className="absolute bottom-4 left-4 right-4">
                          <h3 className="font-script text-2xl font-bold text-black bg-white px-4 py-2 rounded-lg shadow-lg group-hover:text-cielo-blue transition-colors duration-300">
                            {event.title}
                          </h3>
                          <div className="w-12 h-0.5 bg-soft-gold mt-2 group-hover:w-20 transition-all duration-300"></div>
                        </div>
                      </div>

                      <CardContent className="p-5 bg-white relative z-10">
                        <p className="text-gray-900 text-sm leading-relaxed font-medium">{event.description}</p>
                      </CardContent>
                    </Card>
                  </div>
                ))}
              </div>
            </div>

            {/* Carousel Indicators */}
            <div className="flex justify-center mt-6 gap-2">
              {Array.from({ length: getMaxIndex() + 1 }).map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentEventIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentEventIndex ? "bg-cielo-blue scale-125" : "bg-gray-300 hover:bg-gray-400"
                  }`}
                  aria-label={`Ir a la posición ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Installment Payment Options */}
      <section
        id="paquetes"
        className="py-24 md:py-48 px-4 bg-gradient-to-br from-white via-slate-50 to-gray-50 relative overflow-hidden"
      >
        <div className="absolute top-10 right-10 w-80 h-80 bg-gradient-to-tl from-gray-200/20 to-blue-100/10 rounded-full blur-3xl"></div>

        <div className="max-w-4xl mx-auto relative z-10">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="font-script text-3xl md:text-4xl lg:text-5xl font-bold mb-8 bg-gradient-to-r from-cielo-blue to-cielo-blue-dark bg-clip-text text-transparent pt-12">
              Financiación para tu evento
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Hacé realidad tu celebración sin comprometer tu presupuesto. Elegí la opción de pago que mejor se adapte a
              tus necesidades.
            </p>
          </div>

          <div className="flex flex-col md:flex-row justify-center gap-6 md:gap-8 mb-8 md:mb-12">
            {/* 3 Cuotas Card */}
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300 w-full md:w-96 min-h-[320px] md:h-96 flex flex-col justify-between">
              <div className="text-center">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-blue-800 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white text-xl md:text-2xl font-bold">3</span>
                </div>
                <h3 className="text-black text-xl md:text-2xl font-bold mb-3 md:mb-4">Plan 3 Cuotas</h3>
                <p className="text-gray-600 text-sm mb-4 md:mb-6 px-2">
                  Dividí el costo de tu evento en 3 pagos mensuales cómodos y accesibles
                </p>
                <div className="space-y-2 md:space-y-3 text-sm text-gray-600">
                  <div className="flex items-center gap-2 justify-center md:justify-start">
                    <span className="text-green-500 text-base">✓</span>
                    <span>Sin interés adicional</span>
                  </div>
                  <div className="flex items-center gap-2 justify-center md:justify-start">
                    <span className="text-green-500 text-base">✓</span>
                    <span>Pagos mensuales fijos</span>
                  </div>
                  <div className="flex items-center gap-2 justify-center md:justify-start">
                    <span className="text-green-500 text-base">✓</span>
                    <span>Ideal para eventos próximos</span>
                  </div>
                </div>
              </div>
            </div>

            {/* 6 Cuotas Card */}
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300 w-full md:w-96 min-h-[320px] md:h-96 flex flex-col justify-between relative">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <span className="bg-amber-600 text-white px-3 md:px-4 py-1 rounded-full text-xs md:text-sm font-semibold">
                  ⭐ Más elegido
                </span>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-amber-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white text-xl md:text-2xl font-bold">6</span>
                </div>
                <h3 className="text-black text-xl md:text-2xl font-bold mb-3 md:mb-4">Plan 6 Cuotas</h3>
                <p className="text-gray-600 text-sm mb-4 md:mb-6 px-2">
                  Mayor flexibilidad con 6 cuotas mensuales para planificar tu evento con tranquilidad
                </p>
                <div className="space-y-2 md:space-y-3 text-sm text-gray-600">
                  <div className="flex items-center gap-2 justify-center md:justify-start">
                    <span className="text-green-500 text-base">✓</span>
                    <span>Cuotas más accesibles</span>
                  </div>
                  <div className="flex items-center gap-2 justify-center md:justify-start">
                    <span className="text-green-500 text-base">✓</span>
                    <span>Mayor tiempo de planificación</span>
                  </div>
                  <div className="flex items-center gap-2 justify-center md:justify-start">
                    <span className="text-green-500 text-base">✓</span>
                    <span>Flexibilidad total</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-cielo-blue/5 to-blue-50/50 rounded-2xl p-4 md:p-6 border border-cielo-blue/10 mb-8 md:mb-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 text-center">
              <div className="py-2">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-cielo-blue rounded-full flex items-center justify-center mx-auto mb-2 md:mb-3">
                  <span className="text-white text-lg md:text-xl">🛡️</span>
                </div>
                <h4 className="font-semibold mb-1 md:mb-2 text-sm md:text-base">Garantía total</h4>
                <p className="text-xs md:text-sm text-gray-600">Condiciones claras y transparentes</p>
              </div>
              <div className="py-2">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-blue-800 rounded-full flex items-center justify-center mx-auto mb-2 md:mb-3">
                  <span className="text-white text-lg md:text-xl">📅</span>
                </div>
                <h4 className="font-semibold mb-1 md:mb-2 text-sm md:text-base">Planificación anticipada</h4>
                <p className="text-xs md:text-sm text-gray-600">Reservá tu fecha con la primera cuota</p>
              </div>
              <div className="py-2">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-cielo-blue rounded-full flex items-center justify-center mx-auto mb-2 md:mb-3">
                  <span className="text-white text-lg md:text-xl">💰</span>
                </div>
                <h4 className="font-semibold mb-1 md:mb-2 text-sm md:text-base">Sin costos ocultos</h4>
                <p className="text-xs md:text-sm text-gray-600">El precio final incluye todos los servicios</p>
              </div>
            </div>
          </div>

          <div className="text-center px-4">
            <Button
              size="lg"
              onClick={() => scrollToSection("contacto")}
              className="bg-cielo-blue hover:bg-cielo-blue-dark text-white px-6 md:px-8 py-3 md:py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 w-full md:w-auto text-sm md:text-base"
            >
              Consultar opciones
            </Button>
            <p className="text-xs md:text-sm text-gray-500 mt-3 md:mt-4">
              Te asesoramos sobre la mejor opción para tu presupuesto
            </p>
          </div>
        </div>
      </section>

      {/* Map & Location - Reduced padding from py-40 to py-32 */}
      <section id="ubicacion" className="py-32 px-4 bg-gradient-to-br from-slate-50 to-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-script text-4xl md:text-5xl font-bold mb-8 pt-8 text-[rgba(30,59,138,1)]">
              Cómo llegar
            </h2>
            <p className="text-gray-900 text-lg max-w-2xl mx-auto">
              Ubicación estratégica en Don Torcuato con fácil acceso desde Capital Federal y GBA
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="aspect-video rounded-xl overflow-hidden shadow-xl">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3288.009737923551!2d-58.6714529!3d-34.5026374!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95bcbccb1fcc53a9%3A0xdd9b2bc1fecf6d1a!2sMultieventos%20Cielo%20Azul!5e0!3m2!1ses!2sar!4v1755202599069!5m2!1ses!2sar"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Ubicación de Cielo Azul"
                ></iframe>
              </div>
            </div>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <span className="text-cielo-blue text-xl flex-shrink-0 mt-1">📍</span>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Dirección</h3>
                  <p className="text-gray-600 mb-2">Juan Pujol 1022, Don Torcuato</p>
                  <p className="text-gray-600">Buenos Aires, Argentina</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="text-cielo-blue text-xl flex-shrink-0 mt-1">🚗</span>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Estacionamiento</h3>
                  <p className="text-gray-600">Cocheras privadas cubiertas para 120 vehículos</p>
                  <p className="text-gray-600 text-sm">Servicio de valet parking disponible</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="text-cielo-blue text-xl flex-shrink-0 mt-1">📞</span>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Contacto directo</h3>
                  <p className="text-gray-600">+54 9 11 6405-3284</p>
                  <p className="text-gray-600">info@cieloazul.com.ar</p>
                </div>
              </div>

              <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-white/50 shadow-lg">
                <h4 className="font-semibold mb-3">Accesos principales</h4>
                <div className="text-sm text-gray-600 space-y-1">
                  <p>• Panamericana: Salida Don Torcuato (Km 28)</p>
                  <p>• Ruta 202: Acceso directo desde Tigre</p>
                  <p>• Tren Mitre: Estación Don Torcuato (5 min caminando)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form - Reduced padding from py-64 to py-48 */}
      <section
        id="contacto"
        className="py-48 px-4 bg-gradient-to-br from-white via-slate-50 to-gray-50 relative overflow-hidden"
      >
        <div className="absolute top-10 right-10 w-72 h-72 bg-gradient-to-br from-cielo-blue/10 to-slate-200/15 rounded-full blur-3xl"></div>

        <div className="max-w-4xl mx-auto relative z-10">
          <div className="text-center mb-20">
            <h2 className="font-script text-4xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-cielo-blue to-cielo-blue-dark bg-clip-text text-transparent pt-12">
              Hablemos de tu evento
            </h2>
            <div className="bg-white/90 backdrop-blur-sm rounded-lg px-6 py-4 border border-white/50">
              <p className="text-gray-800 text-lg max-w-2xl mx-auto font-medium">
                Completá el formulario con los detalles de tu celebración y te contactamos en menos de 24 horas con una
                propuesta personalizada.
              </p>
            </div>
          </div>

          <Card className="p-8 bg-white/90 backdrop-blur-sm border border-white/50 shadow-xl">
            <form
              onSubmit={(e) => {
                e.preventDefault()

                const formElement = e.target as HTMLFormElement
                const formData = new FormData(formElement)
                const nombre = (formData.get("nombre") as string) || "Usuario"
                const email = (formData.get("email") as string) || "no especificado"
                const telefono = (formData.get("telefono") as string) || "no especificado"
                const tipoEvento = formData.get("tipoEvento") as string
                const fecha = (formData.get("fecha") as string) || "fecha por definir"
                const invitados = (formData.get("invitados") as string) || "cantidad por definir"
                const mensaje = (formData.get("mensaje") as string) || "sin detalles adicionales"

                let whatsappMessage = ""

                if (tipoEvento === "boda") {
                  whatsappMessage = `Hola, soy ${nombre} y quiero organizar mi boda en Cielo Azul.

📅 Fecha tentativa: ${fecha}
👥 Invitados: ${invitados}
📞 Teléfono: ${telefono}
📧 Email: ${email}

💬 Detalles: ${mensaje}

Me gustaría recibir información sobre paquetes para bodas, disponibilidad y presupuestos. ¡Gracias!`
                } else if (tipoEvento === "quinceanios") {
                  whatsappMessage = `Hola, soy ${nombre} y quiero organizar los 15 años en Cielo Azul.

📅 Fecha tentativa: ${fecha}
👥 Invitados: ${invitados}
📞 Teléfono: ${telefono}
📧 Email: ${email}

💬 Detalles: ${mensaje}

Necesito información sobre el salón, servicios incluidos y presupuesto para quinceaños. ¡Gracias!`
                } else if (tipoEvento === "corporativo") {
                  whatsappMessage = `Hola, soy ${nombre} y represento a una empresa. Queremos organizar un evento corporativo en Cielo Azul.

📅 Fecha tentativa: ${fecha}
👥 Invitados: ${invitados}
📞 Teléfono: ${telefono}
📧 Email: ${email}

💬 Detalles: ${mensaje}

Necesitamos información sobre capacidad, servicios empresariales y tarifas corporativas. ¡Gracias!`
                } else if (tipoEvento === "barbatmitvah") {
                  whatsappMessage = `Hola, soy ${nombre} y quiero organizar un Bar/Bat Mitzvá en Cielo Azul.

📅 Fecha tentativa: ${fecha}
👥 Invitados: ${invitados}
📞 Teléfono: ${telefono}
📧 Email: ${email}

💬 Detalles: ${mensaje}

Me interesa conocer los servicios disponibles y opciones de celebración para Bar/Bat Mitzvá. ¡Gracias!`
                } else if (tipoEvento === "egresados") {
                  whatsappMessage = `Hola, soy ${nombre} y quiero organizar una fiesta de egresados en Cielo Azul.

📅 Fecha tentativa: ${fecha}
👥 Invitados: ${invitados}
📞 Teléfono: ${telefono}
📧 Email: ${email}

💬 Detalles: ${mensaje}

Necesito información sobre paquetes para jóvenes, horarios y precios especiales para egresados. ¡Gracias!`
                } else {
                  whatsappMessage = `Hola, soy ${nombre} y quiero organizar un evento en Cielo Azul.

📅 Fecha tentativa: ${fecha}
👥 Invitados: ${invitados}
📞 Teléfono: ${telefono}
📧 Email: ${email}

💬 Detalles: ${mensaje}

Me gustaría recibir más información sobre sus servicios y disponibilidad. ¡Gracias!`
                }

                const whatsappUrl = `https://wa.me/5491164053284?text=${encodeURIComponent(whatsappMessage)}`
                window.open(whatsappUrl, "_blank")
              }}
              className="space-y-6"
            >
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-800">Nombre completo *</label>
                  <Input
                    name="nombre"
                    required
                    placeholder="Tu nombre y apellido"
                    className="bg-white border-gray-200 text-gray-900 placeholder:text-gray-500 rounded-xl focus:bg-white transition-all duration-300"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-800">Email *</label>
                  <Input
                    name="email"
                    type="email"
                    required
                    placeholder="tu@email.com"
                    className="bg-white border-gray-200 text-gray-900 placeholder:text-gray-500 rounded-xl focus:bg-white transition-all duration-300"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-800">Teléfono *</label>
                  <Input
                    name="telefono"
                    required
                    placeholder="+54 11 XXXX-XXXX"
                    className="bg-white border-gray-200 text-gray-900 placeholder:text-gray-500 rounded-xl focus:bg-white transition-all duration-300"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-800">Tipo de evento *</label>
                  <div className="relative">
                    <select
                      name="tipoEvento"
                      required
                      className="w-full h-10 bg-white border border-gray-200 text-gray-900 rounded-xl px-3 py-2 focus:bg-white transition-all duration-300 text-sm appearance-none cursor-pointer"
                    >
                      <option value="" className="text-gray-500">
                        Seleccionar tipo
                      </option>
                      <option value="boda">Boda</option>
                      <option value="quinceanios">Quinceaños</option>
                      <option value="corporativo">Evento Corporativo</option>
                      <option value="barbatmitvah">Bar/Bat Mitzvá</option>
                      <option value="egresados">Egresados</option>
                      <option value="otro">Otro tipo de evento</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                      <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-800">Fecha tentativa del evento</label>
                  <Input
                    name="fecha"
                    type="date"
                    className="bg-white border-gray-200 text-gray-900 rounded-xl focus:bg-white transition-all duration-300"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-800">
                    Cantidad aproximada de invitados
                  </label>
                  <Input
                    name="invitados"
                    type="number"
                    placeholder="Ej: 150"
                    className="bg-white border-gray-200 text-gray-900 placeholder:text-gray-500 rounded-xl focus:bg-white transition-all duration-300"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-gray-800">Contanos más sobre tu evento</label>
                <Textarea
                  name="mensaje"
                  placeholder="Detalles especiales, preferencias, presupuesto estimado, etc."
                  rows={4}
                  className="bg-white border-gray-200 text-gray-900 placeholder:text-gray-500 rounded-xl focus:bg-white transition-all duration-300"
                />
              </div>

              <div className="text-center">
                <Button
                  type="submit"
                  size="lg"
                  className="bg-cielo-blue hover:bg-cielo-blue-dark text-white px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 group"
                >
                  Enviar consulta →
                </Button>
                <p className="text-xs text-gray-600 mt-4 font-medium">
                  Te contactamos en menos de 24 horas. Tus datos están protegidos.
                </p>
              </div>
            </form>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div>
              <div className="font-script text-3xl font-bold text-white mb-4">Cielo Azul</div>
              <p className="text-gray-400 mb-6 leading-relaxed">
                El lugar donde cada celebración se convierte en un recuerdo perfecto
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-6 text-lg">Contacto</h3>
              <div className="space-y-3 text-gray-400">
                <p className="flex items-center gap-2">
                  <span>📍</span>
                  Juan Pujol 1022, Don Torcuato
                </p>
                <p>Buenos Aires, Argentina</p>
                <p className="flex items-center gap-2">
                  <span>📞</span>
                  +54 9 11 6405-3284
                </p>
                <p className="flex items-center gap-2">
                  <span>✉️</span>
                  info@cieloazul.com.ar
                </p>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-6 text-lg">Servicios</h3>
              <div className="space-y-3 text-gray-400">
                <p>Bodas de ensueño</p>
                <p>Quinceaños únicos</p>
                <p>Bar/Bat Mitzvá</p>
                <p>Egresados</p>
                <p>Eventos corporativos</p>
                <p>Catering gourmet</p>
                <p>Coordinación integral</p>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-6 text-lg">Horarios de atención </h3>
              <div className="space-y-3 text-gray-400">
                <p>Lun - Vie: 10:00 a 18:00 hs</p>
                <p>Sábados: 10:00 a 16:00 hs</p>
                <p>Domingos: Con cita previa</p>
                <div className="pt-4">
                  <a href="#" className="text-sm hover:text-white transition-colors">
                    Términos y condiciones
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Cielo Azul - Salón de Eventos. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
