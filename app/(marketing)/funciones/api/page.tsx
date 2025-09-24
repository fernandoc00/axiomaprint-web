import { Metadata } from "next"
import {
  Code,
  Database,
  Globe,
  Shield,
  Zap,
  Terminal,
  ArrowRight,
  CheckCircle,
  Clock,
  Users,
  FileCode,
  Link,
  Server,
  Layers,
  Settings,
  Activity,
  Lock
} from "lucide-react"

export const metadata: Metadata = {
  title: "API | Axiomaprint - API REST Completa para Desarrolladores",
  description: "API REST moderna y completa. Documentación interactiva, SDKs oficiales, autenticación segura y soporte técnico especializado para desarrolladores.",
}

const apiOverview = [
  {
    icon: Code,
    title: "API REST Moderna",
    description: "Endpoints RESTful que siguen estándares de la industria con documentación OpenAPI 3.0.",
    features: ["OpenAPI 3.0", "JSON responses", "HTTP status codes", "Semantic versioning"]
  },
  {
    icon: Shield,
    title: "Seguridad Empresarial",
    description: "Autenticación robusta con múltiples métodos y permisos granulares por endpoint.",
    features: ["Bearer tokens", "OAuth 2.0", "API keys", "Scoped permissions"]
  },
  {
    icon: Zap,
    title: "Alto Rendimiento",
    description: "Respuestas ultrarrápidas con caching inteligente y rate limiting configurable.",
    features: ["< 100ms response", "Smart caching", "Rate limiting", "99.99% uptime"]
  },
  {
    icon: FileCode,
    title: "SDKs Oficiales",
    description: "Librerías oficiales mantenidas para integración rápida en cualquier lenguaje.",
    features: ["Python SDK", "JavaScript/Node", "PHP Library", "C# .NET"]
  }
]

const coreEndpoints = [
  {
    category: "Clientes",
    description: "Gestión completa de clientes y contactos",
    color: "bg-blue-50 border-blue-200",
    endpoints: [
      { method: "GET", path: "/customers", description: "Listar clientes con filtros avanzados" },
      { method: "POST", path: "/customers", description: "Crear nuevo cliente" },
      { method: "PUT", path: "/customers/{id}", description: "Actualizar información de cliente" },
      { method: "GET", path: "/customers/{id}/invoices", description: "Historial de facturas del cliente" }
    ]
  },
  {
    category: "Facturas",
    description: "Creación y gestión de facturas",
    color: "bg-green-50 border-green-200",
    endpoints: [
      { method: "GET", path: "/invoices", description: "Listar facturas con paginación" },
      { method: "POST", path: "/invoices", description: "Crear nueva factura" },
      { method: "PUT", path: "/invoices/{id}/send", description: "Enviar factura por email" },
      { method: "GET", path: "/invoices/{id}/pdf", description: "Generar y descargar PDF" }
    ]
  },
  {
    category: "Productos",
    description: "Catálogo de productos e inventario",
    color: "bg-purple-50 border-purple-200",
    endpoints: [
      { method: "GET", path: "/products", description: "Catálogo completo de productos" },
      { method: "POST", path: "/products", description: "Crear nuevo producto" },
      { method: "PUT", path: "/products/{id}/stock", description: "Actualizar niveles de inventario" },
      { method: "GET", path: "/products/low-stock", description: "Productos con stock bajo" }
    ]
  },
  {
    category: "Pagos",
    description: "Procesamiento y seguimiento de pagos",
    color: "bg-orange-50 border-orange-200",
    endpoints: [
      { method: "GET", path: "/payments", description: "Historial completo de pagos" },
      { method: "POST", path: "/payments", description: "Registrar nuevo pago" },
      { method: "GET", path: "/payments/pending", description: "Pagos pendientes de cobro" },
      { method: "POST", path: "/payments/{id}/refund", description: "Procesar reembolso" }
    ]
  }
]

const developerResources = [
  {
    title: "Documentación Interactiva",
    description: "Explora y prueba todos los endpoints directamente desde tu navegador",
    icon: Globe,
    features: ["Swagger UI integrado", "Try it out functionality", "Response examples", "Schema validation"],
    cta: "Explorar API Docs"
  },
  {
    title: "Postman Collection",
    description: "Colección completa para testing rápido y prototipado",
    icon: Terminal,
    features: ["Pre-configured requests", "Environment setup", "Automated tests", "Team collaboration"],
    cta: "Descargar Collection"
  },
  {
    title: "Code Examples",
    description: "Ejemplos completos en múltiples lenguajes de programación",
    icon: FileCode,
    features: ["Python examples", "JavaScript samples", "PHP snippets", "cURL commands"],
    cta: "Ver Ejemplos"
  },
  {
    title: "Webhooks Integration",
    description: "Recibe notificaciones en tiempo real de eventos importantes",
    icon: Link,
    features: ["20+ event types", "Secure signatures", "Retry logic", "Real-time delivery"],
    cta: "Configurar Webhooks"
  }
]

const useCaseScenarios = [
  {
    title: "Aplicación Móvil",
    description: "Integra tu app móvil con funcionalidad completa de facturación",
    steps: ["Autenticación OAuth", "Sincronización de datos", "Operaciones offline", "Push notifications"],
    result: "App nativa con todas las funcionalidades"
  },
  {
    title: "Integración E-commerce",
    description: "Conecta tu tienda online para facturación automática",
    steps: ["Webhook de pedidos", "Creación automática facturas", "Actualización de inventario", "Notificaciones de pago"],
    result: "Proceso completamente automatizado"
  },
  {
    title: "Dashboard Personalizado",
    description: "Crea dashboards específicos para tu organización",
    steps: ["Extracción de métricas", "Visualizaciones custom", "Reportes programados", "Alertas automáticas"],
    result: "Business Intelligence a medida"
  }
]

const stats = [
  { number: "50+", label: "Endpoints disponibles", sublabel: "Funcionalidad completa" },
  { number: "99.99%", label: "API Uptime", sublabel: "Disponibilidad garantizada" },
  { number: "< 100ms", label: "Tiempo respuesta", sublabel: "Performance optimizado" },
  { number: "24/7", label: "Soporte técnico", sublabel: "Para integraciones críticas" }
]

export default function ApiPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-white">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-indigo-900 to-purple-900 py-32">
        <div className="absolute inset-0 bg-grid-white/5"></div>
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
              API REST
            </h1>
            <p className="mt-6 text-lg leading-8 text-indigo-200">
              API moderna y completa para desarrolladores. Documentación interactiva,
              SDKs oficiales, autenticación segura y soporte técnico especializado.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <a
                href="/contacto"
                className="rounded-lg bg-white px-6 py-3 text-base font-semibold text-indigo-900 shadow-sm hover:bg-indigo-50 transition-colors"
              >
                Explorar API Docs
              </a>
              <a
                href="/precios"
                className="text-base font-semibold leading-6 text-white hover:text-indigo-200 transition-colors"
              >
                Ver precios <ArrowRight className="inline w-4 h-4 ml-1" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="bg-white py-12">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl font-bold text-indigo-900">{stat.number}</div>
                <div className="text-sm font-medium text-indigo-700">{stat.label}</div>
                <div className="text-xs text-indigo-600">{stat.sublabel}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* API Overview */}
      <div className="py-16 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:text-center mb-16">
            <h2 className="text-base font-semibold leading-7 text-indigo-600">
              API de última generación
            </h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-indigo-900 sm:text-4xl">
              Construida para desarrolladores
            </p>
            <p className="mt-6 text-lg leading-8 text-indigo-600">
              Nuestra API REST sigue las mejores prácticas de la industria,
              ofreciendo una experiencia de desarrollo excepcional.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {apiOverview.map((feature, index) => {
              const Icon = feature.icon
              return (
                <div key={index} className="text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-indigo-100 mb-4">
                    <Icon className="h-8 w-8 text-indigo-600" />
                  </div>
                  <h3 className="text-lg font-bold text-indigo-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-indigo-600 mb-4">
                    {feature.description}
                  </p>
                  <ul className="space-y-1">
                    {feature.features.map((item, itemIndex) => (
                      <li key={itemIndex} className="text-sm text-indigo-700">
                        • {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Code Example */}
      <div className="bg-indigo-50 py-16 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold text-indigo-900 mb-6">
                API intuitiva y bien documentada
              </h3>
              <p className="text-lg text-indigo-700 mb-8">
                Endpoints RESTful que siguen convenciones estándar, respuestas JSON consistentes
                y códigos de estado HTTP apropiados. Perfecta para cualquier stack tecnológico.
              </p>
              <div className="space-y-4">
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
                  <span className="text-indigo-800">Autenticación Bearer Token segura</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
                  <span className="text-indigo-800">Paginación y filtrado avanzado</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
                  <span className="text-indigo-800">Rate limiting inteligente</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
                  <span className="text-indigo-800">Versionado semántico con backward compatibility</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-slate-900 rounded-lg shadow-2xl border border-indigo-200 p-6">
                <div className="flex items-center mb-4">
                  <div className="flex space-x-2">
                    <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                    <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                    <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                  </div>
                  <div className="ml-4 text-slate-400 text-sm font-medium">API Example</div>
                </div>
                <div className="text-green-400 font-mono text-sm">
                  <div className="text-slate-500"># Crear una factura</div>
                  <div className="mt-2">
                    <span className="text-blue-400">curl</span> -X POST \\
                  </div>
                  <div className="text-slate-300">
                    {"  https://api.axiomaprint.com/v1/invoices \\"}
                  </div>
                  <div className="text-slate-300">
                    {'  -H "Authorization: Bearer $API_TOKEN" \\'}
                  </div>
                  <div className="text-slate-300">
                    {'  -H "Content-Type: application/json" \\'}
                  </div>
                  <div className="text-slate-300">
                    {'  -d \'{'}
                  </div>
                  <div className="text-slate-300 ml-4">
                    {'"customer_id": 123,'}
                  </div>
                  <div className="text-slate-300 ml-4">
                    {'"amount": 150.00,'}
                  </div>
                  <div className="text-slate-300 ml-4">
                    {'"currency": "EUR",'}
                  </div>
                  <div className="text-slate-300 ml-4">
                    {'"due_date": "2024-02-15"'}
                  </div>
                  <div className="text-slate-300">
                    {"  }' "}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Core Endpoints */}
      <div className="py-16 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-indigo-900 sm:text-4xl">
              Endpoints principales
            </h2>
            <p className="mt-6 text-lg leading-8 text-indigo-600">
              Acceso completo a toda la funcionalidad de Axiomaprint
              mediante endpoints RESTful bien organizados y documentados.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {coreEndpoints.map((category, index) => (
              <div key={index} className={`rounded-2xl border p-8 shadow-sm ${category.color}`}>
                <h3 className="text-xl font-bold text-indigo-900 mb-2">{category.category}</h3>
                <p className="text-indigo-600 mb-6">{category.description}</p>
                <div className="space-y-3">
                  {category.endpoints.map((endpoint, endpointIndex) => (
                    <div key={endpointIndex} className="flex items-start space-x-3">
                      <span className={`inline-flex items-center px-2 py-1 text-xs rounded font-medium ${
                        endpoint.method === 'GET' ? 'bg-green-100 text-green-800' :
                        endpoint.method === 'POST' ? 'bg-blue-100 text-blue-800' :
                        endpoint.method === 'PUT' ? 'bg-orange-100 text-orange-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {endpoint.method}
                      </span>
                      <div className="flex-1">
                        <code className="text-sm font-mono text-indigo-800">{endpoint.path}</code>
                        <p className="text-sm text-indigo-600">{endpoint.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Developer Resources */}
      <div className="bg-indigo-50 py-16 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-indigo-900 sm:text-4xl">
              Recursos para desarrolladores
            </h2>
            <p className="mt-6 text-lg leading-8 text-indigo-600">
              Todo lo que necesitas para integrar rápidamente:
              documentación, herramientas, ejemplos y soporte especializado.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
            {developerResources.map((resource, index) => {
              const Icon = resource.icon
              return (
                <div key={index} className="rounded-2xl border border-indigo-200 bg-white p-8 shadow-sm">
                  <div className="flex items-center mb-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-indigo-100 mr-4">
                      <Icon className="h-6 w-6 text-indigo-600" />
                    </div>
                    <h3 className="text-xl font-bold text-indigo-900">{resource.title}</h3>
                  </div>
                  <p className="text-indigo-600 mb-6">{resource.description}</p>
                  <div className="grid grid-cols-2 gap-2 mb-6">
                    {resource.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="text-sm text-indigo-700 bg-indigo-50 px-3 py-1 rounded">
                        {feature}
                      </div>
                    ))}
                  </div>
                  <a
                    href="/contacto"
                    className="inline-flex items-center text-sm font-medium text-indigo-600 hover:text-indigo-500"
                  >
                    {resource.cta}
                    <ArrowRight className="ml-1 h-4 w-4" />
                  </a>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Use Case Scenarios */}
      <div className="py-16 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-indigo-900 sm:text-4xl">
              Casos de uso comunes
            </h2>
            <p className="mt-6 text-lg leading-8 text-indigo-600">
              Descubre cómo otros desarrolladores están usando nuestra API
              para crear soluciones innovadoras.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {useCaseScenarios.map((useCase, index) => (
              <div key={index} className="rounded-2xl border border-indigo-200 bg-white p-8 shadow-sm">
                <h3 className="text-xl font-bold text-indigo-900 mb-4">{useCase.title}</h3>
                <p className="text-indigo-600 mb-6">{useCase.description}</p>
                <div className="space-y-3 mb-6">
                  {useCase.steps.map((step, stepIndex) => (
                    <div key={stepIndex} className="flex items-center">
                      <div className="flex-shrink-0 w-6 h-6 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 text-sm font-semibold mr-3">
                        {stepIndex + 1}
                      </div>
                      <div className="text-sm text-indigo-700">{step}</div>
                    </div>
                  ))}
                </div>
                <div className="border-t border-indigo-100 pt-4">
                  <div className="text-sm font-medium text-indigo-900">Resultado:</div>
                  <div className="text-sm text-indigo-600">{useCase.result}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Security & Performance */}
      <div className="bg-indigo-50 py-16 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8 items-center">
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-indigo-100 mb-4">
                <Shield className="h-8 w-8 text-indigo-600" />
              </div>
              <h3 className="text-lg font-bold text-indigo-900 mb-2">
                Seguridad Avanzada
              </h3>
              <p className="text-indigo-600">
                OAuth 2.0, API keys, HTTPS obligatorio y permisos granulares
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-indigo-100 mb-4">
                <Zap className="h-8 w-8 text-indigo-600" />
              </div>
              <h3 className="text-lg font-bold text-indigo-900 mb-2">
                Alto Rendimiento
              </h3>
              <p className="text-indigo-600">
                Respuestas &lt;100ms, caching inteligente y 99.99% uptime
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-indigo-100 mb-4">
                <Users className="h-8 w-8 text-indigo-600" />
              </div>
              <h3 className="text-lg font-bold text-indigo-900 mb-2">
                Soporte Especializado
              </h3>
              <p className="text-indigo-600">
                Equipo técnico dedicado disponible 24/7 para desarrolladores
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Testimonial */}
      <div className="py-16 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <div className="rounded-3xl bg-indigo-900 px-8 py-16">
              <blockquote className="text-xl font-medium text-white sm:text-2xl">
                "La API de Axiomaprint es excepcional. Documentación clara, respuestas consistentes
                y un rendimiento impecable. En 2 días teníamos nuestra aplicación móvil completamente
                integrada. Es la mejor API de facturación que he usado."
              </blockquote>
              <div className="mt-8">
                <div className="font-semibold text-white">Alex Chen</div>
                <div className="text-indigo-300">Senior Developer, FinTech Solutions</div>
                <div className="text-indigo-400 text-sm mt-2">25+ endpoints integrados • App iOS/Android</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-indigo-900 to-purple-900 py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              ¿Listo para construir con nuestra API?
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-indigo-200">
              Explora la documentación completa, prueba endpoints en vivo
              y comienza tu integración hoy mismo.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contacto"
                className="rounded-lg bg-white px-6 py-3 text-base font-semibold text-indigo-900 shadow-sm hover:bg-indigo-50 transition-colors"
              >
                Explorar documentación
              </a>
              <a
                href="/precios"
                className="rounded-lg border border-white px-6 py-3 text-base font-semibold text-white hover:bg-white hover:text-indigo-900 transition-colors"
              >
                Ver precios API
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}