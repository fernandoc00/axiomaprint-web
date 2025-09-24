import { Metadata } from "next";
import {
  Users,
  MessageCircle,
  BarChart3,
  Calendar,
  CheckCircle,
  ArrowRight,
  Target,
  TrendingUp,
  Heart,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Gestión de Clientes CRM | Axiomaprint - Relaciones que generan resultados",
  description: "CRM integrado para gestionar clientes, seguimiento de ventas, historial de comunicaciones y análisis de rentabilidad. Todo en una plataforma.",
};

const features = [
  {
    icon: Users,
    title: "Base de datos centralizada",
    description: "Mantén toda la información de tus clientes organizada y accesible desde cualquier lugar."
  },
  {
    icon: BarChart3,
    title: "Análisis de rentabilidad",
    description: "Identifica tus clientes más rentables y optimiza tu estrategia comercial con datos reales."
  },
  {
    icon: MessageCircle,
    title: "Historial de comunicaciones",
    description: "Registro completo de emails, llamadas y reuniones para un seguimiento personalizado."
  },
  {
    icon: Calendar,
    title: "Seguimiento de oportunidades",
    description: "Pipeline de ventas visual para convertir más prospectos en clientes recurrentes."
  },
  {
    icon: Target,
    title: "Segmentación inteligente",
    description: "Agrupa clientes por criterios personalizados para campañas y comunicaciones dirigidas."
  },
  {
    icon: TrendingUp,
    title: "Predicción con IA",
    description: "Algoritmos que predicen la probabilidad de compra y riesgo de fuga de clientes."
  }
];

const crmBlocks = [
  {
    icon: Users,
    title: "360° de información del cliente",
    subtitle: "Todo lo que necesitas saber en un solo lugar",
    description: "Centraliza datos de contacto, historial de compras, preferencias, comunicaciones y análisis de rentabilidad en un perfil completo de cada cliente.",
    features: [
      "Ficha completa con datos de contacto y empresa.",
      "Historial de facturación y pagos automatizado.",
      "Notas y comentarios del equipo comercial.",
      "Documentos y contratos asociados al cliente.",
      "Métricas de rentabilidad y valor de vida del cliente."
    ],
    image: "perfil-cliente-360.jpg"
  },
  {
    icon: BarChart3,
    title: "Análisis de rentabilidad por cliente",
    subtitle: "Identifica dónde está tu verdadero valor",
    description: "Analiza automáticamente la rentabilidad de cada cliente basándose en facturación, costes, frecuencia de compra y margen de beneficio.",
    features: [
      "Cálculo automático del margen por cliente y proyecto.",
      "Análisis de valor de vida del cliente (Customer LTV).",
      "Identificación de clientes de alto valor y potencial.",
      "Comparativas de rentabilidad por períodos.",
      "Alertas de clientes en riesgo de fuga."
    ],
    image: "analisis-rentabilidad.jpg"
  },
  {
    icon: Target,
    title: "Pipeline de ventas visual",
    subtitle: "Convierte más oportunidades en ventas",
    description: "Gestiona tu proceso de ventas con un pipeline visual que te permite hacer seguimiento de cada oportunidad desde el primer contacto hasta el cierre.",
    features: [
      "Fases personalizables del proceso de ventas.",
      "Arrastrar y soltar oportunidades entre fases.",
      "Probabilidad de cierre y valor estimado.",
      "Tareas y recordatorios automatizados.",
      "Informes de conversión y tiempo de ciclo."
    ],
    image: "pipeline-ventas.jpg"
  },
  {
    icon: MessageCircle,
    title: "Comunicación centralizada",
    subtitle: "Historial completo de interacciones",
    description: "Registra automáticamente emails, llamadas, reuniones y comunicaciones para mantener un seguimiento personalizado y profesional.",
    features: [
      "Integración con email para registro automático.",
      "Historial cronológico de todas las comunicaciones.",
      "Plantillas de email personalizables.",
      "Recordatorios de seguimiento inteligentes.",
      "Notas compartidas entre el equipo comercial."
    ],
    image: "comunicacion-clientes.jpg"
  }
];

const benefits = [
  { metric: "35%", description: "Aumento conversión ventas" },
  { metric: "50%", description: "Mejora seguimiento clientes" },
  { metric: "25%", description: "Reducción tiempo gestión" },
  { metric: "90%", description: "Satisfacción cliente" }
];

const testimonial = {
  quote: "Con Axiomaprint hemos mejorado significativamente nuestra relación con los clientes. El seguimiento automático y los análisis de rentabilidad nos han ayudado a enfocar nuestros esfuerzos en los clientes que realmente aportan valor.",
  name: "Roberto García",
  position: "Director Comercial",
  company: "Soluciones Digitales Pro",
  employees: "28 empleados"
};

const crmFeatures = [
  "Gestión completa de contactos y empresas",
  "Pipeline de ventas personalizable",
  "Integración automática con facturación",
  "Análisis de rentabilidad por cliente",
  "Seguimiento de comunicaciones",
  "Automatización de tareas de seguimiento",
  "Segmentación avanzada de clientes",
  "Predicción de comportamiento con IA",
  "Informes de actividad comercial",
  "Gestión de oportunidades de venta",
  "Alertas de clientes en riesgo",
  "Integración con email y calendar"
];

export default function ClientesPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-purple-50 via-indigo-50 to-blue-50 pt-32 pb-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium mb-6">
                <Users className="w-4 h-4 mr-2" />
                CRM Integrado
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                Gestión inteligente de
                <span className="text-purple-600"> clientes que convierte</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                CRM completo integrado con tu facturación. Conoce a fondo a tus clientes,
                optimiza tu proceso de ventas y construye relaciones duraderas.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Button asChild size="lg" className="bg-purple-600 hover:bg-purple-700">
                  <Link href="/portal/register">
                    Probar gratis 30 días <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-purple-600 text-purple-600 hover:bg-purple-50">
                  <Link href="/contacto">
                    Ver demo personalizada
                  </Link>
                </Button>
              </div>

              <div className="grid grid-cols-2 gap-6">
                {benefits.slice(0, 2).map((benefit, index) => (
                  <div key={index} className="text-center">
                    <div className="text-2xl font-bold text-purple-600 mb-1">
                      {benefit.metric}
                    </div>
                    <div className="text-sm text-gray-600">
                      {benefit.description}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* CRM dashboard placeholder */}
            <div className="relative">
              <div className="bg-white rounded-xl shadow-2xl p-6 border">
                <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-lg h-96 flex items-center justify-center">
                  <div className="text-center text-purple-400">
                    <Users className="w-16 h-16 mx-auto mb-4 opacity-50" />
                    <p className="text-sm">CRM Dashboard</p>
                    <p className="text-xs mt-1">600x500px screenshot</p>
                  </div>
                </div>
              </div>

              {/* Floating CRM metrics */}
              <div className="absolute -top-4 -left-4 bg-white rounded-lg shadow-lg p-3 border">
                <div className="text-lg font-bold text-purple-600">1.2K</div>
                <div className="text-xs text-gray-600">Clientes activos</div>
              </div>
              <div className="absolute top-8 -right-4 bg-white rounded-lg shadow-lg p-3 border">
                <div className="text-lg font-bold text-green-600">€125K</div>
                <div className="text-xs text-gray-600">Pipeline valor</div>
              </div>
              <div className="absolute -bottom-4 right-8 bg-white rounded-lg shadow-lg p-3 border">
                <div className="text-lg font-bold text-blue-600">85%</div>
                <div className="text-xs text-gray-600">Tasa conversión</div>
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
              CRM completo para relaciones exitosas
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Todas las herramientas que necesitas para gestionar clientes, hacer seguimiento
              de ventas y construir relaciones duraderas.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="p-6 rounded-xl border border-gray-200 hover:shadow-lg hover:border-purple-300 transition-all group">
                  <Icon className="w-10 h-10 text-purple-600 mb-4 group-hover:scale-110 transition-transform" />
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

      {/* Detailed CRM Blocks */}
      {crmBlocks.map((block, index) => {
        const Icon = block.icon;
        const isEven = index % 2 === 0;

        return (
          <section key={index} className={`py-20 ${isEven ? 'bg-gray-50' : 'bg-white'}`}>
            <div className="container mx-auto px-4">
              <div className={`grid lg:grid-cols-2 gap-16 items-center ${!isEven ? 'lg:grid-flow-col-dense' : ''}`}>
                <div className={!isEven ? 'lg:col-start-2' : ''}>
                  <div className="flex items-center mb-6">
                    <Icon className="w-12 h-12 text-purple-600 mr-4" />
                    <div>
                      <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                        {block.title}
                      </h2>
                      <p className="text-lg text-purple-600 font-medium mt-2">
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

                  <Button asChild className="bg-purple-600 hover:bg-purple-700">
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

      {/* CRM Features List */}
      <section className="py-20 bg-purple-600">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Todo lo que necesitas para gestionar clientes
            </h2>
            <p className="text-lg text-purple-100 max-w-3xl mx-auto">
              Funcionalidades diseñadas para mejorar tu relación con los clientes
              y optimizar tu proceso comercial.
            </p>
          </div>

          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
            {crmFeatures.map((feature, index) => (
              <div key={index} className="flex items-center bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                <CheckCircle className="w-6 h-6 text-purple-300 mr-4 flex-shrink-0" />
                <span className="text-white font-medium">{feature}</span>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg" variant="secondary" className="bg-white text-purple-600 hover:bg-gray-50 text-lg px-8 py-4">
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
                <div className="w-20 h-20 bg-purple-200 rounded-full mx-auto mb-6 flex items-center justify-center">
                  <Heart className="w-10 h-10 text-purple-600" />
                </div>

                <blockquote className="text-xl text-gray-700 mb-6 italic leading-relaxed">
                  "{testimonial.quote}"
                </blockquote>

                <div>
                  <div className="font-semibold text-gray-900 text-lg">
                    {testimonial.name}
                  </div>
                  <div className="text-purple-600 font-medium">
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
                    <div className="text-2xl font-bold text-purple-600 mb-1">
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
      <section className="py-20 bg-gradient-to-r from-purple-600 to-indigo-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Construye relaciones que duran y convierten
          </h2>
          <p className="text-lg text-purple-100 mb-8 max-w-2xl mx-auto">
            Únete a empresas que ya han optimizado su gestión de clientes
            y han aumentado significativamente sus ventas.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button asChild size="lg" variant="secondary" className="bg-white text-purple-600 hover:bg-gray-50">
              <Link href="/portal/register">
                Empezar gratis ahora
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-gray-300 text-purple-600 hover:bg-purple-600 hover:text-white hover:border-purple-600 transition-all duration-300 hover:shadow-lg hover:shadow-purple-600/25 hover:scale-105">
              <Link href="/contacto">
                Ver demo personalizada
              </Link>
            </Button>
          </div>
          <p className="text-sm text-purple-200">
            30 días gratis • CRM completo • Integración automática con facturación
          </p>
        </div>
      </section>
    </div>
  );
}