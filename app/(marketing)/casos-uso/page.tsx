import { Metadata } from "next"
import Image from "next/image"
import { Star, Quote, TrendingUp, Users, Clock, Package, FileText, BarChart3 } from "lucide-react"

export const metadata: Metadata = {
  title: "Casos de Éxito | Axiomaprint - Historias de Transformación Digital",
  description: "Descubre cómo empresas de impresión han transformado sus negocios con Axiomaprint. Casos reales, resultados medibles.",
}

const caseStudies = [
  {
    company: "PrintMaster Barcelona",
    industry: "Imprenta Digital",
    size: "50-100 empleados",
    logo: "/api/placeholder/120/60",
    challenge: "Gestión manual de más de 500 pedidos mensuales con errores frecuentes en facturación",
    solution: "Implementación completa de Axiomaprint con automatización de flujos de trabajo",
    results: [
      { metric: "85%", label: "Reducción en errores de facturación" },
      { metric: "3x", label: "Velocidad de procesamiento de pedidos" },
      { metric: "40%", label: "Ahorro en costes operativos" }
    ],
    testimonial: "Axiomaprint ha revolucionado nuestra forma de trabajar. Lo que antes nos llevaba horas, ahora lo hacemos en minutos.",
    author: "Carlos Mendoza",
    role: "Director General",
    image: "/api/placeholder/64/64"
  },
  {
    company: "Express Copy Madrid",
    industry: "Copistería y Reprografía",
    size: "10-25 empleados",
    logo: "/api/placeholder/120/60",
    challenge: "Dificultad para controlar inventario en múltiples ubicaciones",
    solution: "Sistema cloud centralizado con gestión de stock en tiempo real",
    results: [
      { metric: "60%", label: "Reducción en roturas de stock" },
      { metric: "2x", label: "Mejora en rotación de inventario" },
      { metric: "25%", label: "Incremento en ventas" }
    ],
    testimonial: "El control de inventario multi-sede de Axiomaprint nos ha permitido optimizar nuestras compras y reducir desperdicios significativamente.",
    author: "Laura Fernández",
    role: "Directora de Operaciones",
    image: "/api/placeholder/64/64"
  },
  {
    company: "Gráficas del Norte",
    industry: "Artes Gráficas Industrial",
    size: "100-200 empleados",
    logo: "/api/placeholder/120/60",
    challenge: "Falta de visibilidad en métricas clave y rentabilidad por proyecto",
    solution: "Dashboard analytics con KPIs personalizados y análisis de rentabilidad",
    results: [
      { metric: "45%", label: "Aumento en margen de beneficio" },
      { metric: "90%", label: "Visibilidad en tiempo real" },
      { metric: "35%", label: "Mejora en toma de decisiones" }
    ],
    testimonial: "Los dashboards de Axiomaprint nos dan una visión clara del negocio. Ahora tomamos decisiones basadas en datos, no en intuiciones.",
    author: "Miguel Ángel Torres",
    role: "CEO",
    image: "/api/placeholder/64/64"
  }
]

const industries = [
  {
    name: "Imprentas Digitales",
    icon: FileText,
    description: "Gestión integral de pedidos, presupuestos y producción digital",
    benefits: ["Cálculo automático de costes", "Gestión de archivos", "Tracking de pedidos"]
  },
  {
    name: "Copisterías",
    icon: Package,
    description: "Control de servicios múltiples y atención al cliente ágil",
    benefits: ["TPV integrado", "Gestión de colas", "Servicios adicionales"]
  },
  {
    name: "Grandes Formatos",
    icon: TrendingUp,
    description: "Proyectos complejos con múltiples fases y materiales",
    benefits: ["Cálculo de materiales", "Planificación de proyectos", "Control de calidad"]
  },
  {
    name: "Packaging",
    icon: Package,
    description: "Producción personalizada y gestión de especificaciones técnicas",
    benefits: ["Fichas técnicas", "Control de versiones", "Trazabilidad completa"]
  },
  {
    name: "Serigrafía",
    icon: Users,
    description: "Pedidos personalizados y gestión de múltiples técnicas",
    benefits: ["Gestión de pantallas", "Control de tintas", "Histórico de trabajos"]
  },
  {
    name: "Editorial",
    icon: BarChart3,
    description: "Publicaciones periódicas y gestión de tiradas",
    benefits: ["Gestión de suscripciones", "Control de distribución", "Análisis de ventas"]
  }
]

const testimonials = [
  {
    quote: "Implementar Axiomaprint fue la mejor decisión que tomamos. ROI en menos de 3 meses.",
    author: "Ana Martínez",
    role: "CFO, ImpresionesPlus",
    rating: 5
  },
  {
    quote: "El soporte técnico es excepcional. Siempre disponibles cuando los necesitamos.",
    author: "Roberto Silva",
    role: "IT Manager, PrintSolutions",
    rating: 5
  },
  {
    quote: "La curva de aprendizaje es mínima. Mi equipo adoptó el sistema en días.",
    author: "Carmen López",
    role: "Directora, CopyCenter",
    rating: 5
  }
]

export default function CasosUsoPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="relative overflow-hidden bg-gradient-to-br from-blue-50 to-indigo-100 py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
              Casos de Éxito
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Descubre cómo empresas como la tuya han transformado sus operaciones
              y multiplicado sus resultados con Axiomaprint.
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-32 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center mb-16">
          <h2 className="text-base font-semibold leading-7 text-blue-600">
            Resultados reales
          </h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Historias de transformación digital
          </p>
        </div>

        <div className="space-y-16">
          {caseStudies.map((study, index) => (
            <div key={index} className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
              <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="h-16 w-32 bg-gray-100 rounded flex items-center justify-center">
                      <span className="text-sm text-gray-500">{study.company}</span>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">{study.industry}</p>
                      <p className="text-xs text-gray-400">{study.size}</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <h3 className="text-sm font-semibold text-gray-900 mb-2">Desafío</h3>
                      <p className="text-sm text-gray-600">{study.challenge}</p>
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-gray-900 mb-2">Solución</h3>
                      <p className="text-sm text-gray-600">{study.solution}</p>
                    </div>
                  </div>

                  <blockquote className="mt-6 border-l-4 border-blue-600 pl-4 py-2">
                    <p className="text-gray-700 italic">"{study.testimonial}"</p>
                    <footer className="mt-2">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-gray-200"></div>
                        <div>
                          <p className="text-sm font-semibold text-gray-900">{study.author}</p>
                          <p className="text-xs text-gray-500">{study.role}</p>
                        </div>
                      </div>
                    </footer>
                  </blockquote>
                </div>

                <div className="lg:col-span-1">
                  <h3 className="text-sm font-semibold text-gray-900 mb-4">Resultados clave</h3>
                  <div className="space-y-4">
                    {study.results.map((result, idx) => (
                      <div key={idx} className="text-center p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg">
                        <p className="text-3xl font-bold text-blue-600">{result.metric}</p>
                        <p className="text-sm text-gray-600 mt-1">{result.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gray-50 py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Soluciones por industria
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Axiomaprint se adapta a las necesidades específicas de cada sector
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry, index) => {
              const Icon = industry.icon
              return (
                <div key={index} className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm hover:shadow-lg transition-shadow">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600 text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900">{industry.name}</h3>
                  </div>
                  <p className="text-sm text-gray-600 mb-4">{industry.description}</p>
                  <ul className="space-y-2">
                    {industry.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-start text-sm text-gray-500">
                        <span className="mr-2 text-blue-600">✓</span>
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Lo que dicen nuestros clientes
            </h2>
            <div className="mt-12 grid gap-8 sm:grid-cols-3">
              {testimonials.map((testimonial, index) => (
                <div key={index} className="rounded-lg bg-white/10 backdrop-blur p-6">
                  <div className="flex gap-1 mb-3">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-sm text-white/90 mb-4">"{testimonial.quote}"</p>
                  <div>
                    <p className="text-sm font-semibold text-white">{testimonial.author}</p>
                    <p className="text-xs text-white/70">{testimonial.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-32 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Comienza tu historia de éxito
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Únete a las empresas que ya han transformado su negocio con Axiomaprint
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contacto"
              className="rounded-lg bg-blue-600 px-6 py-3 text-base font-semibold text-white shadow-sm hover:bg-blue-700 transition-colors"
            >
              Solicitar demo personalizada
            </a>
            <a
              href="/precios"
              className="rounded-lg bg-white px-6 py-3 text-base font-semibold text-blue-600 border-2 border-blue-600 hover:bg-blue-50 transition-colors"
            >
              Ver planes disponibles
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}