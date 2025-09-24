import { Metadata } from "next";
import {
  Briefcase,
  Users,
  Clock,
  FileText,
  Calendar,
  CheckCircle,
  ArrowRight,
  Target,
  BarChart3,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Software para Servicios Profesionales | Axiomaprint - Gestión de Proyectos",
  description: "Solución integral para consultoras, despachos, estudios y servicios profesionales. Gestión de proyectos, tiempo, clientes y facturación por horas.",
};

const features = [
  {
    icon: Clock,
    title: "Registro de tiempo por proyecto",
    description: "Control preciso del tiempo dedicado a cada proyecto y cliente para una facturación exacta por horas."
  },
  {
    icon: Briefcase,
    title: "Gestión completa de proyectos",
    description: "Planificación, seguimiento y control de proyectos con asignación de recursos y deadlines."
  },
  {
    icon: FileText,
    title: "Facturación por horas y servicios",
    description: "Facturación automática basada en tiempo registrado, tarifas por profesional y servicios prestados."
  },
  {
    icon: Users,
    title: "Gestión de equipos profesionales",
    description: "Control de productividad, asignación de tareas y análisis de rentabilidad por profesional."
  },
  {
    icon: BarChart3,
    title: "Análisis de rentabilidad por cliente",
    description: "Métricas detalladas de rentabilidad por cliente, proyecto y tipo de servicio profesional."
  },
  {
    icon: Calendar,
    title: "Planificación de recursos",
    description: "Gestión de agenda, disponibilidad de profesionales y optimización de la capacidad del equipo."
  }
];

const servicesBlocks = [
  {
    icon: Clock,
    title: "Control de tiempo profesional",
    subtitle: "Registro preciso para facturación exacta",
    description: "Sistema avanzado de registro de tiempo que permite un control preciso de las horas dedicadas a cada proyecto y cliente para una facturación transparente.",
    features: [
      "Cronómetro integrado con registro automático de tiempo.",
      "Categorización por proyecto, cliente y tipo de tarea.",
      "Registro de tiempo retrospectivo y correcciones.",
      "Tarifas diferenciadas por profesional y tipo de servicio.",
      "Exportación de partes de horas para clientes."
    ],
    image: "registro-tiempo.jpg"
  },
  {
    icon: Briefcase,
    title: "Gestión integral de proyectos",
    subtitle: "Desde la propuesta hasta la entrega",
    description: "Plataforma completa para gestionar proyectos profesionales con seguimiento de avances, recursos y rentabilidad en tiempo real.",
    features: [
      "Creación de proyectos con presupuesto y calendario.",
      "Asignación de recursos y profesionales por fase.",
      "Seguimiento de avances y control de deadlines.",
      "Gestión documental por proyecto y cliente.",
      "Análisis de rentabilidad real vs. presupuestado."
    ],
    image: "gestion-proyectos.jpg"
  },
  {
    icon: Users,
    title: "Equipo y productividad profesional",
    subtitle: "Optimiza el rendimiento de tu equipo",
    description: "Herramientas para gestionar equipos profesionales, analizar productividad y optimizar la asignación de recursos humanos.",
    features: [
      "Dashboard de productividad por profesional.",
      "Análisis de utilización y capacidad del equipo.",
      "Distribución equilibrada de carga de trabajo.",
      "Evaluación de rentabilidad por profesional.",
      "Gestión de vacaciones y disponibilidad."
    ],
    image: "equipo-productividad.jpg"
  },
  {
    icon: BarChart3,
    title: "Análisis financiero especializado",
    subtitle: "Métricas clave para servicios profesionales",
    description: "Informes específicos para servicios profesionales con análisis de rentabilidad, utilización y eficiencia operativa.",
    features: [
      "Rentabilidad por cliente, proyecto y servicio.",
      "Análisis de utilización de recursos humanos.",
      "Comparativas de eficiencia entre proyectos.",
      "Forecasting de ingresos y capacidad.",
      "KPIs específicos de servicios profesionales."
    ],
    image: "analisis-financiero.jpg"
  }
];

const benefits = [
  { metric: "45%", description: "Mejora productividad equipo" },
  { metric: "30%", description: "Reducción tiempo administrativo" },
  { metric: "25%", description: "Aumento rentabilidad proyectos" },
  { metric: "95%", description: "Precisión facturación por horas" }
];

const testimonial = {
  quote: "Axiomaprint ha transformado completamente la gestión de nuestro estudio. El control de tiempo nos permite facturar con total transparencia y los análisis de rentabilidad nos ayudan a tomar mejores decisiones sobre qué proyectos aceptar.",
  name: "Ana Belén Sánchez",
  position: "Socia Directora",
  company: "Consultoría Estratégica Madrid",
  employees: "22 consultores",
  projects: "150+ proyectos/año"
};

const professionalFeatures = [
  "Registro de tiempo por proyecto y cliente",
  "Gestión completa de proyectos profesionales",
  "Facturación automática por horas",
  "Control de rentabilidad por profesional",
  "Gestión de equipos y asignación de tareas",
  "Planificación de recursos y capacidad",
  "Análisis de productividad del equipo",
  "Gestión documental por proyecto",
  "Tarifas diferenciadas por especialista",
  "Informes de tiempo para clientes",
  "Forecasting de ingresos y proyectos",
  "KPIs específicos de servicios profesionales"
];

export default function ServiciosProfesionalesPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-purple-50 via-indigo-50 to-blue-50 pt-32 pb-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium mb-6">
                <Briefcase className="w-4 h-4 mr-2" />
                Servicios Profesionales
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                Gestión integral para
                <span className="text-purple-600"> servicios profesionales</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Optimiza tu consultora, despacho o estudio profesional con control de tiempo,
                gestión de proyectos, facturación por horas y análisis de rentabilidad especializado.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Button asChild size="lg" className="bg-purple-600 hover:bg-purple-700">
                  <Link href="/portal/register">
                    Probar gratis 30 días <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-purple-600 text-purple-600 hover:bg-purple-50">
                  <Link href="/contacto">
                    Demo para consultoras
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

            {/* Professional services dashboard placeholder */}
            <div className="relative">
              <div className="bg-white rounded-xl shadow-2xl p-6 border">
                <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-lg h-96 flex items-center justify-center">
                  <div className="text-center text-purple-400">
                    <Briefcase className="w-16 h-16 mx-auto mb-4 opacity-50" />
                    <p className="text-sm">Professional Services Dashboard</p>
                    <p className="text-xs mt-1">600x500px screenshot</p>
                  </div>
                </div>
              </div>

              {/* Floating professional services metrics */}
              <div className="absolute -top-4 -left-4 bg-white rounded-lg shadow-lg p-3 border">
                <div className="text-lg font-bold text-purple-600">24</div>
                <div className="text-xs text-gray-600">Proyectos activos</div>
              </div>
              <div className="absolute top-8 -right-4 bg-white rounded-lg shadow-lg p-3 border">
                <div className="text-lg font-bold text-green-600">185h</div>
                <div className="text-xs text-gray-600">Horas mes</div>
              </div>
              <div className="absolute -bottom-4 right-8 bg-white rounded-lg shadow-lg p-3 border">
                <div className="text-lg font-bold text-blue-600">85%</div>
                <div className="text-xs text-gray-600">Utilización</div>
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
              Tecnología para servicios profesionales modernos
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Herramientas especializadas para consultoras, despachos y estudios profesionales
              que buscan optimizar su gestión y aumentar la rentabilidad.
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

      {/* Detailed Professional Services Blocks */}
      {servicesBlocks.map((block, index) => {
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

      {/* Professional Services Features List */}
      <section className="py-20 bg-purple-600">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Plataforma completa para servicios profesionales
            </h2>
            <p className="text-lg text-purple-100 max-w-3xl mx-auto">
              Funcionalidades diseñadas específicamente para consultoras, despachos
              y estudios profesionales de todos los sectores.
            </p>
          </div>

          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
            {professionalFeatures.map((feature, index) => (
              <div key={index} className="flex items-center bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                <CheckCircle className="w-6 h-6 text-purple-300 mr-4 flex-shrink-0" />
                <span className="text-white font-medium">{feature}</span>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg" variant="secondary" className="bg-white text-purple-600 hover:bg-gray-50 text-lg px-8 py-4">
              <Link href="/sectores">
                Ver todos los sectores <ArrowRight className="ml-2 w-5 h-5" />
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
                  <Target className="w-10 h-10 text-purple-600" />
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
                    {testimonial.employees} • {testimonial.projects}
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
            Optimiza tu servicio profesional hoy mismo
          </h2>
          <p className="text-lg text-purple-100 mb-8 max-w-2xl mx-auto">
            Únete a consultoras y despachos que ya han optimizado su gestión
            y han aumentado significativamente su rentabilidad por proyecto.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button asChild size="lg" variant="secondary" className="bg-white text-purple-600 hover:bg-gray-50">
              <Link href="/portal/register">
                Empezar gratis ahora
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-gray-300 text-purple-600 hover:bg-purple-600 hover:text-white hover:border-purple-600 transition-all duration-300 hover:shadow-lg hover:shadow-purple-600/25 hover:scale-105">
              <Link href="/contacto">
                Demo para consultoras
              </Link>
            </Button>
          </div>
          <p className="text-sm text-purple-200">
            30 días gratis • Control de tiempo incluido • Soporte especializado
          </p>
        </div>
      </section>
    </div>
  );
}