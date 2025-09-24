import { Metadata } from "next"
import {
  Code,
  Webhook,
  Terminal,
  FileCode,
  Globe,
  Shield,
  Zap,
  Database,
  ArrowRight,
  CheckCircle,
  Clock,
  Bell,
  Settings,
  Link,
  GitBranch,
  Play,
  Pause,
  RotateCcw,
  AlertCircle,
  Activity,
  Server,
  Lock
} from "lucide-react"

export const metadata: Metadata = {
  title: "API & Webhooks | Axiomaprint - Desarrollo e Integración Técnica",
  description: "API REST completa, webhooks bidireccionales y herramientas para desarrolladores. OpenAPI 3.0, SDKs oficiales, documentación interactiva y soporte técnico.",
}

const apiFeatures = [
  {
    icon: Code,
    title: "API REST Completa",
    description: "Acceso completo a toda la funcionalidad mediante endpoints RESTful bien documentados.",
    specs: ["OpenAPI 3.0", "JSON responses", "HTTP status codes", "Rate limiting"]
  },
  {
    icon: FileCode,
    title: "SDKs Oficiales",
    description: "Librerías oficiales para integración rápida en los lenguajes más populares.",
    specs: ["Python SDK", "JavaScript/Node", "PHP Library", "C# .NET"]
  },
  {
    icon: Terminal,
    title: "CLI Tool",
    description: "Herramienta de línea de comandos para automatización y operaciones batch.",
    specs: ["Bulk operations", "Data migration", "Automated testing", "CI/CD integration"]
  },
  {
    icon: Globe,
    title: "Documentación Interactiva",
    description: "Explora y prueba todos los endpoints directamente desde el navegador.",
    specs: ["Swagger UI", "Try it out", "Code examples", "Response schemas"]
  }
]

const webhookFeatures = [
  {
    icon: Bell,
    title: "Eventos en Tiempo Real",
    description: "Recibe notificaciones instantáneas de cualquier evento en tu sistema.",
    events: ["invoice.created", "payment.received", "customer.updated", "product.sold"]
  },
  {
    icon: Shield,
    title: "Seguridad Avanzada",
    description: "Verificación de signatures y encriptación para máxima seguridad.",
    security: ["HMAC signatures", "SSL/TLS", "IP whitelisting", "Token validation"]
  },
  {
    icon: RotateCcw,
    title: "Retry Logic",
    description: "Reintenta automáticamente envíos fallidos con backoff exponencial.",
    reliability: ["Auto-retry", "Exponential backoff", "Dead letter queue", "Manual retry"]
  },
  {
    icon: Activity,
    title: "Monitoring & Logs",
    description: "Monitorización completa con logs detallados y métricas en tiempo real.",
    monitoring: ["Delivery status", "Response times", "Error tracking", "Analytics"]
  }
]

const endpointCategories = [
  {
    category: "Clientes",
    endpoint: "/api/v1/customers",
    methods: ["GET", "POST", "PUT", "DELETE"],
    description: "Gestión completa de clientes y contactos",
    examples: [
      "GET /customers - Listar todos los clientes",
      "POST /customers - Crear nuevo cliente",
      "PUT /customers/{id} - Actualizar cliente",
      "DELETE /customers/{id} - Eliminar cliente"
    ]
  },
  {
    category: "Facturas",
    endpoint: "/api/v1/invoices",
    methods: ["GET", "POST", "PUT"],
    description: "Creación y gestión de facturas",
    examples: [
      "GET /invoices - Listar facturas con filtros",
      "POST /invoices - Crear nueva factura",
      "PUT /invoices/{id}/send - Enviar factura por email",
      "GET /invoices/{id}/pdf - Descargar PDF"
    ]
  },
  {
    category: "Productos",
    endpoint: "/api/v1/products",
    methods: ["GET", "POST", "PUT", "DELETE"],
    description: "Catálogo de productos e inventario",
    examples: [
      "GET /products - Catálogo completo",
      "POST /products - Crear producto",
      "PUT /products/{id}/stock - Actualizar stock",
      "GET /products/low-stock - Productos con stock bajo"
    ]
  },
  {
    category: "Pagos",
    endpoint: "/api/v1/payments",
    methods: ["GET", "POST"],
    description: "Registro y seguimiento de pagos",
    examples: [
      "GET /payments - Historial de pagos",
      "POST /payments - Registrar pago",
      "GET /payments/pending - Pagos pendientes",
      "POST /payments/{id}/refund - Procesar reembolso"
    ]
  }
]

const webhookEvents = [
  {
    event: "invoice.created",
    description: "Se dispara cuando se crea una nueva factura",
    payload: {
      id: "inv_123",
      customer_id: "cust_456",
      amount: 150.00,
      status: "draft",
      created_at: "2024-01-15T10:30:00Z"
    }
  },
  {
    event: "payment.received",
    description: "Se dispara cuando se recibe un pago",
    payload: {
      id: "pay_789",
      invoice_id: "inv_123",
      amount: 150.00,
      method: "credit_card",
      received_at: "2024-01-15T11:30:00Z"
    }
  },
  {
    event: "customer.updated",
    description: "Se dispara cuando se actualiza información de cliente",
    payload: {
      id: "cust_456",
      email: "nuevo@email.com",
      updated_fields: ["email", "phone"],
      updated_at: "2024-01-15T09:15:00Z"
    }
  },
  {
    event: "product.low_stock",
    description: "Se dispara cuando un producto alcanza stock mínimo",
    payload: {
      id: "prod_321",
      name: "Producto ejemplo",
      current_stock: 5,
      minimum_stock: 10,
      triggered_at: "2024-01-15T08:45:00Z"
    }
  }
]

const developerTools = [
  {
    tool: "Postman Collection",
    description: "Colección completa con todos los endpoints configurados",
    features: ["Pre-configured requests", "Environment variables", "Test scripts", "Auto-generated docs"]
  },
  {
    tool: "OpenAPI Spec",
    description: "Especificación completa en formato OpenAPI 3.0",
    features: ["Machine-readable", "Code generation", "Validation", "Documentation"]
  },
  {
    tool: "Webhook Tester",
    description: "Herramienta para probar webhooks en desarrollo",
    features: ["Mock endpoints", "Payload inspector", "Response simulation", "Event replay"]
  },
  {
    tool: "Rate Limit Monitor",
    description: "Dashboard para monitorizar uso de API",
    features: ["Usage analytics", "Rate limit status", "Performance metrics", "Billing insights"]
  }
]

export default function ApiWebhooksPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-white">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-slate-900 to-gray-900 py-32">
        <div className="absolute inset-0 bg-grid-white/5"></div>
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
              API & Webhooks
            </h1>
            <p className="mt-6 text-lg leading-8 text-slate-300">
              API REST completa, webhooks bidireccionales y herramientas developer-friendly.
              Integra Axiomaprint en cualquier aplicación con documentación completa y SDKs oficiales.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <a
                href="/contacto"
                className="rounded-lg bg-white px-6 py-3 text-base font-semibold text-slate-900 shadow-sm hover:bg-slate-50 transition-colors"
              >
                Ver documentación
              </a>
              <a
                href="/precios"
                className="text-base font-semibold leading-6 text-white hover:text-slate-300 transition-colors"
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
              <div className="text-3xl font-bold text-slate-900">99.99%</div>
              <div className="text-sm text-slate-600">API Uptime</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-slate-900">&lt;100ms</div>
              <div className="text-sm text-slate-600">Respuesta promedio</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-slate-900">50+</div>
              <div className="text-sm text-slate-600">Endpoints disponibles</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-slate-900">20+</div>
              <div className="text-sm text-slate-600">Eventos webhook</div>
            </div>
          </div>
        </div>
      </div>

      {/* API Features */}
      <div className="py-16 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:text-center mb-16">
            <h2 className="text-base font-semibold leading-7 text-slate-600">
              API moderna y potente
            </h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Construye integraciones robustas
            </p>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              Nuestra API REST sigue las mejores prácticas de la industria
              con documentación completa, SDKs oficiales y herramientas de desarrollo.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {apiFeatures.map((feature, index) => {
              const Icon = feature.icon
              return (
                <div key={index} className="text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 mb-4">
                    <Icon className="h-8 w-8 text-slate-600" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-slate-600 mb-4">
                    {feature.description}
                  </p>
                  <ul className="space-y-1">
                    {feature.specs.map((spec, specIndex) => (
                      <li key={specIndex} className="text-sm text-slate-700">
                        • {spec}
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
      <div className="bg-slate-50 py-16 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold text-slate-900 mb-6">
                API intuitiva y bien documentada
              </h3>
              <p className="text-lg text-slate-700 mb-8">
                Endpoints RESTful que siguen convenciones estándar, respuestas JSON consistentes
                y códigos de estado HTTP apropiados. Perfecta para cualquier lenguaje de programación.
              </p>
              <div className="space-y-4">
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
                  <span className="text-slate-800">Autenticación Bearer Token</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
                  <span className="text-slate-800">Paginación y filtrado avanzado</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
                  <span className="text-slate-800">Rate limiting y throttling</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
                  <span className="text-slate-800">Versionado semántico</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-slate-900 rounded-lg shadow-2xl border border-slate-700 p-6">
                <div className="flex items-center mb-4">
                  <div className="flex space-x-2">
                    <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                    <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                    <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                  </div>
                  <div className="ml-4 text-slate-400 text-sm font-medium">API Request</div>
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
                    {'  -H "Authorization: Bearer $TOKEN" \\'}
                  </div>
                  <div className="text-slate-300">
                    {'  -H "Content-Type: application/json" \\'}
                  </div>
                  <div className="text-slate-300">
                    {'  -d \'{'}
                  </div>
                  <div className="text-slate-300 ml-4">
                    {'"customer_id": "cust_123",'}
                  </div>
                  <div className="text-slate-300 ml-4">
                    {'"amount": 150.00,'}
                  </div>
                  <div className="text-slate-300 ml-4">
                    {'"currency": "EUR"'}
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

      {/* Endpoints */}
      <div className="py-16 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Endpoints principales
            </h2>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              Acceso completo a todas las funcionalidades mediante
              endpoints RESTful bien organizados y documentados.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {endpointCategories.map((category, index) => (
              <div key={index} className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-slate-900">{category.category}</h3>
                  <code className="text-sm bg-slate-100 px-2 py-1 rounded text-slate-700">
                    {category.endpoint}
                  </code>
                </div>
                <p className="text-slate-600 mb-4">{category.description}</p>
                <div className="flex gap-2 mb-4">
                  {category.methods.map((method, methodIndex) => (
                    <span
                      key={methodIndex}
                      className={`px-2 py-1 text-xs rounded font-medium ${
                        method === 'GET' ? 'bg-green-100 text-green-800' :
                        method === 'POST' ? 'bg-blue-100 text-blue-800' :
                        method === 'PUT' ? 'bg-orange-100 text-orange-800' :
                        'bg-red-100 text-red-800'
                      }`}
                    >
                      {method}
                    </span>
                  ))}
                </div>
                <ul className="space-y-2 text-sm text-slate-600">
                  {category.examples.map((example, exampleIndex) => (
                    <li key={exampleIndex} className="font-mono">
                      {example}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Webhooks Section */}
      <div className="bg-slate-50 py-16 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Webhooks en tiempo real
            </h2>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              Recibe notificaciones instantáneas de eventos importantes.
              Configuración segura con retry automático y monitorización completa.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 mb-16">
            {webhookFeatures.map((feature, index) => {
              const Icon = feature.icon
              const items = feature.events || feature.security || feature.reliability || feature.monitoring
              return (
                <div key={index} className="text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 mb-4">
                    <Icon className="h-8 w-8 text-slate-600" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-slate-600 mb-4">
                    {feature.description}
                  </p>
                  <ul className="space-y-1">
                    {items.map((item, itemIndex) => (
                      <li key={itemIndex} className="text-sm text-slate-700">
                        • {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>

          {/* Webhook Events */}
          <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
            <h3 className="text-xl font-bold text-slate-900 mb-6">Eventos disponibles</h3>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {webhookEvents.map((event, index) => (
                <div key={index} className="border border-slate-100 rounded-lg p-4">
                  <div className="flex items-center mb-2">
                    <code className="text-sm bg-slate-100 px-2 py-1 rounded text-slate-800 font-medium">
                      {event.event}
                    </code>
                  </div>
                  <p className="text-sm text-slate-600 mb-3">{event.description}</p>
                  <details className="text-xs">
                    <summary className="cursor-pointer text-slate-700 font-medium">Ver payload</summary>
                    <pre className="mt-2 bg-slate-50 p-2 rounded text-slate-600 overflow-x-auto">
                      {JSON.stringify(event.payload, null, 2)}
                    </pre>
                  </details>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Developer Tools */}
      <div className="py-16 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Herramientas de desarrollo
            </h2>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              Todo lo que necesitas para integrar rápidamente:
              documentación interactiva, SDKs, herramientas de testing y soporte técnico.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
            {developerTools.map((tool, index) => (
              <div key={index} className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
                <h3 className="text-xl font-bold text-slate-900 mb-4">{tool.tool}</h3>
                <p className="text-slate-600 mb-6">{tool.description}</p>
                <div className="grid grid-cols-2 gap-2">
                  {tool.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="text-sm text-slate-700 bg-slate-50 px-3 py-1 rounded">
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Authentication & Security */}
      <div className="bg-slate-50 py-16 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8 items-center">
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 mb-4">
                <Lock className="h-8 w-8 text-slate-600" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">
                Autenticación Segura
              </h3>
              <p className="text-slate-600">
                Bearer tokens, OAuth 2.0 y API keys con scopes granulares
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 mb-4">
                <Shield className="h-8 w-8 text-slate-600" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">
                Seguridad Enterprise
              </h3>
              <p className="text-slate-600">
                HTTPS obligatorio, rate limiting y IP whitelisting
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 mb-4">
                <Activity className="h-8 w-8 text-slate-600" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">
                Monitorización 24/7
              </h3>
              <p className="text-slate-600">
                Logs detallados, métricas en tiempo real y alertas
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Testimonial */}
      <div className="py-16 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <div className="rounded-3xl bg-slate-900 px-8 py-16">
              <blockquote className="text-xl font-medium text-white sm:text-2xl">
                "La API de Axiomaprint es increíblemente bien diseñada. En 3 días teníamos
                nuestra aplicación móvil completamente integrada. La documentación es ejemplar
                y los webhooks funcionan perfectamente para mantener todo sincronizado."
              </blockquote>
              <div className="mt-8">
                <div className="font-semibold text-white">Marcos Rivera</div>
                <div className="text-slate-300">Lead Developer, InnovaTech</div>
                <div className="text-slate-400 text-sm mt-2">50+ endpoints • 15 webhooks activos</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-slate-900 to-gray-900 py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              ¿Listo para integrar con nuestra API?
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-slate-300">
              Explora la documentación completa, prueba endpoints en vivo
              y descarga los SDKs oficiales para empezar hoy mismo.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contacto"
                className="rounded-lg bg-white px-6 py-3 text-base font-semibold text-slate-900 shadow-sm hover:bg-slate-50 transition-colors"
              >
                Documentación completa
              </a>
              <a
                href="/precios"
                className="rounded-lg border border-white px-6 py-3 text-base font-semibold text-white hover:bg-white hover:text-slate-900 transition-colors"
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