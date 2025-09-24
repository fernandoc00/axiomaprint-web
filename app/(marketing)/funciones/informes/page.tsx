import { Metadata } from "next";
import {
  BarChart3,
  PieChart,
  TrendingUp,
  FileBarChart,
  Download,
  CheckCircle,
  ArrowRight,
  Target,
  Brain,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Informes y Análisis Empresarial | Axiomaprint - Business Intelligence",
  description: "Informes financieros automáticos, dashboards interactivos, análisis predictivo con IA y KPIs en tiempo real para tomar mejores decisiones.",
};

const features = [
  {
    icon: BarChart3,
    title: "Dashboards interactivos",
    description: "Visualiza tus KPIs más importantes en dashboards personalizables y actualizados en tiempo real."
  },
  {
    icon: FileBarChart,
    title: "Informes financieros automáticos",
    description: "Balance, P&L, flujo de caja y análisis de ratios generados automáticamente cada mes."
  },
  {
    icon: Brain,
    title: "Análisis predictivo con IA",
    description: "Predicciones de ventas, análisis de tendencias y recomendaciones basadas en inteligencia artificial."
  },
  {
    icon: PieChart,
    title: "Análisis de rentabilidad",
    description: "Identifica tus productos y clientes más rentables con análisis detallados de márgenes."
  },
  {
    icon: TrendingUp,
    title: "Comparativas temporales",
    description: "Compara períodos, analiza tendencias y mide el crecimiento de tu negocio a lo largo del tiempo."
  },
  {
    icon: Download,
    title: "Exportación avanzada",
    description: "Exporta todos tus informes a Excel, PDF o conecta con herramientas de BI externas."
  }
];

const reportsBlocks = [
  {
    icon: BarChart3,
    title: "Dashboards ejecutivos en tiempo real",
    subtitle: "Toda la información crítica en una sola vista",
    description: "Dashboards personalizables que muestran los KPIs más importantes de tu negocio actualizados automáticamente, para que siempre tengas el control total.",
    features: [
      "KPIs personalizables según tu tipo de negocio.",
      "Actualización automática cada hora con datos reales.",
      "Alertas visuales cuando métricas están fuera de rango.",
      "Comparativas con objetivos y períodos anteriores.",
      "Acceso desde cualquier dispositivo móvil o desktop."
    ],
    image: "dashboards-ejecutivos.jpg"
  },
  {
    icon: FileBarChart,
    title: "Informes financieros profesionales",
    subtitle: "Reportes listos para dirección y auditorías",
    description: "Informes financieros completos generados automáticamente: balance de situación, cuenta de pérdidas y ganancias, análisis de ratios y cash flow.",
    features: [
      "Balance de situación con comparativas interanuales.",
      "Cuenta de P&L con análisis de desviaciones.",
      "Cash flow y análisis de liquidez automatizado.",
      "Ratios financieros con benchmarks del sector.",
      "Formatos profesionales listos para presentación."
    ],
    image: "informes-financieros.jpg"
  },
  {
    icon: Brain,
    title: "Inteligencia artificial para insights",
    subtitle: "La IA encuentra patrones que tú no ves",
    description: "Algoritmos de machine learning que analizan tus datos para encontrar patrones ocultos, predecir tendencias y sugerir acciones para mejorar resultados.",
    features: [
      "Predicción de ventas basada en históricos y tendencias.",
      "Identificación automática de anomalías en los datos.",
      "Recomendaciones personalizadas para optimizar resultados.",
      "Análisis de correlaciones entre diferentes métricas.",
      "Alertas proactivas sobre oportunidades y riesgos."
    ],
    image: "ia-insights.jpg"
  },
  {
    icon: Target,
    title: "Análisis de rentabilidad detallado",
    subtitle: "Descubre dónde realmente ganas dinero",
    description: "Análisis profundo de rentabilidad por producto, cliente, proyecto y canal de venta para identificar dónde está tu verdadero valor.",
    features: [
      "Rentabilidad por producto con análisis ABC.",
      "Margen por cliente y análisis de valor de vida.",
      "Rentabilidad por canal de venta y campaña.",
      "Análisis de costes directos e indirectos.",
      "Identificación de productos y clientes no rentables."
    ],
    image: "analisis-rentabilidad.jpg"
  }
];

const benefits = [
  { metric: "75%", description: "Reducción tiempo informes" },
  { metric: "95%", description: "Precisión datos" },
  { metric: "50%", description: "Mejor toma decisiones" },
  { metric: "24/7", description: "Acceso informes" }
];

const testimonial = {
  quote: "Los informes automáticos de Axiomaprint han transformado nuestra capacidad de análisis. Lo que antes nos llevaba días preparar, ahora está disponible instantáneamente. Las predicciones de la IA nos han ayudado a anticipar problemas y oportunidades.",
  name: "Miguel Fernández",
  position: "Controller Financiero",
  company: "Grupo Industrial Norte",
  employees: "150 empleados"
};

const reportsFeatures = [
  "Dashboards personalizables en tiempo real",
  "Informes financieros automáticos",
  "Análisis de rentabilidad por producto/cliente",
  "Predicciones con inteligencia artificial",
  "Comparativas temporales y tendencias",
  "KPIs personalizados por industria",
  "Exportación a Excel, PDF y BI tools",
  "Alertas automáticas de métricas críticas",
  "Análisis de flujo de caja predictivo",
  "Reportes de cumplimiento fiscal",
  "Análisis de eficiencia operativa",
  "Integración con sistemas externos"
];

export default function InformesPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-50 via-blue-50 to-cyan-50 pt-32 pb-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-sm font-medium mb-6">
                <BarChart3 className="w-4 h-4 mr-2" />
                Business Intelligence
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                Informes inteligentes que
                <span className="text-indigo-600"> impulsan decisiones</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Dashboards en tiempo real, informes automáticos y análisis predictivo con IA
                para que tomes las mejores decisiones basadas en datos reales.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Button asChild size="lg" className="bg-indigo-600 hover:bg-indigo-700">
                  <Link href="/portal/register">
                    Probar gratis 30 días <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-indigo-600 text-indigo-600 hover:bg-indigo-50">
                  <Link href="/contacto">
                    Ver demo interactiva
                  </Link>
                </Button>
              </div>

              <div className="grid grid-cols-2 gap-6">
                {benefits.slice(0, 2).map((benefit, index) => (
                  <div key={index} className="text-center">
                    <div className="text-2xl font-bold text-indigo-600 mb-1">
                      {benefit.metric}
                    </div>
                    <div className="text-sm text-gray-600">
                      {benefit.description}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Analytics dashboard placeholder */}
            <div className="relative">
              <div className="bg-white rounded-xl shadow-2xl p-6 border">
                <div className="bg-gradient-to-br from-indigo-50 to-cyan-50 rounded-lg h-96 flex items-center justify-center">
                  <div className="text-center text-indigo-400">
                    <BarChart3 className="w-16 h-16 mx-auto mb-4 opacity-50" />
                    <p className="text-sm">Analytics Dashboard</p>
                    <p className="text-xs mt-1">600x500px screenshot</p>
                  </div>
                </div>
              </div>

              {/* Floating analytics metrics */}
              <div className="absolute -top-4 -left-4 bg-white rounded-lg shadow-lg p-3 border">
                <div className="text-lg font-bold text-indigo-600">+25%</div>
                <div className="text-xs text-gray-600">Crecimiento</div>
              </div>
              <div className="absolute top-8 -right-4 bg-white rounded-lg shadow-lg p-3 border">
                <div className="text-lg font-bold text-green-600">€180K</div>
                <div className="text-xs text-gray-600">Revenue MTD</div>
              </div>
              <div className="absolute -bottom-4 right-8 bg-white rounded-lg shadow-lg p-3 border">
                <div className="text-lg font-bold text-purple-600">15</div>
                <div className="text-xs text-gray-600">Informes activos</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Business Intelligence para empresas inteligentes
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Convierte tus datos en insights accionables con herramientas avanzadas
              de análisis e informes automatizados.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="p-6 rounded-xl border border-gray-200 hover:shadow-lg hover:border-indigo-300 transition-all group">
                  <Icon className="w-10 h-10 text-indigo-600 mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Detailed Reports Blocks */}
      {reportsBlocks.map((block, index) => {
        const Icon = block.icon;
        const isEven = index % 2 === 0;

        return (
          <section key={index} className={`py-20 ${isEven ? 'bg-gray-50' : 'bg-white'}`}>
            <div className="container mx-auto px-4">
              <div className={`grid lg:grid-cols-2 gap-16 items-center ${!isEven ? 'lg:grid-flow-col-dense' : ''}`}>
                <div className={!isEven ? 'lg:col-start-2' : ''}>
                  <div className="flex items-center mb-6">
                    <Icon className="w-12 h-12 text-indigo-600 mr-4" />
                    <div>
                      <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                        {block.title}
                      </h2>
                      <p className="text-lg text-indigo-600 font-medium mt-2">
                        {block.subtitle}
                      </p>
                    </div>
                  </div>

                  <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                    {block.description}
                  </p>

                  <div className="space-y-4 mb-8">
                    {block.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <Button asChild className="bg-indigo-600 hover:bg-indigo-700">
                    <Link href="/portal/register">
                      Empezar gratis <ArrowRight className="ml-2 w-4 h-4" />
                    </Link>
                  </Button>
                </div>

                <div className={!isEven ? 'lg:col-start-1 lg:row-start-1' : ''}>
                  <div className="bg-white rounded-2xl p-8 shadow-lg border">
                    <div className="bg-gray-50 rounded-xl h-80 flex items-center justify-center">
                      <div className="text-center text-gray-400">
                        <Icon className="w-16 h-16 mx-auto mb-4 opacity-50" />
                        <p className="text-sm">{block.image}</p>
                        <p className="text-xs mt-1">600x320px screenshot</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* Reports Features List */}
      <section className="py-20 bg-indigo-600">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Suite completa de Business Intelligence
            </h2>
            <p className="text-lg text-indigo-100 max-w-3xl mx-auto">
              Herramientas profesionales para análisis de datos, informes automáticos
              y toma de decisiones basada en inteligencia artificial.
            </p>
          </div>

          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
            {reportsFeatures.map((feature, index) => (
              <div key={index} className="flex items-center bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                <CheckCircle className="w-6 h-6 text-indigo-300 mr-4 flex-shrink-0" />
                <span className="text-white font-medium">{feature}</span>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg" variant="secondary" className="bg-white text-indigo-600 hover:bg-gray-50 text-lg px-8 py-4">
              <Link href="/funciones">
                Ver todas las funciones <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl p-12 shadow-lg border">
              <div className="text-center mb-8">
                <div className="w-20 h-20 bg-indigo-200 rounded-full mx-auto mb-6 flex items-center justify-center">
                  <TrendingUp className="w-10 h-10 text-indigo-600" />
                </div>

                <blockquote className="text-xl text-gray-700 mb-6 italic leading-relaxed">
                  "{testimonial.quote}"
                </blockquote>

                <div>
                  <div className="font-semibold text-gray-900 text-lg">
                    {testimonial.name}
                  </div>
                  <div className="text-indigo-600 font-medium">
                    {testimonial.position} • {testimonial.company}
                  </div>
                  <div className="text-gray-600 text-sm">
                    {testimonial.employees}
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-4 gap-6">
                {benefits.map((benefit, index) => (
                  <div key={index} className="text-center">
                    <div className="text-2xl font-bold text-indigo-600 mb-1">
                      {benefit.metric}
                    </div>
                    <div className="text-sm text-gray-600">
                      {benefit.description}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-indigo-600 to-purple-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Transforma datos en decisiones inteligentes
          </h2>
          <p className="text-lg text-indigo-100 mb-8 max-w-2xl mx-auto">
            Únete a empresas que ya toman decisiones más inteligentes con informes
            automáticos y análisis predictivo con IA.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button asChild size="lg" variant="secondary" className="bg-white text-indigo-600 hover:bg-gray-50">
              <Link href="/portal/register">
                Empezar gratis ahora
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-gray-300 text-indigo-600 hover:bg-indigo-600 hover:text-white hover:border-indigo-600 transition-all duration-300 hover:shadow-lg hover:shadow-indigo-600/25 hover:scale-105">
              <Link href="/contacto">
                Ver demo interactiva
              </Link>
            </Button>
          </div>
          <p className="text-sm text-indigo-200">
            30 días gratis • Dashboards incluidos • IA predictiva
          </p>
        </div>
      </section>
    </div>
  );
}