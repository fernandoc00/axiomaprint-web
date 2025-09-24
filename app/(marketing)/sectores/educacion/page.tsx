import { Metadata } from "next";
import {
  GraduationCap,
  Users,
  Calendar,
  BookOpen,
  TrendingUp,
  CreditCard,
  CheckCircle,
  ArrowRight,
  BarChart3
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Software para Centros Educativos | Axiomaprint - Gestión Académica",
  description: "Solución integral para colegios, academias y centros de formación. Gestión de alumnos, profesores, facturación educativa y administración académica.",
};

const features = [
  {
    icon: Users,
    title: "Gestión de estudiantes y profesores",
    description: "Base de datos completa con expedientes académicos, seguimiento de progreso y comunicación con familias."
  },
  {
    icon: Calendar,
    title: "Planificación académica",
    description: "Horarios, calendarios escolares, gestión de aulas y programación de actividades educativas."
  },
  {
    icon: CreditCard,
    title: "Facturación educativa",
    description: "Gestión de matrículas, mensualidades, becas y facturación automatizada adaptada al sector educativo."
  },
  {
    icon: BookOpen,
    title: "Recursos y materiales didácticos",
    description: "Control de inventario de libros, material escolar y recursos educativos por aula y asignatura."
  },
  {
    icon: BarChart3,
    title: "Seguimiento académico",
    description: "Informes de rendimiento, evaluaciones, asistencia y comunicación automatizada con padres."
  },
  {
    icon: TrendingUp,
    title: "Análisis de rendimiento del centro",
    description: "Métricas de ocupación, rentabilidad por curso y análisis de eficiencia educativa."
  }
];

const educationBlocks = [
  {
    icon: Users,
    title: "Gestión integral de la comunidad educativa",
    subtitle: "Estudiantes, profesores y familias conectados",
    description: "Plataforma centralizada que conecta a toda la comunidad educativa con gestión completa de expedientes, comunicaciones y seguimiento académico.",
    features: [
      "Expedientes completos de estudiantes con historial académico.",
      "Gestión de profesores con horarios y asignaturas asignadas.",
      "Portal de padres con acceso a calificaciones y comunicados.",
      "Sistema de comunicación automatizada con familias.",
      "Seguimiento de asistencia y comportamiento estudiantil."
    ],
    image: "comunidad-educativa.jpg"
  },
  {
    icon: Calendar,
    title: "Planificación académica inteligente",
    subtitle: "Organización perfecta del curso escolar",
    description: "Sistema completo de planificación que optimiza horarios, gestiona espacios y coordina todas las actividades del centro educativo.",
    features: [
      "Generación automática de horarios optimizados.",
      "Gestión de aulas, laboratorios y espacios comunes.",
      "Calendario académico con eventos y actividades.",
      "Planificación de exámenes y evaluaciones.",
      "Coordinación de actividades extracurriculares."
    ],
    image: "planificacion-academica.jpg"
  },
  {
    icon: CreditCard,
    title: "Facturación educativa especializada",
    subtitle: "Gestión financiera adaptada a centros educativos",
    description: "Sistema de facturación diseñado para centros educativos con gestión de matrículas, cuotas, becas y pagos fraccionados.",
    features: [
      "Gestión de matrículas y cuotas mensuales automatizada.",
      "Sistema de becas y descuentos personalizables.",
      "Recordatorios automáticos de pagos pendientes.",
      "Facturación por servicios adicionales (comedor, transporte).",
      "Informes financieros específicos del sector educativo."
    ],
    image: "facturacion-educativa.jpg"
  },
  {
    icon: BarChart3,
    title: "Seguimiento y evaluación académica",
    subtitle: "Monitoreo completo del progreso educativo",
    description: "Herramientas avanzadas para el seguimiento del rendimiento académico, evaluaciones y comunicación del progreso a las familias.",
    features: [
      "Sistema de calificaciones y evaluación continua.",
      "Informes de progreso automatizados para padres.",
      "Análisis de rendimiento por asignatura y grupo.",
      "Alertas tempranas de bajo rendimiento o absentismo.",
      "Estadísticas comparativas entre cursos y años académicos."
    ],
    image: "seguimiento-academico.jpg"
  }
];

const benefits = [
  { metric: "60%", description: "Reducción tiempo administrativo" },
  { metric: "45%", description: "Mejora comunicación familias" },
  { metric: "35%", description: "Ahorro gestión académica" },
  { metric: "92%", description: "Satisfacción familias" }
];

const testimonial = {
  quote: "Axiomaprint ha transformado completamente la gestión de nuestro colegio. La comunicación con las familias ha mejorado enormemente y hemos reducido el tiempo administrativo en más de la mitad. Los padres están encantados con el acceso en tiempo real a las calificaciones de sus hijos.",
  name: "María José Herrera",
  position: "Directora",
  company: "Colegio San Patricio",
  employees: "35 profesores",
  students: "850 estudiantes"
};

const educationFeatures = [
  "Gestión completa de estudiantes y expedientes",
  "Portal de padres con acceso a calificaciones",
  "Planificación académica y horarios automáticos",
  "Facturación educativa con matrículas y cuotas",
  "Sistema de becas y descuentos",
  "Gestión de profesores y asignaciones",
  "Control de asistencia automatizado",
  "Comunicación automatizada con familias",
  "Informes académicos y de progreso",
  "Gestión de recursos y material didáctico",
  "Calendario académico integrado",
  "Análisis de rendimiento del centro"
];

export default function EducacionPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 pt-32 pb-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium mb-6">
                <GraduationCap className="w-4 h-4 mr-2" />
                Sector Educación
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                Gestión integral para
                <span className="text-green-600"> centros educativos</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Optimiza la gestión de tu colegio, academia o centro de formación con administración académica completa,
                comunicación con familias y facturación educativa especializada.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Button asChild size="lg" className="bg-green-600 hover:bg-green-700">
                  <Link href="/portal/register">
                    Probar gratis 30 días <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-green-600 text-green-600 hover:bg-green-50">
                  <Link href="/contacto">
                    Demo para centros educativos
                  </Link>
                </Button>
              </div>

              <div className="grid grid-cols-2 gap-6">
                {benefits.slice(0, 2).map((benefit, index) => (
                  <div key={index} className="text-center">
                    <div className="text-2xl font-bold text-green-600 mb-1">
                      {benefit.metric}
                    </div>
                    <div className="text-sm text-gray-600">
                      {benefit.description}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Education dashboard placeholder */}
            <div className="relative">
              <div className="bg-white rounded-xl shadow-2xl p-6 border">
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg h-96 flex items-center justify-center">
                  <div className="text-center text-green-400">
                    <GraduationCap className="w-16 h-16 mx-auto mb-4 opacity-50" />
                    <p className="text-sm">Education Dashboard</p>
                    <p className="text-xs mt-1">600x500px screenshot</p>
                  </div>
                </div>
              </div>

              {/* Floating education metrics */}
              <div className="absolute -top-4 -left-4 bg-white rounded-lg shadow-lg p-3 border">
                <div className="text-lg font-bold text-green-600">850</div>
                <div className="text-xs text-gray-600">Estudiantes</div>
              </div>
              <div className="absolute top-8 -right-4 bg-white rounded-lg shadow-lg p-3 border">
                <div className="text-lg font-bold text-blue-600">35</div>
                <div className="text-xs text-gray-600">Profesores</div>
              </div>
              <div className="absolute -bottom-4 right-8 bg-white rounded-lg shadow-lg p-3 border">
                <div className="text-lg font-bold text-purple-600">96%</div>
                <div className="text-xs text-gray-600">Asistencia media</div>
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
              Tecnología educativa para centros modernos
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Herramientas diseñadas para mejorar la gestión académica, conectar con las familias
              y optimizar la administración educativa.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="p-6 rounded-xl border border-gray-200 hover:shadow-lg hover:border-green-300 transition-all group">
                  <Icon className="w-10 h-10 text-green-600 mb-4 group-hover:scale-110 transition-transform" />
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

      {/* Detailed Education Blocks */}
      {educationBlocks.map((block, index) => {
        const Icon = block.icon;
        const isEven = index % 2 === 0;

        return (
          <section key={index} className={`py-20 ${isEven ? 'bg-gray-50' : 'bg-white'}`}>
            <div className="container mx-auto px-4">
              <div className={`grid lg:grid-cols-2 gap-16 items-center ${!isEven ? 'lg:grid-flow-col-dense' : ''}`}>
                <div className={!isEven ? 'lg:col-start-2' : ''}>
                  <div className="flex items-center mb-6">
                    <Icon className="w-12 h-12 text-green-600 mr-4" />
                    <div>
                      <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                        {block.title}
                      </h2>
                      <p className="text-lg text-green-600 font-medium mt-2">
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

                  <Button asChild className="bg-green-600 hover:bg-green-700">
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

      {/* Education Features List */}
      <section className="py-20 bg-green-600">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Plataforma educativa completa
            </h2>
            <p className="text-lg text-green-100 max-w-3xl mx-auto">
              Funcionalidades diseñadas específicamente para centros educativos
              que buscan modernizar su gestión académica.
            </p>
          </div>

          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
            {educationFeatures.map((feature, index) => (
              <div key={index} className="flex items-center bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                <CheckCircle className="w-6 h-6 text-green-300 mr-4 flex-shrink-0" />
                <span className="text-white font-medium">{feature}</span>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg" variant="secondary" className="bg-white text-green-600 hover:bg-gray-50 text-lg px-8 py-4">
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
                <div className="w-20 h-20 bg-green-200 rounded-full mx-auto mb-6 flex items-center justify-center">
                  <BookOpen className="w-10 h-10 text-green-600" />
                </div>

                <blockquote className="text-xl text-gray-700 mb-6 italic leading-relaxed">
                  "{testimonial.quote}"
                </blockquote>

                <div>
                  <div className="font-semibold text-gray-900 text-lg">
                    {testimonial.name}
                  </div>
                  <div className="text-green-600 font-medium">
                    {testimonial.position} • {testimonial.company}
                  </div>
                  <div className="text-gray-600 text-sm">
                    {testimonial.employees} • {testimonial.students}
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-4 gap-6">
                {benefits.map((benefit, index) => (
                  <div key={index} className="text-center">
                    <div className="text-2xl font-bold text-green-600 mb-1">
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
      <section className="py-20 bg-gradient-to-r from-green-600 to-emerald-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Moderniza tu centro educativo hoy mismo
          </h2>
          <p className="text-lg text-green-100 mb-8 max-w-2xl mx-auto">
            Únete a colegios y academias que ya han digitalizado su gestión académica
            y han mejorado la comunicación con las familias.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button asChild size="lg" variant="secondary" className="bg-white text-green-600 hover:bg-gray-50">
              <Link href="/portal/register">
                Empezar gratis ahora
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-gray-300 text-green-600 hover:bg-green-600 hover:text-white hover:border-green-600 transition-all duration-300 hover:shadow-lg hover:shadow-green-600/25 hover:scale-105">
              <Link href="/contacto">
                Demo para centros educativos
              </Link>
            </Button>
          </div>
          <p className="text-sm text-green-200">
            30 días gratis • Portal de padres incluido • Soporte especializado
          </p>
        </div>
      </section>
    </div>
  );
}