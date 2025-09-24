import { Metadata } from "next"
import Link from "next/link"
import { Book, FileText, Code, PlayCircle, HelpCircle, Download, ExternalLink, ChevronRight, Search, Zap, Shield, Users, Clock } from "lucide-react"

export const metadata: Metadata = {
  title: "Documentación | Axiomaprint",
  description: "Centro de documentación y recursos de Axiomaprint. Guías, tutoriales y API.",
}

const docCategories = [
  {
    title: "Primeros pasos",
    icon: PlayCircle,
    description: "Comienza rápidamente con Axiomaprint",
    color: "blue",
    links: [
      { title: "Guía de inicio rápido", href: "/docs/guia-inicio", description: "Todo lo que necesitas para empezar" },
      { title: "Configuración inicial", href: "/docs/configuracion", description: "Configura tu cuenta y preferencias" },
      { title: "Tu primera factura", href: "/docs/primera-factura", description: "Crea tu primera factura paso a paso" },
    ]
  },
  {
    title: "Guías de usuario",
    icon: Book,
    description: "Aprende a usar todas las funciones",
    color: "green",
    links: [
      { title: "Gestión de facturas", href: "/docs/facturas", description: "Todo sobre facturación" },
      { title: "Presupuestos y cotizaciones", href: "/docs/presupuestos", description: "Crea presupuestos ganadores" },
      { title: "Gestión de clientes", href: "/docs/clientes", description: "Organiza tu base de clientes" },
      { title: "Control de inventario", href: "/docs/inventario", description: "Gestiona tu stock eficientemente" },
    ]
  },
  {
    title: "API Reference",
    icon: Code,
    description: "Documentación técnica de la API",
    color: "purple",
    links: [
      { title: "Autenticación", href: "/docs/api/auth", description: "Cómo autenticarte en la API" },
      { title: "Endpoints", href: "/docs/api/endpoints", description: "Referencia completa de endpoints" },
      { title: "Webhooks", href: "/docs/api/webhooks", description: "Configura notificaciones automáticas" },
      { title: "SDKs", href: "/docs/api/sdks", description: "Librerías oficiales disponibles" },
    ]
  },
  {
    title: "Tutoriales",
    icon: FileText,
    description: "Aprende con ejemplos prácticos",
    color: "orange",
    links: [
      { title: "Importar datos existentes", href: "/docs/tutoriales/importar", description: "Migra desde otras herramientas" },
      { title: "Personalizar plantillas", href: "/docs/tutoriales/plantillas", description: "Adapta el diseño a tu marca" },
      { title: "Configurar notificaciones", href: "/docs/tutoriales/notificaciones", description: "Automatiza comunicaciones" },
    ]
  }
]

const resources = [
  {
    title: "Centro de ayuda",
    description: "Respuestas a preguntas frecuentes",
    icon: HelpCircle,
    href: "/help",
    color: "bg-blue-50 text-blue-600"
  },
  {
    title: "Descargas",
    description: "Plantillas y recursos útiles",
    icon: Download,
    href: "/docs/descargas",
    color: "bg-green-50 text-green-600"
  },
  {
    title: "Estado del servicio",
    description: "Verifica el estado de nuestros servicios",
    icon: ExternalLink,
    href: "/status",
    color: "bg-purple-50 text-purple-600"
  }
]

const stats = [
  { number: "500+", label: "Artículos de ayuda", icon: Book },
  { number: "24h", label: "Actualizaciones", icon: Clock },
  { number: "15k+", label: "Desarrolladores", icon: Users },
  { number: "99.9%", label: "Tiempo disponible", icon: Shield }
]

const quickLinks = [
  { title: "Empezar ahora", href: "/docs/guia-inicio", icon: Zap },
  { title: "API Docs", href: "/docs/api", icon: Code },
  { title: "Ejemplos", href: "/docs/ejemplos", icon: FileText },
  { title: "Contactar", href: "/contacto", icon: HelpCircle }
]

export default function DocsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 to-indigo-700 py-32">
        <div className="absolute inset-0 bg-grid-white/10"></div>
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center bg-blue-500/20 text-blue-100 px-4 py-2 rounded-full text-sm font-medium mb-6 border border-blue-400/20 backdrop-blur-sm">
              <Book className="w-4 h-4 mr-2" />
              Centro de Documentación
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl mb-6">
              Todo lo que necesitas saber
            </h1>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Guías completas, API reference y tutoriales para sacar el máximo provecho a Axiomaprint
            </p>

            {/* Search Bar */}
            <div className="flex justify-center mb-12">
              <div className="relative w-full max-w-2xl group">
                <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400 transition-colors group-hover:text-blue-500" />
                <input
                  type="search"
                  placeholder="Buscar en la documentación..."
                  className="w-full rounded-xl border-0 pl-12 pr-4 py-4 text-gray-900 placeholder:text-gray-400 shadow-lg focus:outline-none focus:ring-4 focus:ring-white/20 transition-all backdrop-blur-sm"
                />
              </div>
            </div>

            {/* Quick Links */}
            <div className="flex flex-wrap justify-center gap-3 mb-12">
              {quickLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <Link
                    key={link.title}
                    href={link.href}
                    className="inline-flex items-center bg-white/10 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-white/20 transition-colors backdrop-blur-sm border border-white/20"
                  >
                    <Icon className="w-4 h-4 mr-2" />
                    {link.title}
                  </Link>
                );
              })}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div key={index} className="text-center group">
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-white/10 rounded-lg mb-3 group-hover:bg-white/20 transition-colors backdrop-blur-sm">
                      <Icon className="w-6 h-6 text-blue-100" />
                    </div>
                    <div className="text-3xl font-bold text-white mb-1">{stat.number}</div>
                    <div className="text-sm text-blue-100">{stat.label}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute -top-4 -right-4 w-72 h-72 bg-blue-500/20 rounded-full opacity-60 blur-3xl"></div>
        <div className="absolute -bottom-4 -left-4 w-96 h-96 bg-indigo-500/20 rounded-full opacity-40 blur-3xl"></div>
      </div>

      {/* Documentation Categories */}
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Explora nuestra documentación
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Encuentra exactamente lo que necesitas, desde guías básicas hasta documentación técnica avanzada
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {docCategories.map((category) => {
            const Icon = category.icon;
            const colorClasses = {
              blue: "bg-blue-50 text-blue-600 group-hover:bg-blue-100",
              green: "bg-green-50 text-green-600 group-hover:bg-green-100",
              purple: "bg-purple-50 text-purple-600 group-hover:bg-purple-100",
              orange: "bg-orange-50 text-orange-600 group-hover:bg-orange-100"
            };

            return (
              <div key={category.title} className="group rounded-2xl bg-white p-8 shadow-sm border border-gray-200 hover:shadow-lg hover:border-blue-300 transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-center gap-4 mb-6">
                  <div className={`flex h-14 w-14 items-center justify-center rounded-xl transition-colors ${colorClasses[category.color]}`}>
                    <Icon className="h-7 w-7" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                      {category.title}
                    </h3>
                    <p className="text-gray-600 text-sm">
                      {category.description}
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  {category.links.map((link) => (
                    <Link
                      key={link.title}
                      href={link.href}
                      className="group/link flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-all"
                    >
                      <div>
                        <div className="font-medium text-gray-900 group-hover/link:text-blue-600 transition-colors">
                          {link.title}
                        </div>
                        <div className="text-sm text-gray-500">
                          {link.description}
                        </div>
                      </div>
                      <ChevronRight className="h-4 w-4 text-gray-400 opacity-0 transition-all group-hover/link:opacity-100 group-hover/link:translate-x-1 group-hover/link:text-blue-600" />
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Resources */}
      <div className="bg-gray-50 py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Recursos adicionales
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Herramientas y recursos complementarios para aprovechar al máximo tu experiencia
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
            {resources.map((resource) => {
              const Icon = resource.icon;
              return (
                <Link
                  key={resource.title}
                  href={resource.href}
                  className="group rounded-2xl border border-gray-200 bg-white p-8 shadow-sm hover:border-blue-400 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                >
                  <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl mb-6 transition-colors ${resource.color}`}>
                    <Icon className="h-7 w-7" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                    {resource.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {resource.description}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* Support CTA */}
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 p-12 text-center">
          <div className="absolute inset-0 bg-grid-white/10"></div>
          <div className="relative">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white/10 rounded-2xl mb-6 backdrop-blur-sm">
              <HelpCircle className="h-10 w-10 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-white mb-4">
              ¿No encuentras lo que buscas?
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto leading-relaxed">
              Nuestro equipo de soporte está aquí para ayudarte. Contacta con nosotros
              y resolveremos tus dudas rápidamente.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contacto"
                className="inline-flex items-center justify-center rounded-xl bg-white px-8 py-4 text-base font-semibold text-blue-600 hover:bg-gray-50 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Contactar soporte
                <ChevronRight className="ml-2 h-5 w-5" />
              </Link>
              <Link
                href="/help"
                className="inline-flex items-center justify-center rounded-xl border-2 border-white px-8 py-4 text-base font-semibold text-white hover:bg-white hover:text-blue-600 transition-all duration-300"
              >
                Centro de ayuda
              </Link>
            </div>
          </div>

          {/* Decorative elements */}
          <div className="absolute -top-4 -right-4 w-24 h-24 bg-white/10 rounded-full opacity-60"></div>
          <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-white/10 rounded-full opacity-40"></div>
        </div>
      </div>
    </div>
  )
}