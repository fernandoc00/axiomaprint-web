import { Metadata } from "next"
import {
  BarChart3,
  LineChart,
  PieChart,
  TrendingUp,
  Target,
  Eye,
  Calendar,
  Filter,
  Download,
  Share2,
  ArrowRight,
  CheckCircle,
  Zap,
  Brain,
  AlertTriangle,
  Clock,
  Users,
  DollarSign
} from "lucide-react"

export const metadata: Metadata = {
  title: "Analytics | Axiomaprint - Análisis Avanzado de Datos Empresariales",
  description: "Potente sistema de analytics con IA. Visualiza datos en tiempo real, detecta patrones, predice tendencias y toma decisiones informadas con nuestros dashboards interactivos.",
}

const analyticsFeatures = [
  {
    icon: BarChart3,
    title: "Dashboards Interactivos",
    description: "Visualiza tus datos con gráficos dinámicos, filtros avanzados y actualizaciones en tiempo real.",
    capabilities: ["15+ tipos de gráficos", "Filtros multi-nivel", "Tiempo real", "Responsive design"]
  },
  {
    icon: Brain,
    title: "Análisis Predictivo con IA",
    description: "Algoritmos de machine learning que predicen tendencias y detectan anomalías automáticamente.",
    capabilities: ["Predicciones automáticas", "Detección anomalías", "Patrones ocultos", "Recomendaciones IA"]
  },
  {
    icon: Target,
    title: "KPIs Personalizados",
    description: "Define métricas específicas para tu negocio y visualízalas en tiempo real.",
    capabilities: ["Métricas custom", "Objetivos dinámicos", "Alertas inteligentes", "Benchmarking"]
  },
  {
    icon: LineChart,
    title: "Análisis de Tendencias",
    description: "Identifica patrones históricos y proyecta el futuro de tu negocio con precisión.",
    capabilities: ["Análisis histórico", "Proyecciones futuras", "Comparativas periodo", "Tendencias estacionales"]
  },
  {
    icon: Users,
    title: "Segmentación Avanzada",
    description: "Analiza datos por cliente, producto, región o cualquier dimensión personalizada.",
    capabilities: ["Segmentación multi-dimensión", "Cohortes dinámicos", "Análisis comportamental", "RFM automático"]
  },
  {
    icon: Clock,
    title: "Análisis en Tiempo Real",
    description: "Monitoriza el rendimiento de tu negocio minuto a minuto con alertas instantáneas.",
    capabilities: ["Stream processing", "Alertas tiempo real", "Monitorización 24/7", "Notificaciones push"]
  }
]

const dashboardTypes = [
  {
    title: "Ejecutivo",
    description: "Vista estratégica con KPIs clave para directivos y gerentes.",
    metrics: ["Ingresos totales", "Crecimiento mensual", "ROI", "Cash flow", "Rentabilidad por línea"],
    icon: TrendingUp
  },
  {
    title: "Ventas",
    description: "Análisis detallado del embudo de ventas y rendimiento comercial.",
    metrics: ["Pipeline ventas", "Conversión", "Ticket medio", "Top productos", "Rendimiento vendedores"],
    icon: DollarSign
  },
  {
    title: "Financiero",
    description: "Métricas financieras avanzadas y análisis de rentabilidad.",
    metrics: ["P&L dinámico", "Márgenes", "Costes variables", "Punto equilibrio", "Análisis ABC"],
    icon: PieChart
  },
  {
    title: "Operacional",
    description: "Eficiencia operativa e indicadores de productividad.",
    metrics: ["Productividad", "Tiempo procesos", "Calidad", "Inventario", "Utilización recursos"],
    icon: BarChart3
  }
]

const aiInsights = [
  {
    title: "Detección de Anomalías",
    description: "Identifica patrones inusuales automáticamente",
    example: "Detecta fraudes o errores en facturación"
  },
  {
    title: "Predicción de Demanda",
    description: "Anticipa necesidades futuras de stock e inventario",
    example: "Previene rupturas de stock con 95% precisión"
  },
  {
    title: "Análisis de Churn",
    description: "Predice qué clientes están en riesgo de abandono",
    example: "Identifica clientes en riesgo con 30 días anticipación"
  },
  {
    title: "Optimización de Precios",
    description: "Sugiere precios óptimos basados en elasticidad",
    example: "Maximiza ingresos con pricing dinámico"
  }
]

export default function AnalyticsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-blue-900 to-cyan-900 py-32">
        <div className="absolute inset-0 bg-grid-white/5"></div>
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
              Analytics Avanzado
            </h1>
            <p className="mt-6 text-lg leading-8 text-blue-200">
              Transforma datos en decisiones inteligentes. Dashboards interactivos,
              IA predictiva y análisis en tiempo real para impulsar tu crecimiento.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <a
                href="/contacto"
                className="rounded-lg bg-white px-6 py-3 text-base font-semibold text-blue-900 shadow-sm hover:bg-blue-50 transition-colors"
              >
                Ver demo en vivo
              </a>
              <a
                href="/precios"
                className="text-base font-semibold leading-6 text-white hover:text-blue-200 transition-colors"
              >
                Precios Analytics <ArrowRight className="inline w-4 h-4 ml-1" />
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
              <div className="text-3xl font-bold text-blue-900">50M+</div>
              <div className="text-sm text-blue-600">Datos procesados/día</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-900">95%</div>
              <div className="text-sm text-blue-600">Precisión predictiva</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-900">&lt;1s</div>
              <div className="text-sm text-blue-600">Tiempo respuesta</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-900">200+</div>
              <div className="text-sm text-blue-600">Métricas disponibles</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Features */}
      <div className="py-16 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:text-center mb-16">
            <h2 className="text-base font-semibold leading-7 text-blue-600">
              Análisis de última generación
            </h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-blue-900 sm:text-4xl">
              Datos que impulsan decisiones inteligentes
            </p>
            <p className="mt-6 text-lg leading-8 text-blue-600">
              Desde visualizaciones simples hasta IA predictiva,
              nuestro sistema de analytics te da el poder de los datos.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {analyticsFeatures.map((feature, index) => {
              const Icon = feature.icon
              return (
                <div
                  key={index}
                  className="relative rounded-2xl border border-blue-200 bg-white p-8 shadow-sm transition-all duration-300 hover:border-blue-400 hover:shadow-lg"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100">
                    <Icon className="h-6 w-6 text-blue-600" />
                  </div>
                  <h3 className="mt-6 text-lg font-semibold text-blue-900">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-blue-600 mb-4">
                    {feature.description}
                  </p>
                  <ul className="space-y-1">
                    {feature.capabilities.map((capability, capIndex) => (
                      <li key={capIndex} className="flex items-center text-sm text-blue-700">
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

      {/* Dashboard Preview */}
      <div className="bg-blue-50 py-16 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold text-blue-900 mb-6">
                Dashboards que transforman datos en insights
              </h3>
              <p className="text-lg text-blue-700 mb-8">
                Visualiza tus datos de forma intuitiva con gráficos interactivos,
                filtros avanzados y actualizaciones en tiempo real. Sin código, sin complicaciones.
              </p>
              <div className="space-y-4">
                <div className="flex items-center">
                  <Eye className="w-5 h-5 text-blue-600 mr-3" />
                  <span className="text-blue-800">Visualización interactiva drag & drop</span>
                </div>
                <div className="flex items-center">
                  <Filter className="w-5 h-5 text-blue-600 mr-3" />
                  <span className="text-blue-800">Filtros dinámicos multi-nivel</span>
                </div>
                <div className="flex items-center">
                  <Share2 className="w-5 h-5 text-blue-600 mr-3" />
                  <span className="text-blue-800">Compartir reportes automáticamente</span>
                </div>
                <div className="flex items-center">
                  <Download className="w-5 h-5 text-blue-600 mr-3" />
                  <span className="text-blue-800">Exportar a Excel/PDF/PowerBI</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-white rounded-lg shadow-2xl border border-blue-200 p-6">
                <div className="bg-gradient-to-br from-blue-100 to-cyan-100 rounded-lg h-80 flex items-center justify-center">
                  <div className="text-center text-blue-600">
                    <BarChart3 className="w-16 h-16 mx-auto mb-4 opacity-60" />
                    <p className="text-sm font-medium">Dashboard Analytics</p>
                    <p className="text-xs mt-1">Visualización interactiva en tiempo real</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Dashboard Types */}
      <div className="py-16 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-blue-900 mb-16">
            Dashboards especializados por área
          </h2>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {dashboardTypes.map((dashboard, index) => {
              const Icon = dashboard.icon
              return (
                <div key={index} className="rounded-2xl border border-blue-200 bg-white p-8 shadow-sm">
                  <div className="flex items-center mb-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 mr-4">
                      <Icon className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-blue-900">{dashboard.title}</h3>
                      <p className="text-blue-600">{dashboard.description}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {dashboard.metrics.map((metric, metricIndex) => (
                      <div key={metricIndex} className="text-sm text-blue-700 bg-blue-50 px-3 py-1 rounded-lg">
                        {metric}
                      </div>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* AI Insights */}
      <div className="bg-blue-50 py-16 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-blue-900 sm:text-4xl">
              Inteligencia Artificial integrada
            </h2>
            <p className="mt-6 text-lg leading-8 text-blue-600">
              Nuestros algoritmos de IA analizan automáticamente tus datos para
              encontrar insights que podrías pasar por alto.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {aiInsights.map((insight, index) => (
              <div key={index} className="text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 mb-4">
                  <Brain className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-lg font-bold text-blue-900 mb-2">
                  {insight.title}
                </h3>
                <p className="text-blue-600 mb-2">
                  {insight.description}
                </p>
                <p className="text-sm text-blue-500 italic">
                  {insight.example}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Testimonial */}
      <div className="py-16 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <div className="rounded-3xl bg-blue-900 px-8 py-16">
              <blockquote className="text-xl font-medium text-white sm:text-2xl">
                "Los analytics de Axiomaprint nos han permitido aumentar la rentabilidad
                un 23% en solo 6 meses. Las predicciones de IA son tan precisas que hemos
                optimizado completamente nuestra gestión de inventario y pricing."
              </blockquote>
              <div className="mt-8">
                <div className="font-semibold text-white">Ana Martínez</div>
                <div className="text-blue-300">CFO, RetailTech Solutions</div>
                <div className="text-blue-400 text-sm mt-2">+23% rentabilidad • 95% precisión predictiva</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-blue-900 to-cyan-900 py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              ¿Listo para decisiones basadas en datos?
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-blue-200">
              Descubre el poder de tus datos con nuestro sistema de analytics
              con IA. Demo personalizada sin compromiso.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contacto"
                className="rounded-lg bg-white px-6 py-3 text-base font-semibold text-blue-900 shadow-sm hover:bg-blue-50 transition-colors"
              >
                Ver demo en vivo
              </a>
              <a
                href="/precios"
                className="rounded-lg border border-white px-6 py-3 text-base font-semibold text-white hover:bg-white hover:text-blue-900 transition-colors"
              >
                Precios Analytics
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}