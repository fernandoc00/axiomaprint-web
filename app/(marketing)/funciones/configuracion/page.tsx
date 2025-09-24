import { Metadata } from "next"
import {
  Settings,
  Users,
  Shield,
  Palette,
  Bell,
  Globe,
  Zap,
  Database,
  ArrowRight,
  CheckCircle,
  Lock,
  Eye,
  Sliders,
  Code,
  Workflow,
  FileText,
  Monitor,
  Smartphone
} from "lucide-react"

export const metadata: Metadata = {
  title: "Configuración | Axiomaprint - Personalización Total del Sistema",
  description: "Personaliza Axiomaprint completamente a tu medida. Usuarios, permisos, diseño, automatizaciones y integraciones. Control total de tu plataforma de gestión.",
}

const configCategories = [
  {
    icon: Users,
    title: "Usuarios y Permisos",
    description: "Gestión completa de usuarios, roles y permisos granulares por módulo y función.",
    features: ["Roles personalizados", "Permisos granulares", "SSO empresarial", "2FA obligatorio"]
  },
  {
    icon: Palette,
    title: "Personalización Visual",
    description: "Adapta la interfaz a tu marca con colores, logos y temas personalizados.",
    features: ["Colores corporativos", "Logo personalizado", "Temas oscuro/claro", "CSS personalizado"]
  },
  {
    icon: Workflow,
    title: "Automatizaciones",
    description: "Configura flujos de trabajo automáticos para optimizar tus procesos de negocio.",
    features: ["Reglas de negocio", "Trigger automáticos", "Notificaciones smart", "Workflows complejos"]
  },
  {
    icon: Globe,
    title: "Localización",
    description: "Configura idiomas, monedas, formatos y normativas fiscales por país.",
    features: ["Multi-idioma", "Multi-moneda", "Formatos locales", "Fiscal por país"]
  },
  {
    icon: Bell,
    title: "Notificaciones",
    description: "Sistema avanzado de notificaciones por email, SMS, push y webhooks.",
    features: ["Canales múltiples", "Plantillas custom", "Filtros inteligentes", "API webhooks"]
  },
  {
    icon: Database,
    title: "Datos y Backups",
    description: "Control total sobre tus datos con backups automáticos y políticas de retención.",
    features: ["Backup automático", "Retención configurable", "Exportación masiva", "GDPR compliant"]
  }
]

const advancedFeatures = [
  {
    icon: Code,
    title: "API y Integraciones",
    description: "Conecta con cualquier sistema externo usando nuestra API REST completa.",
    capabilities: ["REST API completa", "Webhooks bidireccionales", "SDKs oficiales", "Documentación OpenAPI"]
  },
  {
    icon: Shield,
    title: "Seguridad Avanzada",
    description: "Configuración de seguridad de nivel empresarial con auditoría completa.",
    capabilities: ["Auditoría completa", "IP whitelisting", "Sesiones concurrentes", "Certificados SSL"]
  },
  {
    icon: Monitor,
    title: "Dashboards Personalizados",
    description: "Crea dashboards únicos con métricas específicas para cada rol y departamento.",
    capabilities: ["Widgets personalizados", "KPIs específicos", "Filtros avanzados", "Exportación programada"]
  }
]

const integrationTypes = [
  {
    category: "Contabilidad",
    systems: ["Contaplus", "A3CON", "Sage", "QuickBooks", "Xero"],
    description: "Sincronización automática con sistemas contables"
  },
  {
    category: "CRM/ERP",
    systems: ["Salesforce", "HubSpot", "Dynamics", "SAP", "Odoo"],
    description: "Integración bidireccional con CRMs y ERPs"
  },
  {
    category: "E-commerce",
    systems: ["Shopify", "WooCommerce", "Magento", "PrestaShop", "Amazon"],
    description: "Sincronización de pedidos y productos"
  },
  {
    category: "Bancos",
    systems: ["BBVA", "Santander", "CaixaBank", "Sabadell", "ING"],
    description: "Conexión directa con entidades bancarias"
  }
]

export default function ConfiguracionPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-white">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-purple-900 to-indigo-900 py-32">
        <div className="absolute inset-0 bg-grid-white/5"></div>
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
              Configuración Total
            </h1>
            <p className="mt-6 text-lg leading-8 text-purple-200">
              Personaliza cada aspecto de Axiomaprint. Desde usuarios y permisos hasta
              automatizaciones complejas. Tu plataforma, exactamente como la necesitas.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <a
                href="/contacto"
                className="rounded-lg bg-white px-6 py-3 text-base font-semibold text-purple-900 shadow-sm hover:bg-purple-50 transition-colors"
              >
                Ver configuraciones
              </a>
              <a
                href="/precios"
                className="text-base font-semibold leading-6 text-white hover:text-purple-200 transition-colors"
              >
                Precios Enterprise <ArrowRight className="inline w-4 h-4 ml-1" />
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
              <div className="text-3xl font-bold text-purple-900">200+</div>
              <div className="text-sm text-purple-600">Opciones configurables</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-900">50+</div>
              <div className="text-sm text-purple-600">Integraciones nativas</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-900">15min</div>
              <div className="text-sm text-purple-600">Tiempo configuración</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-900">24/7</div>
              <div className="text-sm text-purple-600">Soporte técnico</div>
            </div>
          </div>
        </div>
      </div>

      {/* Configuration Categories */}
      <div className="py-16 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:text-center mb-16">
            <h2 className="text-base font-semibold leading-7 text-purple-600">
              Personalización completa
            </h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-purple-900 sm:text-4xl">
              Configura cada detalle de tu plataforma
            </p>
            <p className="mt-6 text-lg leading-8 text-purple-600">
              Desde la apariencia hasta las reglas de negocio más complejas,
              tienes control total sobre cómo funciona tu sistema.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {configCategories.map((category, index) => {
              const Icon = category.icon
              return (
                <div
                  key={index}
                  className="relative rounded-2xl border border-purple-200 bg-white p-8 shadow-sm transition-all duration-300 hover:border-purple-400 hover:shadow-lg"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-purple-100">
                    <Icon className="h-6 w-6 text-purple-600" />
                  </div>
                  <h3 className="mt-6 text-lg font-semibold text-purple-900">
                    {category.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-purple-600 mb-4">
                    {category.description}
                  </p>
                  <ul className="space-y-1">
                    {category.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm text-purple-700">
                        <CheckCircle className="w-3 h-3 text-green-600 mr-2" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Visual Customization Section */}
      <div className="bg-purple-50 py-16 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold text-purple-900 mb-6">
                Tu marca, tu identidad visual
              </h3>
              <p className="text-lg text-purple-700 mb-8">
                Personaliza completamente la interfaz con tus colores corporativos, logo
                y elementos visuales. Crea una experiencia única para tus usuarios.
              </p>
              <div className="space-y-4">
                <div className="flex items-center">
                  <Palette className="w-5 h-5 text-purple-600 mr-3" />
                  <span className="text-purple-800">Colores corporativos personalizados</span>
                </div>
                <div className="flex items-center">
                  <Eye className="w-5 h-5 text-purple-600 mr-3" />
                  <span className="text-purple-800">Logo y elementos visuales custom</span>
                </div>
                <div className="flex items-center">
                  <Monitor className="w-5 h-5 text-purple-600 mr-3" />
                  <span className="text-purple-800">Temas claro/oscuro personalizables</span>
                </div>
                <div className="flex items-center">
                  <Smartphone className="w-5 h-5 text-purple-600 mr-3" />
                  <span className="text-purple-800">Responsive design adaptativo</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-white rounded-lg shadow-2xl border border-purple-200 p-6">
                <div className="bg-gradient-to-br from-purple-100 to-indigo-100 rounded-lg h-80 flex items-center justify-center">
                  <div className="text-center text-purple-600">
                    <Palette className="w-16 h-16 mx-auto mb-4 opacity-60" />
                    <p className="text-sm font-medium">Editor Visual</p>
                    <p className="text-xs mt-1">Personalización en tiempo real</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Advanced Features */}
      <div className="py-16 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-purple-900 mb-16">
            Funciones avanzadas para empresas
          </h2>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {advancedFeatures.map((feature, index) => {
              const Icon = feature.icon
              return (
                <div key={index} className="text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-purple-100">
                    <Icon className="h-8 w-8 text-purple-600" />
                  </div>
                  <h3 className="mt-6 text-xl font-bold text-purple-900">
                    {feature.title}
                  </h3>
                  <p className="mt-4 text-purple-600 mb-6">
                    {feature.description}
                  </p>
                  <ul className="space-y-2 text-sm text-purple-700">
                    {feature.capabilities.map((capability, capIndex) => (
                      <li key={capIndex} className="flex items-center justify-center">
                        <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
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

      {/* Integrations Grid */}
      <div className="bg-purple-50 py-16 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-purple-900 sm:text-4xl">
              Integraciones nativas
            </h2>
            <p className="mt-6 text-lg leading-8 text-purple-600">
              Conecta Axiomaprint con todos los sistemas que ya utilizas.
              Configuración automática y sincronización en tiempo real.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {integrationTypes.map((integration, index) => (
              <div
                key={index}
                className="rounded-2xl border border-purple-200 bg-white p-6 shadow-sm"
              >
                <h3 className="text-lg font-bold text-purple-900 mb-2">
                  {integration.category}
                </h3>
                <p className="text-sm text-purple-600 mb-4">
                  {integration.description}
                </p>
                <ul className="space-y-1">
                  {integration.systems.map((system, systemIndex) => (
                    <li key={systemIndex} className="text-sm text-purple-700">
                      • {system}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Testimonial */}
      <div className="py-16 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <div className="rounded-3xl bg-purple-900 px-8 py-16">
              <blockquote className="text-xl font-medium text-white sm:text-2xl">
                "La flexibilidad de configuración de Axiomaprint es impresionante.
                Hemos personalizado cada aspecto para que se adapte exactamente a nuestros
                procesos. Los usuarios ni siquiera notan que están usando un sistema externo,
                parece diseñado específicamente para nuestra empresa."
              </blockquote>
              <div className="mt-8">
                <div className="font-semibold text-white">Carlos Rodríguez</div>
                <div className="text-purple-300">CTO, TechSolutions Group</div>
                <div className="text-purple-400 text-sm mt-2">200+ configuraciones • 15 integraciones</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-purple-900 to-indigo-900 py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              ¿Listo para personalizar tu plataforma?
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-purple-200">
              Configura Axiomaprint exactamente como necesitas. Nuestro equipo técnico
              te ayuda con la configuración inicial sin coste adicional.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contacto"
                className="rounded-lg bg-white px-6 py-3 text-base font-semibold text-purple-900 shadow-sm hover:bg-purple-50 transition-colors"
              >
                Solicitar configuración
              </a>
              <a
                href="/precios"
                className="rounded-lg border border-white px-6 py-3 text-base font-semibold text-white hover:bg-white hover:text-purple-900 transition-colors"
              >
                Ver precios
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}