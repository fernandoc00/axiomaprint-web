import { Metadata } from "next"
import {
  Link,
  Plug,
  Globe,
  Database,
  Cloud,
  Zap,
  Settings,
  ArrowRight,
  CheckCircle,
  Users,
  ShoppingCart,
  CreditCard,
  FileText,
  BarChart3,
  Mail,
  Calendar,
  Smartphone,
  Building,
  Shield,
  Clock
} from "lucide-react"

export const metadata: Metadata = {
  title: "Integraciones | Axiomaprint - Conecta con Todos tus Sistemas",
  description: "Más de 150 integraciones nativas. Conecta Axiomaprint con e-commerce, CRMs, contabilidad, pagos y más. Sincronización automática y configuración sin código.",
}

const integrationCategories = [
  {
    category: "E-commerce",
    icon: ShoppingCart,
    color: "bg-green-100 text-green-600",
    description: "Sincroniza productos, pedidos e inventario automáticamente",
    integrations: [
      { name: "Shopify", logo: "🛍️", status: "Nativa", setup: "5 min" },
      { name: "WooCommerce", logo: "🔧", status: "Plugin", setup: "10 min" },
      { name: "PrestaShop", logo: "🏪", status: "Módulo", setup: "15 min" },
      { name: "Magento", logo: "🎯", status: "API", setup: "30 min" },
      { name: "Amazon", logo: "📦", status: "Nativa", setup: "20 min" },
      { name: "eBay", logo: "🏷️", status: "API", setup: "25 min" }
    ]
  },
  {
    category: "Contabilidad",
    icon: FileText,
    color: "bg-blue-100 text-blue-600",
    description: "Envía asientos contables automáticamente",
    integrations: [
      { name: "Contaplus", logo: "📊", status: "Nativa", setup: "5 min" },
      { name: "A3CON", logo: "📈", status: "Nativa", setup: "10 min" },
      { name: "Sage", logo: "💼", status: "API", setup: "20 min" },
      { name: "QuickBooks", logo: "📋", status: "API", setup: "15 min" },
      { name: "Xero", logo: "🔵", status: "API", setup: "15 min" },
      { name: "FreshBooks", logo: "🗂️", status: "API", setup: "20 min" }
    ]
  },
  {
    category: "CRM & Ventas",
    icon: Users,
    color: "bg-purple-100 text-purple-600",
    description: "Mantén clientes y oportunidades sincronizados",
    integrations: [
      { name: "Salesforce", logo: "☁️", status: "API", setup: "30 min" },
      { name: "HubSpot", logo: "🎯", status: "Nativa", setup: "10 min" },
      { name: "Pipedrive", logo: "🔄", status: "API", setup: "15 min" },
      { name: "Microsoft Dynamics", logo: "🏢", status: "API", setup: "45 min" },
      { name: "Zoho CRM", logo: "📱", status: "API", setup: "20 min" },
      { name: "Monday.com", logo: "📅", status: "API", setup: "15 min" }
    ]
  },
  {
    category: "Pagos",
    icon: CreditCard,
    color: "bg-emerald-100 text-emerald-600",
    description: "Procesa pagos y reconcilia automáticamente",
    integrations: [
      { name: "Stripe", logo: "💳", status: "Nativa", setup: "5 min" },
      { name: "PayPal", logo: "🔵", status: "API", setup: "10 min" },
      { name: "Redsys", logo: "🏦", status: "Nativa", setup: "15 min" },
      { name: "Square", logo: "⬜", status: "API", setup: "20 min" },
      { name: "Adyen", logo: "🟢", status: "API", setup: "30 min" },
      { name: "Bizum", logo: "📱", status: "Nativa", setup: "10 min" }
    ]
  },
  {
    category: "Marketing",
    icon: Mail,
    color: "bg-orange-100 text-orange-600",
    description: "Conecta campañas de marketing con datos de ventas",
    integrations: [
      { name: "Mailchimp", logo: "🐒", status: "API", setup: "10 min" },
      { name: "Constant Contact", logo: "📧", status: "API", setup: "15 min" },
      { name: "SendGrid", logo: "📨", status: "API", setup: "15 min" },
      { name: "ActiveCampaign", logo: "🎯", status: "API", setup: "20 min" },
      { name: "Google Analytics", logo: "📊", status: "Nativa", setup: "5 min" },
      { name: "Facebook Ads", logo: "📘", status: "API", setup: "25 min" }
    ]
  },
  {
    category: "Productividad",
    icon: Calendar,
    color: "bg-red-100 text-red-600",
    description: "Integra con herramientas de trabajo diario",
    integrations: [
      { name: "Google Workspace", logo: "🔴", status: "Nativa", setup: "10 min" },
      { name: "Microsoft 365", logo: "🔷", status: "API", setup: "15 min" },
      { name: "Slack", logo: "💬", status: "API", setup: "5 min" },
      { name: "Trello", logo: "📋", status: "API", setup: "10 min" },
      { name: "Asana", logo: "📊", status: "API", setup: "15 min" },
      { name: "Notion", logo: "📝", status: "API", setup: "20 min" }
    ]
  }
]

const integrationFeatures = [
  {
    icon: Zap,
    title: "Configuración Sin Código",
    description: "Conecta sistemas en minutos con nuestro asistente de configuración visual.",
    benefits: ["Setup guiado", "Templates predefinidos", "Validación automática", "Testing incluido"]
  },
  {
    icon: Database,
    title: "Sincronización Bidireccional",
    description: "Los datos fluyen en ambas direcciones manteniéndose siempre sincronizados.",
    benefits: ["Tiempo real", "Conflict resolution", "Rollback automático", "Logs completos"]
  },
  {
    icon: Shield,
    title: "Seguridad Empresarial",
    description: "Todas las integraciones cumplen estándares de seguridad bancaria.",
    benefits: ["Encriptación E2E", "OAuth seguro", "Certificaciones ISO", "Auditorías regulares"]
  },
  {
    icon: Clock,
    title: "Monitorización 24/7",
    description: "Supervisionamos todas las integraciones para garantizar funcionamiento óptimo.",
    benefits: ["Health checks", "Alertas proactivas", "SLA garantizado", "Soporte prioritario"]
  }
]

const useCases = [
  {
    title: "E-commerce Unificado",
    description: "Una tienda online que factura automáticamente y actualiza inventario",
    flow: [
      "Pedido en Shopify",
      "Factura en Axiomaprint",
      "Asiento en Contaplus",
      "Stock actualizado"
    ],
    savings: "15 hrs/semana"
  },
  {
    title: "CRM Integrado",
    description: "Los clientes de Salesforce aparecen automáticamente con su historial de facturas",
    flow: [
      "Lead en Salesforce",
      "Cliente en Axiomaprint",
      "Facturación automática",
      "Datos en CRM"
    ],
    savings: "8 hrs/semana"
  },
  {
    title: "Contabilidad Automática",
    description: "Cada factura genera automáticamente su asiento contable",
    flow: [
      "Factura emitida",
      "Asiento generado",
      "Enviado a software",
      "Conciliado automáticamente"
    ],
    savings: "20 hrs/mes"
  }
]

const stats = [
  { number: "150+", label: "Integraciones disponibles", sublabel: "Catálogo en crecimiento" },
  { number: "99.9%", label: "Uptime garantizado", sublabel: "SLA empresarial" },
  { number: "< 5 min", label: "Setup promedio", sublabel: "Para integraciones nativas" },
  { number: "24/7", label: "Soporte técnico", sublabel: "Para integraciones críticas" }
]

export default function IntegracionesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 to-white">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-cyan-900 to-blue-900 py-32">
        <div className="absolute inset-0 bg-grid-white/5"></div>
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
              Integraciones
            </h1>
            <p className="mt-6 text-lg leading-8 text-cyan-200">
              Conecta Axiomaprint con más de 150 sistemas. Configuración sin código,
              sincronización automática y soporte especializado para cada integración.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <a
                href="/contacto"
                className="rounded-lg bg-white px-6 py-3 text-base font-semibold text-cyan-900 shadow-sm hover:bg-cyan-50 transition-colors"
              >
                Ver catálogo completo
              </a>
              <a
                href="/precios"
                className="text-base font-semibold leading-6 text-white hover:text-cyan-200 transition-colors"
              >
                Precios integraciones <ArrowRight className="inline w-4 h-4 ml-1" />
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
                <div className="text-3xl font-bold text-cyan-900">{stat.number}</div>
                <div className="text-sm font-medium text-cyan-700">{stat.label}</div>
                <div className="text-xs text-cyan-600">{stat.sublabel}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Integration Features */}
      <div className="py-16 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:text-center mb-16">
            <h2 className="text-base font-semibold leading-7 text-cyan-600">
              Integraciones enterprise
            </h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-cyan-900 sm:text-4xl">
              Conectividad sin complicaciones
            </p>
            <p className="mt-6 text-lg leading-8 text-cyan-600">
              Todas las integraciones incluyen configuración asistida,
              monitorización continua y soporte técnico especializado.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {integrationFeatures.map((feature, index) => {
              const Icon = feature.icon
              return (
                <div key={index} className="text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-cyan-100 mb-4">
                    <Icon className="h-8 w-8 text-cyan-600" />
                  </div>
                  <h3 className="text-lg font-bold text-cyan-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-cyan-600 mb-4">
                    {feature.description}
                  </p>
                  <ul className="space-y-1">
                    {feature.benefits.map((benefit, benefitIndex) => (
                      <li key={benefitIndex} className="text-sm text-cyan-700">
                        • {benefit}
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
      <div className="bg-cyan-50 py-16 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-cyan-900 sm:text-4xl">
              Catálogo de integraciones
            </h2>
            <p className="mt-6 text-lg leading-8 text-cyan-600">
              Conecta con los sistemas que ya usas. Todas las integraciones
              incluyen sincronización bidireccional y configuración asistida.
            </p>
          </div>

          <div className="space-y-12">
            {integrationCategories.map((category, categoryIndex) => {
              const CategoryIcon = category.icon
              return (
                <div key={categoryIndex} className="bg-white rounded-2xl border border-cyan-200 p-8 shadow-sm">
                  <div className="flex items-center mb-6">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-lg ${category.color} mr-4`}>
                      <CategoryIcon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-cyan-900">{category.category}</h3>
                      <p className="text-cyan-600">{category.description}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
                    {category.integrations.map((integration, integrationIndex) => (
                      <div key={integrationIndex} className="border border-cyan-100 rounded-lg p-4 text-center hover:border-cyan-300 transition-colors">
                        <div className="text-2xl mb-2">{integration.logo}</div>
                        <h4 className="font-semibold text-cyan-900 text-sm mb-1">{integration.name}</h4>
                        <div className="flex items-center justify-between text-xs">
                          <span className={`px-2 py-1 rounded-full ${
                            integration.status === 'Nativa' ? 'bg-green-100 text-green-700' :
                            integration.status === 'Plugin' ? 'bg-blue-100 text-blue-700' :
                            integration.status === 'Módulo' ? 'bg-purple-100 text-purple-700' :
                            'bg-orange-100 text-orange-700'
                          }`}>
                            {integration.status}
                          </span>
                          <span className="text-cyan-600">{integration.setup}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Use Cases */}
      <div className="py-16 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-cyan-900 sm:text-4xl">
              Casos de uso reales
            </h2>
            <p className="mt-6 text-lg leading-8 text-cyan-600">
              Descubre cómo las integraciones automatizan procesos completos
              y eliminan completamente el trabajo manual.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {useCases.map((useCase, index) => (
              <div key={index} className="rounded-2xl border border-cyan-200 bg-white p-8 shadow-sm">
                <h3 className="text-xl font-bold text-cyan-900 mb-4">{useCase.title}</h3>
                <p className="text-cyan-600 mb-6">{useCase.description}</p>
                <div className="space-y-3 mb-6">
                  {useCase.flow.map((step, stepIndex) => (
                    <div key={stepIndex} className="flex items-center">
                      <div className="flex-shrink-0 w-6 h-6 bg-cyan-100 rounded-full flex items-center justify-center text-cyan-600 text-sm font-semibold mr-3">
                        {stepIndex + 1}
                      </div>
                      <div className="text-sm text-cyan-700">{step}</div>
                      {stepIndex < useCase.flow.length - 1 && (
                        <ArrowRight className="w-4 h-4 text-cyan-400 ml-2" />
                      )}
                    </div>
                  ))}
                </div>
                <div className="text-center">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                    Ahorra {useCase.savings}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Setup Process */}
      <div className="bg-cyan-50 py-16 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold text-cyan-900 mb-6">
                Setup en 5 minutos o menos
              </h3>
              <p className="text-lg text-cyan-700 mb-8">
                Nuestro asistente de configuración te guía paso a paso.
                Sin conocimientos técnicos, sin complicaciones, sin código.
              </p>
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-100">
                      <CheckCircle className="h-5 w-5 text-cyan-600" />
                    </div>
                  </div>
                  <div className="ml-4">
                    <h4 className="text-lg font-semibold text-cyan-900">Conexión Guiada</h4>
                    <p className="text-cyan-700">El asistente detecta automáticamente tus sistemas y configura la conexión</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-100">
                      <Settings className="h-5 w-5 text-cyan-600" />
                    </div>
                  </div>
                  <div className="ml-4">
                    <h4 className="text-lg font-semibold text-cyan-900">Mapeo Automático</h4>
                    <p className="text-cyan-700">Los campos se mapean automáticamente usando IA y templates inteligentes</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-100">
                      <Zap className="h-5 w-5 text-cyan-600" />
                    </div>
                  </div>
                  <div className="ml-4">
                    <h4 className="text-lg font-semibold text-cyan-900">Testing Incluido</h4>
                    <p className="text-cyan-700">Probamos la integración con datos reales antes de activarla</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-white rounded-lg shadow-2xl border border-cyan-200 p-6">
                <div className="bg-gradient-to-br from-cyan-100 to-blue-100 rounded-lg h-80 flex items-center justify-center">
                  <div className="text-center text-cyan-600">
                    <Plug className="w-16 h-16 mx-auto mb-4 opacity-60" />
                    <p className="text-sm font-medium">Asistente de Configuración</p>
                    <p className="text-xs mt-1">Setup automático sin código</p>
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
            <div className="rounded-3xl bg-cyan-900 px-8 py-16">
              <blockquote className="text-xl font-medium text-white sm:text-2xl">
                "Las integraciones de Axiomaprint han eliminado completamente el trabajo manual.
                Nuestro e-commerce se sincroniza automáticamente con contabilidad y CRM.
                Hemos pasado de 20 horas semanales de admin a prácticamente cero."
              </blockquote>
              <div className="mt-8">
                <div className="font-semibold text-white">Laura Jiménez</div>
                <div className="text-cyan-300">Operations Manager, TrendShop</div>
                <div className="text-cyan-400 text-sm mt-2">12 integraciones activas • 0 horas admin/semana</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-cyan-900 to-blue-900 py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              ¿Listo para conectar todos tus sistemas?
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-cyan-200">
              Explora nuestro catálogo completo de integraciones y descubre
              cómo automatizar completamente tu ecosistema empresarial.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contacto"
                className="rounded-lg bg-white px-6 py-3 text-base font-semibold text-cyan-900 shadow-sm hover:bg-cyan-50 transition-colors"
              >
                Ver catálogo completo
              </a>
              <a
                href="/precios"
                className="rounded-lg border border-white px-6 py-3 text-base font-semibold text-white hover:bg-white hover:text-cyan-900 transition-colors"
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