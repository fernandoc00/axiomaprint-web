import { Metadata } from "next"
import {
  Brain,
  TrendingUp,
  Database,
  Target,
  Lightbulb,
  Layers,
  Gauge,
  Search,
  ArrowRight,
  CheckCircle,
  BarChart3,
  PieChart,
  LineChart,
  Activity,
  Calendar,
  Users,
  DollarSign,
  AlertTriangle,
  Zap,
  Globe
} from "lucide-react"

export const metadata: Metadata = {
  title: "Business Intelligence | Axiomaprint - Inteligencia Empresarial Avanzada",
  description: "Plataforma completa de Business Intelligence con IA. Descubre insights ocultos, predice tendencias del mercado y optimiza tu estrategia empresarial con datos inteligentes.",
}

const biCapabilities = [
  {
    icon: Brain,
    title: "Inteligencia Artificial Avanzada",
    description: "Algoritmos de ML que descubren patrones ocultos y predicen el futuro de tu negocio.",
    features: ["Machine Learning", "Predicción automática", "Detección anomalías", "Recomendaciones IA"]
  },
  {
    icon: Database,
    title: "Data Warehouse Unificado",
    description: "Centraliza datos de todas las fuentes en un repositorio único para análisis completo.",
    features: ["ETL automático", "Data Lake", "Historial completo", "Calidad datos"]
  },
  {
    icon: Search,
    title: "Exploración Inteligente",
    description: "Encuentra insights en segundos con búsquedas en lenguaje natural y sugerencias IA.",
    features: ["Consultas naturales", "Auto-sugerencias", "Drill-down infinito", "Exploración guiada"]
  },
  {
    icon: Target,
    title: "Análisis Predictivo",
    description: "Anticipa tendencias del mercado y comportamientos con modelos predictivos avanzados.",
    features: ["Forecasting automático", "Modelado estadístico", "Simulaciones Monte Carlo", "Escenarios what-if"]
  },
  {
    icon: Layers,
    title: "Segmentación Dinámica",
    description: "Analiza datos por múltiples dimensiones con segmentaciones automáticas inteligentes.",
    features: ["Clustering automático", "RFM avanzado", "Cohortes dinámicos", "Perfiles comportamiento"]
  },
  {
    icon: Gauge,
    title: "Monitorización Tiempo Real",
    description: "KPIs en vivo con alertas automáticas cuando se detectan cambios significativos.",
    features: ["Streaming analytics", "Alertas inteligentes", "Umbrales adaptativos", "Notificaciones push"]
  }
]

const industryUses = [
  {
    industry: "Retail & E-commerce",
    icon: DollarSign,
    useCases: [
      "Análisis de cesta de compra",
      "Optimización de precios dinámicos",
      "Predicción de demanda",
      "Análisis de churn de clientes"
    ]
  },
  {
    industry: "Manufacturing",
    icon: Activity,
    useCases: [
      "Optimización de cadena suministro",
      "Mantenimiento predictivo",
      "Control de calidad automático",
      "Eficiencia operacional"
    ]
  },
  {
    industry: "Servicios Financieros",
    icon: TrendingUp,
    useCases: [
      "Análisis de riesgo crediticio",
      "Detección de fraude",
      "Optimización de portfolio",
      "Cumplimiento regulatorio"
    ]
  },
  {
    industry: "Healthcare",
    icon: Users,
    useCases: [
      "Análisis de resultados clínicos",
      "Optimización de recursos",
      "Predicción de epidemias",
      "Gestión de inventario médico"
    ]
  }
]

const reportTypes = [
  {
    type: "Ejecutivos",
    description: "Resúmenes de alto nivel para la toma de decisiones estratégicas",
    frequency: "Semanal/Mensual",
    audience: "C-Level, Directores",
    metrics: ["ROI", "Growth Rate", "Market Share", "Profit Margins"]
  },
  {
    type: "Operacionales",
    description: "Métricas diarias para optimización de operaciones",
    frequency: "Diario/Tiempo Real",
    audience: "Managers, Supervisores",
    metrics: ["Productivity", "Quality", "Efficiency", "Cost per Unit"]
  },
  {
    type: "Financieros",
    description: "Análisis profundo de performance financiera y presupuestos",
    frequency: "Mensual/Trimestral",
    audience: "CFO, Controllers",
    metrics: ["P&L", "Cash Flow", "Budget Variance", "EBITDA"]
  },
  {
    type: "Comerciales",
    description: "Análisis de ventas, clientes y market performance",
    frequency: "Semanal",
    audience: "Sales Teams, CMO",
    metrics: ["Sales Pipeline", "Conversion Rate", "Customer LTV", "CAC"]
  }
]

const dataVisualizationTypes = [
  { name: "Dashboards Interactivos", count: "50+", description: "Dashboards prediseñados listos para usar" },
  { name: "Tipos de Gráficos", count: "25+", description: "Visualizaciones desde básicas hasta avanzadas" },
  { name: "Fuentes de Datos", count: "100+", description: "Conectores nativos a sistemas populares" },
  { name: "Usuarios Concurrentes", count: "1000+", description: "Escalabilidad empresarial garantizada" }
]

export default function BusinessIntelligencePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-white">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-emerald-900 to-teal-900 py-32">
        <div className="absolute inset-0 bg-grid-white/5"></div>
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
              Business Intelligence
            </h1>
            <p className="mt-6 text-lg leading-8 text-emerald-200">
              Convierte datos en ventaja competitiva. IA avanzada, análisis predictivo
              y visualizaciones inteligentes para decisiones estratégicas acertadas.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <a
                href="/contacto"
                className="rounded-lg bg-white px-6 py-3 text-base font-semibold text-emerald-900 shadow-sm hover:bg-emerald-50 transition-colors"
              >
                Demo personalizada
              </a>
              <a
                href="/precios"
                className="text-base font-semibold leading-6 text-white hover:text-emerald-200 transition-colors"
              >
                Ver precios BI <ArrowRight className="inline w-4 h-4 ml-1" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="bg-white py-12">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {dataVisualizationTypes.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl font-bold text-emerald-900">{stat.count}</div>
                <div className="text-sm font-medium text-emerald-700">{stat.name}</div>
                <div className="text-xs text-emerald-600">{stat.description}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Capabilities */}
      <div className="py-16 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:text-center mb-16">
            <h2 className="text-base font-semibold leading-7 text-emerald-600">
              Inteligencia empresarial completa
            </h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-emerald-900 sm:text-4xl">
              Descubre el poder oculto de tus datos
            </p>
            <p className="mt-6 text-lg leading-8 text-emerald-600">
              Desde exploración básica hasta machine learning avanzado,
              nuestra plataforma BI se adapta a cualquier nivel de complejidad analítica.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {biCapabilities.map((capability, index) => {
              const Icon = capability.icon
              return (
                <div
                  key={index}
                  className="relative rounded-2xl border border-emerald-200 bg-white p-8 shadow-sm transition-all duration-300 hover:border-emerald-400 hover:shadow-lg"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-emerald-100">
                    <Icon className="h-6 w-6 text-emerald-600" />
                  </div>
                  <h3 className="mt-6 text-lg font-semibold text-emerald-900">
                    {capability.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-emerald-600 mb-4">
                    {capability.description}
                  </p>
                  <ul className="space-y-1">
                    {capability.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm text-emerald-700">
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

      {/* AI Intelligence Section */}
      <div className="bg-emerald-50 py-16 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold text-emerald-900 mb-6">
                IA que entiende tu negocio
              </h3>
              <p className="text-lg text-emerald-700 mb-8">
                Nuestros modelos de inteligencia artificial aprenden continuamente de tus datos,
                identificando patrones que los humanos no podríamos detectar y prediciendo
                tendencias futuras con precisión excepcional.
              </p>
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-100">
                      <Lightbulb className="h-5 w-5 text-emerald-600" />
                    </div>
                  </div>
                  <div className="ml-4">
                    <h4 className="text-lg font-semibold text-emerald-900">Insights Automáticos</h4>
                    <p className="text-emerald-700">La IA encuentra automáticamente patrones y anomalías relevantes</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-100">
                      <TrendingUp className="h-5 w-5 text-emerald-600" />
                    </div>
                  </div>
                  <div className="ml-4">
                    <h4 className="text-lg font-semibold text-emerald-900">Predicciones Precisas</h4>
                    <p className="text-emerald-700">Forecasting con 95%+ de precisión para planificación estratégica</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-100">
                      <AlertTriangle className="h-5 w-5 text-emerald-600" />
                    </div>
                  </div>
                  <div className="ml-4">
                    <h4 className="text-lg font-semibold text-emerald-900">Alertas Inteligentes</h4>
                    <p className="text-emerald-700">Notificaciones proactivas cuando algo requiere atención</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-white rounded-lg shadow-2xl border border-emerald-200 p-6">
                <div className="bg-gradient-to-br from-emerald-100 to-teal-100 rounded-lg h-80 flex items-center justify-center">
                  <div className="text-center text-emerald-600">
                    <Brain className="w-16 h-16 mx-auto mb-4 opacity-60" />
                    <p className="text-sm font-medium">Motor de IA</p>
                    <p className="text-xs mt-1">Análisis predictivo automático</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Industry Use Cases */}
      <div className="py-16 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-emerald-900 sm:text-4xl">
              Casos de uso por industria
            </h2>
            <p className="mt-6 text-lg leading-8 text-emerald-600">
              Nuestra plataforma BI se adapta a las necesidades específicas
              de cada sector, proporcionando insights relevantes y accionables.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {industryUses.map((industry, index) => {
              const Icon = industry.icon
              return (
                <div key={index} className="rounded-2xl border border-emerald-200 bg-white p-6 shadow-sm">
                  <div className="flex items-center mb-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-100 mr-3">
                      <Icon className="h-6 w-6 text-emerald-600" />
                    </div>
                    <h3 className="font-bold text-emerald-900">{industry.industry}</h3>
                  </div>
                  <ul className="space-y-2">
                    {industry.useCases.map((useCase, useCaseIndex) => (
                      <li key={useCaseIndex} className="text-sm text-emerald-700 flex items-start">
                        <CheckCircle className="w-4 h-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                        {useCase}
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Report Types */}
      <div className="bg-emerald-50 py-16 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-emerald-900 sm:text-4xl">
              Reportes para cada nivel organizacional
            </h2>
            <p className="mt-6 text-lg leading-8 text-emerald-600">
              Desde informes ejecutivos hasta análisis operacionales detallados,
              cada stakeholder recibe exactamente la información que necesita.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
            {reportTypes.map((report, index) => (
              <div key={index} className="rounded-2xl border border-emerald-200 bg-white p-8 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-emerald-900">Reportes {report.type}</h3>
                  <div className="text-sm text-emerald-600">{report.frequency}</div>
                </div>
                <p className="text-emerald-700 mb-4">{report.description}</p>
                <div className="mb-4">
                  <div className="text-sm font-medium text-emerald-800 mb-2">Audiencia: {report.audience}</div>
                  <div className="grid grid-cols-2 gap-2">
                    {report.metrics.map((metric, metricIndex) => (
                      <div key={metricIndex} className="text-sm text-emerald-700 bg-emerald-50 px-2 py-1 rounded">
                        {metric}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Integration & Scalability */}
      <div className="py-16 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8 items-center">
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 mb-4">
                <Globe className="h-8 w-8 text-emerald-600" />
              </div>
              <h3 className="text-lg font-bold text-emerald-900 mb-2">
                Integración Universal
              </h3>
              <p className="text-emerald-600">
                Conecta con 100+ fuentes de datos diferentes sin código
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 mb-4">
                <Zap className="h-8 w-8 text-emerald-600" />
              </div>
              <h3 className="text-lg font-bold text-emerald-900 mb-2">
                Performance Extremo
              </h3>
              <p className="text-emerald-600">
                Procesa millones de registros en segundos
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 mb-4">
                <Users className="h-8 w-8 text-emerald-600" />
              </div>
              <h3 className="text-lg font-bold text-emerald-900 mb-2">
                Escalabilidad Total
              </h3>
              <p className="text-emerald-600">
                Desde startups hasta empresas Fortune 500
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Testimonial */}
      <div className="py-16 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <div className="rounded-3xl bg-emerald-900 px-8 py-16">
              <blockquote className="text-xl font-medium text-white sm:text-2xl">
                "El BI de Axiomaprint ha transformado completamente nuestra toma de decisiones.
                Las predicciones de IA nos han permitido anticipar cambios del mercado con
                3 meses de ventaja, resultando en un crecimiento del 40% en ingresos."
              </blockquote>
              <div className="mt-8">
                <div className="font-semibold text-white">Elena Vázquez</div>
                <div className="text-emerald-300">Chief Data Officer, InnovateCorp</div>
                <div className="text-emerald-400 text-sm mt-2">+40% ingresos • 95% precisión predictiva</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-emerald-900 to-teal-900 py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              ¿Listo para decisiones inteligentes?
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-emerald-200">
              Descubre cómo el Business Intelligence con IA puede transformar
              tu empresa. Demo personalizada con tus propios datos.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contacto"
                className="rounded-lg bg-white px-6 py-3 text-base font-semibold text-emerald-900 shadow-sm hover:bg-emerald-50 transition-colors"
              >
                Demo con tus datos
              </a>
              <a
                href="/precios"
                className="rounded-lg border border-white px-6 py-3 text-base font-semibold text-white hover:bg-white hover:text-emerald-900 transition-colors"
              >
                Planes Enterprise BI
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}