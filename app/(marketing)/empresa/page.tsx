import { Metadata } from "next";
import {
  Building2,
  Users,
  BarChart3,
  FileText,
  TrendingUp,
  Shield,
  Clock,
  CheckCircle,
  ArrowRight,
  Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Software de gestión para Empresas | Axiomaprint - Facturación, Contabilidad e IA",
  description: "La plataforma completa para empresas que buscan automatizar su gestión financiera. Facturación, contabilidad, inventario, análisis con IA y mucho más.",
};

const functionalityBlocks = [
  {
    icon: FileText,
    title: "Facturación profesional y automatizada",
    subtitle: "Genera facturas perfectas en segundos",
    description: "Crea facturas profesionales, automatiza procesos recurrentes y mantén el control total de tus cobros con nuestra plataforma avanzada.",
    features: [
      "Plantillas personalizables con tu identidad corporativa.",
      "Facturación automática para servicios recurrentes.",
      "Seguimiento en tiempo real del estado de cobros.",
      "Recordatorios automáticos para facturas vencidas.",
      "Integración con sistemas de pago múltiples."
    ],
    image: "facturacion-empresas.jpg"
  },
  {
    icon: BarChart3,
    title: "Análisis financiero con Inteligencia Artificial",
    subtitle: "Decisiones más inteligentes basadas en datos",
    description: "Nuestra IA analiza tus datos financieros para ofrecerte insights accionables y predicciones que mejoren tu rentabilidad.",
    features: [
      "Análisis predictivo de flujo de caja y liquidez.",
      "Detección automática de patrones y anomalías.",
      "Recomendaciones personalizadas de optimización.",
      "Comparativas automáticas con benchmarks del sector.",
      "Alertas proactivas sobre riesgos financieros."
    ],
    image: "analisis-ia.jpg"
  },
  {
    icon: Users,
    title: "Gestión completa de equipos y proyectos",
    subtitle: "Coordina equipos desde una sola plataforma",
    description: "Gestiona usuarios, permisos y proyectos empresariales con control granular y visibilidad total sobre la actividad del equipo.",
    features: [
      "Roles y permisos personalizables por departamento.",
      "Seguimiento de productividad y tiempos por proyecto.",
      "Colaboración en tiempo real entre equipos.",
      "Histórico completo de actividades y cambios.",
      "Integración con herramientas de gestión existentes."
    ],
    image: "equipos.jpg"
  },
  {
    icon: Building2,
    title: "Multi-empresa y consolidación",
    subtitle: "Gestiona múltiples empresas desde un panel",
    description: "Perfecta para grupos empresariales. Gestiona varias empresas simultáneamente con reportes consolidados y análisis comparativos.",
    features: [
      "Panel unificado para todas tus empresas.",
      "Reportes consolidados y análisis comparativos.",
      "Transferencias inter-empresa automatizadas.",
      "Control centralizado con autonomía operativa.",
      "Cumplimiento fiscal específico por jurisdicción."
    ],
    image: "multi-empresa.jpg"
  }
];

const benefits = [
  {
    icon: TrendingUp,
    title: "Crece un 40% más rápido",
    description: "Las empresas que usan Axiomaprint crecen 40% más rápido al optimizar su gestión financiera."
  },
  {
    icon: Clock,
    title: "Ahorra 25 horas semanales",
    description: "Automatiza tareas repetitivas y libera tiempo para actividades estratégicas de tu negocio."
  },
  {
    icon: Shield,
    title: "100% seguro y compliant",
    description: "Cumple con todas las normativas fiscales. Tus datos están protegidos con encriptación bancaria."
  },
  {
    icon: BarChart3,
    title: "Mejora un 60% en decisiones",
    description: "Toma decisiones más acertadas con dashboards en tiempo real y análisis predictivo con IA."
  }
];

const enterpriseFeatures = [
  "Facturación y contabilidad automatizada",
  "Gestión avanzada de inventario y stock",
  "CRM integrado con seguimiento de ventas",
  "Análisis financiero con Inteligencia Artificial",
  "Multi-empresa y reportes consolidados",
  "Roles y permisos granulares por departamento",
  "Integración con ERPs y sistemas existentes",
  "API completa para desarrollos a medida",
  "Soporte 24/7 con account manager dedicado",
  "Cumplimiento fiscal automático (Verifactu, SII)",
  "Backup y recuperación de datos automatizada",
  "Auditoría completa de actividades"
];

const testimonial = {
  quote: "Desde que implementamos Axiomaprint, hemos mejorado nuestra eficiencia operativa en un 65%. La automatización y los análisis con IA nos han permitido tomar decisiones más estratégicas y reducir significativamente los errores administrativos.",
  name: "María González",
  position: "CFO",
  company: "TechSolutions Group",
  employees: "120 empleados",
  revenue: "€15M facturación anual",
  image: "maria-gonzalez.jpg"
};

const stats = [
  { value: "500+", label: "Empresas confían en nosotros" },
  { value: "98%", label: "Satisfacción del cliente" },
  { value: "40%", label: "Reducción costes administrativos" },
  { value: "24/7", label: "Soporte empresarial" }
];

export default function EmpresaPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 pt-32 pb-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Building2 className="w-4 h-4 mr-2" />
                Solución Empresarial
              </div>

              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                La plataforma que
                <span className="text-blue-600"> escala con tu empresa</span>
              </h1>

              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Automatiza tu gestión financiera, optimiza procesos empresariales y toma decisiones más inteligentes
                con nuestra plataforma potenciada por IA diseñada para empresas en crecimiento.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700 text-lg px-8 py-4">
                  <Link href="/contacto">
                    Solicitar demo personalizada <ArrowRight className="ml-2 w-5 h-5" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50 text-lg px-8 py-4">
                  <Link href="/portal/register">
                    Probar gratis 30 días
                  </Link>
                </Button>
              </div>

              <div className="grid grid-cols-2 gap-8">
                {stats.slice(0, 2).map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-3xl font-bold text-blue-600 mb-1">
                      {stat.value}
                    </div>
                    <div className="text-sm text-gray-600">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Enterprise Dashboard Placeholder */}
            <div className="relative">
              <div className="bg-white rounded-2xl shadow-2xl p-8 border">
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl h-96 flex items-center justify-center">
                  <div className="text-center text-blue-400">
                    <Building2 className="w-20 h-20 mx-auto mb-4 opacity-50" />
                    <p className="text-sm">Enterprise Dashboard</p>
                    <p className="text-xs mt-1">700x400px screenshot</p>
                  </div>
                </div>
              </div>

              {/* Floating metrics */}
              <div className="absolute -top-6 -left-6 bg-white rounded-xl shadow-lg p-4 border">
                <div className="flex items-center">
                  <TrendingUp className="w-8 h-8 text-green-500 mr-3" />
                  <div>
                    <div className="text-2xl font-bold text-gray-900">+45%</div>
                    <div className="text-xs text-gray-600">Crecimiento</div>
                  </div>
                </div>
              </div>

              <div className="absolute top-8 -right-6 bg-white rounded-xl shadow-lg p-4 border">
                <div className="flex items-center">
                  <Users className="w-8 h-8 text-blue-500 mr-3" />
                  <div>
                    <div className="text-2xl font-bold text-gray-900">150</div>
                    <div className="text-xs text-gray-600">Usuarios activos</div>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-6 right-12 bg-white rounded-xl shadow-lg p-4 border">
                <div className="flex items-center">
                  <BarChart3 className="w-8 h-8 text-purple-500 mr-3" />
                  <div>
                    <div className="text-2xl font-bold text-gray-900">€2.5M</div>
                    <div className="text-xs text-gray-600">Facturación</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Por qué las empresas líderes eligen Axiomaprint
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Más de 500 empresas ya han optimizado su gestión financiera y acelerado su crecimiento con nuestra plataforma.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <div key={index} className="text-center group hover:scale-105 transition-transform">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-200 transition-colors">
                    <Icon className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Functionality Blocks */}
      {functionalityBlocks.map((block, index) => {
        const Icon = block.icon;
        const isEven = index % 2 === 0;

        return (
          <section key={index} className={`py-20 ${isEven ? 'bg-gray-50' : 'bg-white'}`}>
            <div className="container mx-auto px-4">
              <div className={`grid lg:grid-cols-2 gap-16 items-center ${!isEven ? 'lg:grid-flow-col-dense' : ''}`}>
                <div className={!isEven ? 'lg:col-start-2' : ''}>
                  <div className="flex items-center mb-6">
                    <Icon className="w-12 h-12 text-blue-600 mr-4" />
                    <div>
                      <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                        {block.title}
                      </h2>
                      <p className="text-lg text-blue-600 font-medium mt-2">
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

                  <Button asChild className="bg-blue-600 hover:bg-blue-700">
                    <Link href="/contacto">
                      Solicitar demo <ArrowRight className="ml-2 w-4 h-4" />
                    </Link>
                  </Button>
                </div>

                <div className={!isEven ? 'lg:col-start-1 lg:row-start-1' : ''}>
                  <div className="bg-white rounded-2xl p-8 shadow-lg border">
                    <div className="bg-gray-100 rounded-xl h-80 flex items-center justify-center">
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

      {/* Enterprise Features List */}
      <section className="py-20 bg-blue-600">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Todo lo que necesita tu empresa en una sola plataforma
            </h2>
            <p className="text-lg text-blue-100 max-w-3xl mx-auto">
              Funcionalidades empresariales diseñadas para escalabilidad, seguridad y eficiencia operativa.
            </p>
          </div>

          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
            {enterpriseFeatures.map((feature, index) => (
              <div key={index} className="flex items-center bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                <CheckCircle className="w-6 h-6 text-blue-300 mr-4 flex-shrink-0" />
                <span className="text-white font-medium">{feature}</span>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg" variant="secondary" className="bg-white text-blue-600 hover:bg-gray-50 text-lg px-8 py-4">
              <Link href="/funciones">
                Ver todas las funcionalidades <ArrowRight className="ml-2 w-5 h-5" />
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
              <div className="grid md:grid-cols-3 gap-8 items-center">
                <div className="md:col-span-1 text-center">
                  <div className="w-24 h-24 bg-blue-200 rounded-full mx-auto mb-6 flex items-center justify-center">
                    <Building2 className="w-12 h-12 text-blue-600" />
                  </div>
                  <div className="font-bold text-gray-900 text-lg">
                    {testimonial.name}
                  </div>
                  <div className="text-blue-600 font-medium">
                    {testimonial.position}
                  </div>
                  <div className="text-gray-600 font-medium">
                    {testimonial.company}
                  </div>
                  <div className="text-sm text-gray-500 mt-2">
                    {testimonial.employees}
                  </div>
                  <div className="text-sm text-gray-500">
                    {testimonial.revenue}
                  </div>
                </div>

                <div className="md:col-span-2">
                  <div className="flex mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <blockquote className="text-xl text-gray-700 italic leading-relaxed mb-6">
                    "{testimonial.quote}"
                  </blockquote>

                  <div className="grid grid-cols-2 gap-6">
                    {stats.slice(2, 4).map((stat, index) => (
                      <div key={index} className="text-center">
                        <div className="text-2xl font-bold text-blue-600 mb-1">
                          {stat.value}
                        </div>
                        <div className="text-sm text-gray-600">
                          {stat.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Transforma la gestión de tu empresa hoy
          </h2>
          <p className="text-lg text-blue-100 mb-8 max-w-3xl mx-auto">
            Únete a las empresas líderes que ya han automatizado su gestión financiera y
            han acelerado su crecimiento con Axiomaprint.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button asChild size="lg" variant="secondary" className="bg-white text-blue-600 hover:bg-gray-50 text-lg px-8 py-4">
              <Link href="/contacto">
                Hablar con un especialista
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-gray-300 text-blue-600 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all duration-300 hover:shadow-lg hover:shadow-blue-600/25 hover:scale-105 text-lg px-8 py-4">
              <Link href="/portal/register">
                Probar gratis 30 días
              </Link>
            </Button>
          </div>

          <div className="flex flex-wrap justify-center gap-8 text-sm text-blue-200">
            <div className="flex items-center">
              <CheckCircle className="w-4 h-4 mr-2" />
              Demo personalizada gratuita
            </div>
            <div className="flex items-center">
              <CheckCircle className="w-4 h-4 mr-2" />
              Configuración e implementación incluida
            </div>
            <div className="flex items-center">
              <CheckCircle className="w-4 h-4 mr-2" />
              Account manager dedicado
            </div>
            <div className="flex items-center">
              <CheckCircle className="w-4 h-4 mr-2" />
              Soporte 24/7
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}