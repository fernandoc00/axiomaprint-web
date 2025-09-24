import { Metadata } from "next";
import {
  HardHat,
  FileText,
  Calendar,
  Truck,
  Users,
  CheckCircle,
  ArrowRight,
  Calculator,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Axiomaprint para Construcción | Gestión de obras y proyectos",
  description: "Solución especializada para empresas constructoras. Gestión de obras, presupuestos detallados, control de materiales y certificaciones de obra.",
};

const challenges = [
  {
    icon: Calendar,
    title: "Gestión de múltiples obras",
    description: "Coordinar diferentes proyectos, equipos, plazos y recursos simultáneamente."
  },
  {
    icon: Calculator,
    title: "Presupuestos complejos",
    description: "Mediciones, materiales, mano de obra y maquinaria con cálculos detallados."
  },
  {
    icon: FileText,
    title: "Certificaciones y facturas",
    description: "Certificaciones mensuales, facturas a promotores y control de pagos."
  },
  {
    icon: Truck,
    title: "Control de materiales",
    description: "Pedidos, recepciones, stock en obra y gestión de proveedores especializados."
  }
];

const solutions = [
  {
    icon: HardHat,
    title: "Gestión integral de obras",
    description: "Control completo de proyectos desde el presupuesto inicial hasta la entrega final.",
    features: ["Planificación obra", "Control de plazos", "Seguimiento equipos", "Partes de trabajo"]
  },
  {
    icon: Calculator,
    title: "Presupuestos y mediciones",
    description: "Sistema avanzado de presupuestos con mediciones, precios unitarios y bases de datos de costes.",
    features: ["Base datos BEDEC", "Mediciones automáticas", "Precios actualizados", "Comparativas ofertas"]
  },
  {
    icon: FileText,
    title: "Certificaciones automáticas",
    description: "Genera certificaciones de obra automáticamente según el avance del proyecto.",
    features: ["Certificaciones mensuales", "Control de avance", "Facturas automáticas", "Seguimiento cobros"]
  },
  {
    icon: Truck,
    title: "Control de materiales",
    description: "Gestión completa de materiales desde pedido hasta consumo en obra.",
    features: ["Pedidos proveedores", "Control stock", "Albaranes digitales", "Costes reales"]
  }
];

const features = [
  "Gestión múltiples obras simultáneas",
  "Presupuestos con base BEDEC",
  "Mediciones y cantidades",
  "Control de plazos y hitos",
  "Certificaciones automáticas",
  "Facturación a promotores",
  "Gestión de subcontratas",
  "Control de materiales",
  "Partes de trabajo digital",
  "Seguimiento de equipos",
  "Gestión de maquinaria",
  "Informes de obra",
  "Control de calidad",
  "Gestión documental",
  "Fotografías georeferenciadas",
  "Comunicación con cliente",
  "Albaranes digitales",
  "Análisis de rentabilidad por obra"
];

const benefits = [
  { metric: "35%", description: "Mejora en control de costes" },
  { metric: "50%", description: "Reducción tiempo administrativo" },
  { metric: "25%", description: "Mejora en plazos de entrega" },
  { metric: "40%", description: "Incremento rentabilidad obras" }
];

const testimonial = {
  quote: "Axiomaprint ha revolucionado nuestra forma de gestionar las obras. El control de costes en tiempo real y las certificaciones automáticas nos han ahorrado muchísimo tiempo.",
  name: "Antonio García",
  position: "Gerente",
  company: "Construcciones García S.L.",
  projects: "25 obras activas",
  employees: "45 empleados"
};

export default function ConstruccionPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-yellow-50 via-orange-50 to-red-50 pt-32 pb-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-medium mb-6">
                <HardHat className="w-4 h-4 mr-2" />
                Para Empresas de Construcción
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                Gestión profesional para
                <span className="text-yellow-600"> cada obra que construyes</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Controla múltiples obras simultáneamente, gestiona presupuestos complejos
                y genera certificaciones automáticas. La solución completa para constructoras.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Button asChild size="lg" className="bg-yellow-600 hover:bg-yellow-700">
                  <Link href="/portal/register">
                    Prueba gratis 30 días <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-gray-300 text-yellow-600 hover:bg-yellow-600 hover:text-white hover:border-yellow-600 transition-all duration-300 hover:shadow-lg hover:shadow-yellow-600/25 hover:scale-105">
                  <Link href="/contacto">
                    Demo para constructoras
                  </Link>
                </Button>
              </div>

              <div className="grid grid-cols-2 gap-6">
                {benefits.slice(0, 2).map((benefit, index) => (
                  <div key={index} className="text-center">
                    <div className="text-2xl font-bold text-yellow-600 mb-1">
                      {benefit.metric}
                    </div>
                    <div className="text-sm text-gray-600">
                      {benefit.description}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Construction dashboard placeholder */}
            <div className="relative">
              {/* Placeholder para dashboard construcción */}
              {/* Tamaño recomendado: 600x500px */}
              <div className="bg-white rounded-xl shadow-2xl p-6 border">
                <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-lg h-96 flex items-center justify-center">
                  <div className="text-center text-yellow-400">
                    <HardHat className="w-16 h-16 mx-auto mb-4 opacity-50" />
                    <p className="text-sm">Construction Dashboard</p>
                    <p className="text-xs mt-1">600x500px screenshot</p>
                  </div>
                </div>
              </div>

              {/* Floating construction metrics */}
              <div className="absolute -top-4 -left-4 bg-white rounded-lg shadow-lg p-3 border">
                <div className="text-xl font-bold text-green-600">12</div>
                <div className="text-xs text-gray-600">Obras activas</div>
              </div>
              <div className="absolute top-8 -right-4 bg-white rounded-lg shadow-lg p-3 border">
                <div className="text-xl font-bold text-blue-600">€2.1M</div>
                <div className="text-xs text-gray-600">En ejecución</div>
              </div>
              <div className="absolute -bottom-4 right-8 bg-white rounded-lg shadow-lg p-3 border">
                <div className="text-xl font-bold text-purple-600">85%</div>
                <div className="text-xs text-gray-600">Avance medio</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Challenges Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Retos específicos de la construcción
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Conocemos los desafíos únicos que enfrenta tu empresa constructora
              en cada proyecto.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {challenges.map((challenge, index) => {
              const Icon = challenge.icon;
              return (
                <div key={index} className="text-center p-6 rounded-xl border border-gray-200 hover:shadow-lg transition-all">
                  <Icon className="w-12 h-12 text-red-500 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    {challenge.title}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {challenge.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Soluciones especializadas para construcción
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Herramientas específicamente diseñadas para la gestión
              integral de empresas constructoras.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {solutions.map((solution, index) => {
              const Icon = solution.icon;
              return (
                <div key={index} className="bg-white p-8 rounded-xl border border-gray-200 hover:shadow-lg transition-all">
                  <Icon className="w-12 h-12 text-yellow-600 mb-6" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">
                    {solution.title}
                  </h3>
                  <p className="text-gray-600 mb-6">
                    {solution.description}
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {solution.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center text-sm text-gray-700">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-yellow-600">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-white mb-6">
                Todo lo que tu constructora necesita
              </h2>
              <p className="text-lg text-yellow-100 mb-8">
                Funcionalidades completas para gestionar eficientemente
                todos los aspectos de tus proyectos de construcción.
              </p>

              <div className="grid grid-cols-1 gap-2">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-400 mr-3 flex-shrink-0" />
                    <span className="text-yellow-100 text-sm">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Project timeline placeholder */}
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8">
              {/* Placeholder para timeline de proyecto */}
              {/* Tamaño recomendado: 400x350px */}
              <div className="bg-white/20 rounded-lg h-72 flex items-center justify-center">
                <div className="text-center text-white/70">
                  <Calendar className="w-16 h-16 mx-auto mb-4 opacity-50" />
                  <p className="text-sm">Project Timeline</p>
                  <p className="text-xs mt-1">400x350px gantt chart</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-2xl p-12">
              <div className="text-center mb-8">
                {/* Testimonial photo placeholder */}
                {/* Tamaño recomendado: 80x80px circular */}
                <div className="w-20 h-20 bg-yellow-200 rounded-full mx-auto mb-6 flex items-center justify-center">
                  <Users className="w-10 h-10 text-yellow-600" />
                </div>

                <blockquote className="text-xl text-gray-700 mb-6 italic leading-relaxed">
                  "{testimonial.quote}"
                </blockquote>

                <div>
                  <div className="font-semibold text-gray-900 text-lg">
                    {testimonial.name}
                  </div>
                  <div className="text-yellow-600 font-medium">
                    {testimonial.position} • {testimonial.company}
                  </div>
                  <div className="text-gray-600 text-sm">
                    {testimonial.projects} • {testimonial.employees}
                  </div>
                </div>
              </div>

              {/* Benefits metrics */}
              <div className="grid md:grid-cols-4 gap-6">
                {benefits.map((benefit, index) => (
                  <div key={index} className="text-center">
                    <div className="text-2xl font-bold text-yellow-600 mb-1">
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
      <section className="py-20 bg-gradient-to-r from-gray-900 to-yellow-900">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Construye el futuro de tu empresa
          </h2>
          <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
            Únete a constructoras líderes que ya han optimizado su gestión
            y aumentado la rentabilidad de sus obras.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button asChild size="lg" className="bg-yellow-600 hover:bg-yellow-700">
              <Link href="/portal/register">
                Empezar prueba gratuita
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-gray-300 text-yellow-600 hover:bg-yellow-600 hover:text-white hover:border-yellow-600 transition-all duration-300 hover:shadow-lg hover:shadow-yellow-600/25 hover:scale-105">
              <Link href="/contacto">
                Demo para constructoras
              </Link>
            </Button>
          </div>
          <p className="text-sm text-gray-400">
            30 días gratis • Setup especializado • Migración incluida • Soporte técnico construction
          </p>
        </div>
      </section>
    </div>
  );
}