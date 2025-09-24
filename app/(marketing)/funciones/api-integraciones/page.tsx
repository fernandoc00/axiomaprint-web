import { Metadata } from "next"
import {
  Code,
  Plug,
  Zap,
  Layers,
  Globe,
  Shield,
  Clock,
  Webhook,
  ArrowRight,
  CheckCircle,
  Database,
  Cloud,
  Settings,
  Users,
  FileCode,
  Terminal,
  Link,
  Smartphone,
  Monitor,
  Server,
  GitBranch
} from "lucide-react"

export const metadata: Metadata = {
  title: "API e Integraciones | Axiomaprint - Conectividad Total",
  description: "API REST completa y 100+ integraciones nativas. Conecta Axiomaprint con cualquier sistema. SDKs oficiales, webhooks bidireccionales y documentación completa.",
}

const apiFeatures = [
  {
    icon: Code,
    title: "API REST Completa",
    description: "API moderna basada en REST con documentación OpenAPI y rate limiting empresarial.",
    capabilities: ["OpenAPI 3.0", "Rate limiting", "Versionado", "OAuth 2.0"]
  },
  {
    icon: Webhook,
    title: "Webhooks Inteligentes",
    description: "Recibe notificaciones en tiempo real de cualquier evento en tu sistema.",
    capabilities: ["Tiempo real", "Filtros eventos", "Retry automático", "Logs completos"]
  },
  {
    icon: Shield,
    title: "Seguridad Avanzada",
    description: "Autenticación robusta con JWT, API keys y OAuth2 para máxima seguridad.",
    capabilities: ["JWT tokens", "API keys", "OAuth 2.0", "HTTPS obligatorio"]
  },
  {
    icon: FileCode,
    title: "SDKs Oficiales",
    description: "Librerías oficiales para los lenguajes más populares con examples y guías.",
    capabilities: ["Python SDK", "JavaScript SDK", "PHP SDK", "C# SDK"]
  },
  {
    icon: Database,
    title: "Sincronización Bidireccional",
    description: "Datos sincronizados automáticamente entre Axiomaprint y tus sistemas externos.",
    capabilities: ["Sync tiempo real", "Conflict resolution", "Bulk operations", "Delta sync"]
  },
  {
    icon: Clock,
    title: "Procesamiento Asíncrono",
    description: "Maneja operaciones pesadas con colas y procesamiento en background.",
    capabilities: ["Job queues", "Background tasks", "Progress tracking", "Error handling"]
  }
]

const integrationCategories = [
  {
    category: "Contabilidad",
    icon: Database,
    description: "Sincronización automática con software contable",
    integrations: [
      { name: "Contaplus", type: "Nativa", features: ["Asientos automáticos", "Plan contable", "Balances"] },
      { name: "A3CON", type: "Nativa", features: ["Sincronización completa", "Multi-empresa", "Reporting"] },
      { name: "Sage", type: "API", features: ["Facturación", "Contabilidad", "Nóminas"] },
      { name: "QuickBooks", type: "API", features: ["International", "Multi-moneda", "Inventario"] }
    ]
  },
  {
    category: "E-commerce",
    icon: Globe,
    description: "Conecta con plataformas de comercio electrónico",
    integrations: [
      { name: "Shopify", type: "Nativa", features: ["Productos", "Pedidos", "Inventario sincronizado"] },
      { name: "WooCommerce", type: "Plugin", features: ["WordPress integration", "Payments", "Shipping"] },
      { name: "PrestaShop", type: "Módulo", features: ["Catálogo completo", "Gestión stock", "Multi-tienda"] },
      { name: "Magento", type: "API", features: ["Enterprise features", "B2B", "Multi-store"] }
    ]
  },
  {
    category: "CRM/ERP",
    icon: Users,
    description: "Integración con sistemas empresariales",
    integrations: [
      { name: "Salesforce", type: "API", features: ["Leads", "Oportunidades", "Cuentas"] },
      { name: "HubSpot", type: "Nativa", features: ["Marketing", "Sales", "Service"] },
      { name: "Microsoft Dynamics", type: "API", features: ["ERP completo", "CRM", "Supply chain"] },
      { name: "SAP Business One", type: "API", features: ["Financials", "Sales", "Purchasing"] }
    ]
  },
  {
    category: "Pagos",
    icon: Zap,
    description: "Procesamiento de pagos y gateways",
    integrations: [
      { name: "Stripe", type: "Nativa", features: ["Pagos online", "Suscripciones", "Multi-moneda"] },
      { name: "PayPal", type: "API", features: ["Express checkout", "Recurring", "Mobile"] },
      { name: "Redsys", type: "Nativa", features: ["Tarjetas españolas", "Bizum", "Transferencias"] },
      { name: "Square", type: "API", features: ["POS integration", "Inventory", "Analytics"] }
    ]
  }
]

const developerTools = [
  {
    tool: "Documentación Interactiva",
    description: "Explora y prueba la API directamente desde el navegador",
    features: ["Swagger UI", "Ejemplos en vivo", "Try it out", "Code samples"]
  },
  {
    tool: "Postman Collection",
    description: "Colección completa de endpoints para testing rápido",
    features: ["Todas las rutas", "Ambientes configurados", "Tests incluidos", "Auto-update"]
  },
  {
    tool: "CLI Tool",
    description: "Herramienta de línea de comandos para desarrolladores",
    features: ["Scaffolding", "Data migration", "Bulk operations", "Testing tools"]
  },
  {
    tool: "Sandbox Environment",
    description: "Entorno de pruebas completo para desarrollo",
    features: ["Datos sintéticos", "Rate limit relajado", "Logs detallados", "Reset fácil"]
  }
]

const useCaseExamples = [
  {
    title: "E-commerce Automatizado",
    description: "Sincroniza automáticamente pedidos de tu tienda online con facturación",
    steps: [
      "Pedido confirmado en Shopify",
      "Webhook notifica a Axiomaprint",
      "Factura generada automáticamente",
      "Stock actualizado en tiempo real"
    ]
  },
  {
    title: "Contabilidad Integrada",
    description: "Envía asientos contables automáticamente a tu software contable",
    steps: [
      "Factura emitida en Axiomaprint",
      "API genera asiento contable",
      "Datos enviados a Contaplus",
      "Conciliación automática"
    ]
  },
  {
    title: "CRM Unificado",
    description: "Mantén clientes sincronizados entre Axiomaprint y tu CRM",
    steps: [
      "Nuevo cliente en Salesforce",
      "Webhook sincroniza datos",
      "Cliente creado en Axiomaprint",
      "Facturas visibles en CRM"
    ]
  }
]

export default function ApiIntegracionesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-white">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-indigo-900 to-purple-900 py-32">
        <div className="absolute inset-0 bg-grid-white/5"></div>
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
              API e Integraciones
            </h1>
            <p className="mt-6 text-lg leading-8 text-indigo-200">
              Conecta Axiomaprint con cualquier sistema. API REST completa,
              100+ integraciones nativas y herramientas developer-friendly.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <a
                href="/contacto"
                className="rounded-lg bg-white px-6 py-3 text-base font-semibold text-indigo-900 shadow-sm hover:bg-indigo-50 transition-colors"
              >
                Ver documentación
              </a>
              <a
                href="/precios"
                className="text-base font-semibold leading-6 text-white hover:text-indigo-200 transition-colors"
              >
                Precios API <ArrowRight className="inline w-4 h-4 ml-1" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="bg-white py-12">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-indigo-900">100+</div>
              <div className="text-sm text-indigo-600">Integraciones nativas</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-indigo-900">99.9%</div>
              <div className="text-sm text-indigo-600">Uptime API</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-indigo-900">&lt;200ms</div>
              <div className="text-sm text-indigo-600">Respuesta promedio</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-indigo-900">10M+</div>
              <div className="text-sm text-indigo-600">Requests/día</div>
            </div>
          </div>
        </div>
      </div>

      {/* API Features */}
      <div className="py-16 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:text-center mb-16">
            <h2 className="text-base font-semibold leading-7 text-indigo-600">
              API de última generación
            </h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-indigo-900 sm:text-4xl">
              Conectividad sin límites
            </p>
            <p className="mt-6 text-lg leading-8 text-indigo-600">
              Diseñada para desarrolladores, escalable para empresas,
              nuestra API REST te da acceso completo a toda la funcionalidad.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {apiFeatures.map((feature, index) => {
              const Icon = feature.icon
              return (
                <div
                  key={index}
                  className="relative rounded-2xl border border-indigo-200 bg-white p-8 shadow-sm transition-all duration-300 hover:border-indigo-400 hover:shadow-lg"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-indigo-100">
                    <Icon className="h-6 w-6 text-indigo-600" />
                  </div>
                  <h3 className="mt-6 text-lg font-semibold text-indigo-900">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-indigo-600 mb-4">
                    {feature.description}
                  </p>
                  <ul className="space-y-1">
                    {feature.capabilities.map((capability, capIndex) => (
                      <li key={capIndex} className="flex items-center text-sm text-indigo-700">
                        <CheckCircle className="w-3 h-3 text-green-600 mr-2" />
                        {capability}
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Integration Categories */}
      <div className="bg-indigo-50 py-16 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-indigo-900 sm:text-4xl">
              Integraciones por categoría
            </h2>
            <p className="mt-6 text-lg leading-8 text-indigo-600">
              Conecta con los sistemas que ya usas. Configuración automática
              y sincronización bidireccional garantizada.
            </p>
          </div>

          <div className="space-y-12">
            {integrationCategories.map((category, categoryIndex) => {
              const CategoryIcon = category.icon
              return (
                <div key={categoryIndex} className="bg-white rounded-2xl border border-indigo-200 p-8 shadow-sm">
                  <div className="flex items-center mb-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-indigo-100 mr-4">
                      <CategoryIcon className="h-6 w-6 text-indigo-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-indigo-900">{category.category}</h3>
                      <p className="text-indigo-600">{category.description}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {category.integrations.map((integration, integrationIndex) => (
                      <div key={integrationIndex} className="border border-indigo-100 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-semibold text-indigo-900">{integration.name}</h4>
                          <span className="text-xs px-2 py-1 bg-indigo-100 text-indigo-700 rounded-full">
                            {integration.type}
                          </span>
                        </div>
                        <ul className="space-y-1">
                          {integration.features.map((feature, featureIndex) => (
                            <li key={featureIndex} className="text-sm text-indigo-600">
                              • {feature}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Developer Tools */}
      <div className="py-16 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-indigo-900 sm:text-4xl">
              Herramientas para desarrolladores
            </h2>
            <p className="mt-6 text-lg leading-8 text-indigo-600">
              Todo lo que necesitas para integrar rápidamente.
              Documentación, SDKs, herramientas y soporte técnico especializado.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
            {developerTools.map((tool, index) => (
              <div key={index} className="rounded-2xl border border-indigo-200 bg-white p-8 shadow-sm">
                <h3 className="text-xl font-bold text-indigo-900 mb-4">{tool.tool}</h3>
                <p className="text-indigo-600 mb-6">{tool.description}</p>
                <div className="grid grid-cols-2 gap-2">
                  {tool.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="text-sm text-indigo-700 bg-indigo-50 px-3 py-1 rounded">
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Use Case Examples */}
      <div className="bg-indigo-50 py-16 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-indigo-900 sm:text-4xl">
              Casos de uso reales
            </h2>
            <p className="mt-6 text-lg leading-8 text-indigo-600">
              Ejemplos prácticos de cómo las integraciones automatizan
              procesos y eliminan trabajo manual.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {useCaseExamples.map((useCase, index) => (
              <div key={index} className="rounded-2xl border border-indigo-200 bg-white p-8 shadow-sm">
                <h3 className="text-xl font-bold text-indigo-900 mb-4">{useCase.title}</h3>
                <p className="text-indigo-600 mb-6">{useCase.description}</p>
                <div className="space-y-3">
                  {useCase.steps.map((step, stepIndex) => (
                    <div key={stepIndex} className="flex items-center">
                      <div className="flex-shrink-0 w-6 h-6 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 text-sm font-semibold mr-3">
                        {stepIndex + 1}
                      </div>
                      <div className="text-sm text-indigo-700">{step}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Code Example Section */}
      <div className="py-16 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold text-indigo-900 mb-6">
                Integración en minutos, no semanas
              </h3>
              <p className="text-lg text-indigo-700 mb-8">
                Nuestra API REST es intuitiva y está completamente documentada.
                Con SDKs oficiales y ejemplos de código, integrar es pan comido.
              </p>
              <div className="space-y-4">
                <div className="flex items-center">
                  <Terminal className="w-5 h-5 text-indigo-600 mr-3" />
                  <span className="text-indigo-800">SDKs oficiales para Python, PHP, JS, C#</span>
                </div>
                <div className="flex items-center">
                  <FileCode className="w-5 h-5 text-indigo-600 mr-3" />
                  <span className="text-indigo-800">Ejemplos de código para casos comunes</span>
                </div>
                <div className="flex items-center">
                  <GitBranch className="w-5 h-5 text-indigo-600 mr-3" />
                  <span className="text-indigo-800">Versionado semántico y backward compatibility</span>
                </div>
                <div className="flex items-center">
                  <Users className="w-5 h-5 text-indigo-600 mr-3" />
                  <span className="text-indigo-800">Soporte técnico especializado 24/7</span>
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
                    <span className="text-blue-400">POST</span> /api/v1/invoices
                  </div>
                  <div className="mt-2 text-slate-300">
                    {`{
  "customer_id": 123,
  "items": [
    {
      "product": "Servicio consulting",
      "quantity": 10,
      "price": 150.00
    }
  ],
  "auto_send": true
}`}
                  </div>
                </div>
              </div>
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
                "La API de Axiomaprint es la más completa y fácil de usar que hemos integrado.
                En 2 días teníamos sincronizado nuestro e-commerce con la contabilidad.
                El ahorro en tiempo de desarrollo ha sido increíble."
              </blockquote>
              <div className="mt-8">
                <div className="font-semibold text-white">David Torres</div>
                <div className="text-indigo-300">CTO, TechCommerce Solutions</div>
                <div className="text-indigo-400 text-sm mt-2">20+ integraciones • 2 días setup</div>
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
              ¿Listo para conectar todo tu ecosistema?
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-indigo-200">
              Explora nuestra API, prueba las integraciones y descubre
              cómo automatizar completamente tus procesos empresariales.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contacto"
                className="rounded-lg bg-white px-6 py-3 text-base font-semibold text-indigo-900 shadow-sm hover:bg-indigo-50 transition-colors"
              >
                Ver documentación API
              </a>
              <a
                href="/precios"
                className="rounded-lg border border-white px-6 py-3 text-base font-semibold text-white hover:bg-white hover:text-indigo-900 transition-colors"
              >
                Precios integraciones
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}