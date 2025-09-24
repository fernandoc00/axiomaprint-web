import { Metadata } from "next"
import {
  FileText,
  Users,
  ShoppingCart,
  Package,
  CreditCard,
  BarChart3,
  Calculator,
  Clock,
  Shield,
  Zap,
  Globe,
  Smartphone,
  Cloud,
  Lock,
  HeadphonesIcon,
  Settings,
  TrendingUp,
  Database
} from "lucide-react"

export const metadata: Metadata = {
  title: "Funciones | Axiomaprint - Sistema de Gestión Integral",
  description: "Descubre todas las funcionalidades de Axiomaprint: facturación, presupuestos, gestión de clientes, inventario y mucho más en una plataforma unificada.",
}

const features = [
  {
    icon: FileText,
    title: "Facturación Inteligente",
    description: "Crea facturas profesionales en segundos con plantillas personalizables y envío automático por email.",
    category: "core"
  },
  {
    icon: Calculator,
    title: "Presupuestos Dinámicos",
    description: "Genera presupuestos detallados que se convierten en facturas con un solo clic.",
    category: "core"
  },
  {
    icon: Users,
    title: "Gestión de Clientes CRM",
    description: "Base de datos centralizada con historial completo de interacciones y transacciones.",
    category: "core"
  },
  {
    icon: Package,
    title: "Control de Inventario",
    description: "Gestiona tu stock en tiempo real con alertas automáticas de reposición.",
    category: "operations"
  },
  {
    icon: CreditCard,
    title: "Cobros y Pagos",
    description: "Registra y controla todos los movimientos financieros con conciliación bancaria.",
    category: "finance"
  },
  {
    icon: BarChart3,
    title: "Analytics Avanzado",
    description: "Dashboards interactivos con KPIs clave para tomar decisiones informadas.",
    category: "analytics"
  },
  {
    icon: Clock,
    title: "Automatización",
    description: "Flujos de trabajo automatizados que ahorran horas de trabajo manual.",
    category: "automation"
  },
  {
    icon: Shield,
    title: "Seguridad Empresarial",
    description: "Encriptación de grado bancario y copias de seguridad automáticas diarias.",
    category: "security"
  },
  {
    icon: Zap,
    title: "Procesamiento Rápido",
    description: "Sistema optimizado para manejar miles de operaciones sin perder velocidad.",
    category: "performance"
  },
  {
    icon: Globe,
    title: "Multi-idioma",
    description: "Interfaz disponible en español, inglés y catalán con soporte para más idiomas.",
    category: "accessibility"
  },
  {
    icon: Smartphone,
    title: "Acceso Móvil",
    description: "Aplicación responsive que funciona perfectamente en cualquier dispositivo.",
    category: "accessibility"
  },
  {
    icon: Cloud,
    title: "Cloud Native",
    description: "100% en la nube, accede desde cualquier lugar sin instalaciones.",
    category: "infrastructure"
  },
  {
    icon: Lock,
    title: "Control de Permisos",
    description: "Roles y permisos granulares para cada usuario del equipo.",
    category: "security"
  },
  {
    icon: HeadphonesIcon,
    title: "Soporte 24/7",
    description: "Equipo de soporte técnico disponible cuando lo necesites.",
    category: "support"
  },
  {
    icon: Settings,
    title: "API REST",
    description: "Integra Axiomaprint con tus herramientas favoritas mediante nuestra API.",
    category: "integration"
  },
  {
    icon: TrendingUp,
    title: "Escalabilidad",
    description: "Crece sin límites, desde autónomos hasta grandes empresas.",
    category: "infrastructure"
  },
  {
    icon: Database,
    title: "Exportación de Datos",
    description: "Exporta todos tus datos en formatos estándar (Excel, PDF, CSV).",
    category: "data"
  },
  {
    icon: ShoppingCart,
    title: "E-commerce Ready",
    description: "Conecta tu tienda online y sincroniza pedidos automáticamente.",
    category: "integration"
  }
]

const categories = [
  { id: "all", name: "Todas", color: "bg-gray-100" },
  { id: "core", name: "Esenciales", color: "bg-blue-100" },
  { id: "finance", name: "Finanzas", color: "bg-green-100" },
  { id: "operations", name: "Operaciones", color: "bg-yellow-100" },
  { id: "analytics", name: "Análisis", color: "bg-purple-100" },
  { id: "security", name: "Seguridad", color: "bg-red-100" },
  { id: "integration", name: "Integración", color: "bg-indigo-100" }
]

export default function FuncionesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 to-indigo-700 py-32">
        <div className="absolute inset-0 bg-grid-white/10"></div>
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
              Funcionalidades completas para tu negocio
            </h1>
            <p className="mt-6 text-lg leading-8 text-blue-100">
              Desde facturación hasta análisis avanzados, Axiomaprint centraliza toda la gestión de tu empresa
              en una plataforma intuitiva y potente que crece contigo.
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-16 sm:py-32 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center mb-16">
          <h2 className="text-base font-semibold leading-7 text-blue-600">
            Plataforma completa
          </h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Todo lo que necesitas en un solo lugar
          </p>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Desde la gestión de clientes hasta el análisis avanzado,
            cada función está diseñada para trabajar en perfecta armonía.
          </p>
        </div>

        {/* Featured Functionalities with Screenshots */}
        <div className="space-y-20 mb-24">
          {/* Facturación */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-4">
                Facturación profesional en segundos
              </h3>
              <p className="text-lg text-gray-600 mb-6">
                Crea facturas elegantes y profesionales con nuestras plantillas personalizables. Envío automático por email, seguimiento de pagos y cumplimiento fiscal garantizado.
              </p>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-center">
                  <FileText className="w-5 h-5 text-blue-600 mr-3" />
                  Plantillas profesionales personalizables
                </li>
                <li className="flex items-center">
                  <Zap className="w-5 h-5 text-blue-600 mr-3" />
                  Facturación automática y recurrente
                </li>
                <li className="flex items-center">
                  <Shield className="w-5 h-5 text-blue-600 mr-3" />
                  Cumplimiento fiscal automático
                </li>
              </ul>
            </div>
            <div className="relative">
              {/* Placeholder para screenshot de facturación */}
              {/* Tamaño recomendado: 600x400px */}
              <div className="bg-white rounded-lg shadow-2xl border border-gray-200 p-4">
                <div className="bg-gray-100 rounded h-80 flex items-center justify-center">
                  <div className="text-center text-gray-400">
                    <FileText className="w-16 h-16 mx-auto mb-4 opacity-50" />
                    <p className="text-sm">Screenshot Facturación</p>
                    <p className="text-xs mt-1">600x400px</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Dashboard */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="lg:order-2">
              <h3 className="text-3xl font-bold text-gray-900 mb-4">
                Dashboard inteligente en tiempo real
              </h3>
              <p className="text-lg text-gray-600 mb-6">
                Visualiza el estado de tu negocio con dashboards interactivos. KPIs en tiempo real, gráficos intuitivos y análisis profundo para tomar decisiones informadas.
              </p>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-center">
                  <BarChart3 className="w-5 h-5 text-blue-600 mr-3" />
                  Métricas y KPIs en tiempo real
                </li>
                <li className="flex items-center">
                  <TrendingUp className="w-5 h-5 text-blue-600 mr-3" />
                  Análisis de tendencias y predicciones
                </li>
                <li className="flex items-center">
                  <Settings className="w-5 h-5 text-blue-600 mr-3" />
                  Dashboards personalizables
                </li>
              </ul>
            </div>
            <div className="relative lg:order-1">
              {/* Placeholder para screenshot de dashboard */}
              {/* Tamaño recomendado: 600x400px */}
              <div className="bg-white rounded-lg shadow-2xl border border-gray-200 p-4">
                <div className="bg-gray-100 rounded h-80 flex items-center justify-center">
                  <div className="text-center text-gray-400">
                    <BarChart3 className="w-16 h-16 mx-auto mb-4 opacity-50" />
                    <p className="text-sm">Screenshot Dashboard</p>
                    <p className="text-xs mt-1">600x400px</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Gestión de Clientes */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-4">
                CRM integrado para tus clientes
              </h3>
              <p className="text-lg text-gray-600 mb-6">
                Centraliza toda la información de tus clientes en una base de datos inteligente. Historial completo, comunicaciones, presupuestos y facturas en un solo lugar.
              </p>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-center">
                  <Users className="w-5 h-5 text-blue-600 mr-3" />
                  Base de datos centralizada
                </li>
                <li className="flex items-center">
                  <Clock className="w-5 h-5 text-blue-600 mr-3" />
                  Historial completo de interacciones
                </li>
                <li className="flex items-center">
                  <Database className="w-5 h-5 text-blue-600 mr-3" />
                  Segmentación inteligente de clientes
                </li>
              </ul>
            </div>
            <div className="relative">
              {/* Placeholder para screenshot de CRM */}
              {/* Tamaño recomendado: 600x400px */}
              <div className="bg-white rounded-lg shadow-2xl border border-gray-200 p-4">
                <div className="bg-gray-100 rounded h-80 flex items-center justify-center">
                  <div className="text-center text-gray-400">
                    <Users className="w-16 h-16 mx-auto mb-4 opacity-50" />
                    <p className="text-sm">Screenshot CRM</p>
                    <p className="text-xs mt-1">600x400px</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* All Features Grid */}
        <div className="mb-24">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-16">
            Y muchas funcionalidades más
          </h2>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <div
                  key={index}
                  className="group relative rounded-2xl border border-gray-200 bg-white p-8 shadow-sm transition-all duration-300 hover:border-blue-400 hover:shadow-lg"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-600 text-white group-hover:bg-blue-700 transition-colors">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      {feature.title}
                    </h3>
                  </div>
                  <p className="text-sm leading-6 text-gray-600">
                    {feature.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>

        <div className="mt-24 rounded-3xl bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-16 sm:px-16">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              ¿Listo para transformar tu negocio?
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-blue-100">
              Únete a miles de empresas que ya confían en Axiomaprint
              para gestionar sus operaciones diarias.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/precios"
                className="rounded-lg bg-white px-6 py-3 text-base font-semibold text-blue-600 shadow-sm hover:bg-gray-50 transition-colors"
              >
                Ver planes y precios
              </a>
              <a
                href="/contacto"
                className="rounded-lg bg-blue-500 px-6 py-3 text-base font-semibold text-white shadow-sm hover:bg-blue-400 transition-colors"
              >
                Solicitar demo
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}