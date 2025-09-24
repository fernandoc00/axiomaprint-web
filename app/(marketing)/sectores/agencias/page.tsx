import { Metadata } from "next";
import {
  Palette,
  Users,
  Clock,
  BarChart3,
  FileText,
  Calendar,
  CheckCircle,
  TrendingUp,
  ArrowRight,
  Target,
  Camera,
  Monitor
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Axiomaprint para Agencias Creativas | Gestión especializada",
  description: "Solución de gestión integral para agencias de diseño, marketing y publicidad. Gestión de proyectos, facturación por horas y seguimiento de clientes.",
};

const challenges = [
  {
    icon: Clock,
    title: "Facturación por horas compleja",
    description: "Múltiples proyectos, diferentes tarifas por empleado y seguimiento preciso del tiempo invertido."
  },
  {
    icon: Users,
    title: "Gestión de múltiples clientes",
    description: "Cada cliente con sus particularidades, briefings, aprobaciones y procesos específicos."
  },
  {
    icon: FileText,
    title: "Presupuestos detallados",
    description: "Cotizaciones complejas con desglose por fases, conceptos creativos y revisiones."
  },
  {
    icon: Calendar,
    title: "Planificación de proyectos",
    description: "Coordinar equipos creativos, deadlines de cliente y entregas con múltiples revisiones."
  }
];

const solutions = [
  {
    icon: Clock,
    title: "Control de tiempo y facturación",
    description: "Registra tiempo por proyecto y empleado. Factura automáticamente con tarifas personalizadas.",
    features: ["Timer integrado", "Tarifas por empleado", "Facturación automática"]
  },
  {
    icon: Target,
    title: "Gestión de proyectos creativos",
    description: "Organiza briefings, fases del proyecto, aprobaciones y entregas en un solo lugar.",
    features: ["Workflow personalizado", "Estados de aprobación", "Notificaciones automáticas"]
  },
  {
    icon: BarChart3,
    title: "Análisis de rentabilidad",
    description: "Conoce qué proyectos y clientes son más rentables para enfocar mejor tu estrategia.",
    features: ["ROI por proyecto", "Análisis de márgenes", "Proyecciones financieras"]
  },
  {
    icon: FileText,
    title: "Presupuestos profesionales",
    description: "Plantillas específicas para agencias con desglose detallado y términos personalizados.",
    features: ["Plantillas por servicio", "Desglose detallado", "Términos y condiciones"]
  }
];

const services = [
  "Diseño gráfico y branding",
  "Marketing digital y SEM",
  "Desarrollo web y apps",
  "Producción audiovisual",
  "Estrategia y consultoría",
  "Social media management",
  "Fotografía y retoque",
  "Packaging y editorial"
];

const testimonial = {
  name: "Laura Mendoza",
  position: "Directora Creativa",
  company: "Estudio Pixel",
  image: "/testimonials/laura.jpg", // 80x80px
  quote: "Antes perdíamos mucho tiempo en administración. Ahora con Axiomaprint podemos enfocar el 90% de nuestro tiempo en lo creativo, que es lo que realmente nos apasiona."
};

export default function AgenciasPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 pt-32 pb-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div>
              <div className="inline-flex items-center bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium mb-6">
                <Palette className="w-4 h-4 mr-2" />
                Para Agencias Creativas
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                Gestión diseñada para
                <span className="text-purple-600"> mentes creativas</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Deja la administración en nuestras manos y dedica tu tiempo a lo que mejor sabes hacer:
                crear proyectos increíbles que enamoren a tus clientes.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Button asChild size="lg" className="bg-purple-600 hover:bg-purple-700">
                  <Link href="/portal/register">
                    Prueba gratis 30 días <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-purple-600 text-purple-600 hover:bg-purple-50">
                  <Link href="/contacto">
                    Demo personalizada
                  </Link>
                </Button>
              </div>

              <div className="flex items-center gap-6 text-sm text-gray-600">
                <div className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  Control de tiempo
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  Gestión proyectos
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  Análisis rentabilidad
                </div>
              </div>
            </div>

            {/* Creative workspace placeholder */}
            <div className="relative">
              {/* Placeholder para imagen de workspace creativo */}
              {/* Tamaño recomendado: 600x500px */}
              <div className="bg-white rounded-xl shadow-2xl p-6 border">
                <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-lg h-96 flex items-center justify-center">
                  <div className="text-center text-purple-400">
                    <Monitor className="w-16 h-16 mx-auto mb-4 opacity-70" />
                    <p className="text-sm">Creative Workspace</p>
                    <p className="text-xs mt-1">600x500px photo</p>
                  </div>
                </div>
              </div>

              {/* Floating creative elements */}
              <div className="absolute -top-4 -left-4 w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center rotate-12">
                <Palette className="w-6 h-6 text-yellow-600" />
              </div>
              <div className="absolute top-8 -right-4 w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center -rotate-12">
                <Camera className="w-5 h-5 text-pink-600" />
              </div>
              <div className="absolute -bottom-4 left-8 w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center rotate-45">
                <Target className="w-6 h-6 text-blue-600" />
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
              Retos específicos de las agencias creativas
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Conocemos perfectamente los desafíos únicos que enfrenta tu agencia día a día
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {challenges.map((challenge, index) => {
              const Icon = challenge.icon;
              return (
                <div key={index} className="p-6 rounded-xl border border-gray-200 text-center hover:shadow-lg transition-all">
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
              Soluciones pensadas para tu agencia
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Herramientas específicamente diseñadas para optimizar el workflow creativo
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {solutions.map((solution, index) => {
              const Icon = solution.icon;
              return (
                <div key={index} className="bg-white p-8 rounded-xl border border-gray-200 hover:shadow-lg transition-all">
                  <Icon className="w-12 h-12 text-purple-600 mb-6" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">
                    {solution.title}
                  </h3>
                  <p className="text-gray-600 mb-6">
                    {solution.description}
                  </p>
                  <ul className="space-y-2">
                    {solution.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm text-gray-700">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services Covered */}
      <section className="py-20 bg-purple-600">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-white mb-6">
                Para todo tipo de servicios creativos
              </h2>
              <p className="text-lg text-purple-100 mb-8">
                Independientemente de tu especialidad, Axiomaprint se adapta
                a las necesidades específicas de tu agencia.
              </p>

              <div className="grid grid-cols-2 gap-3">
                {services.map((service, index) => (
                  <div key={index} className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-400 mr-3 flex-shrink-0" />
                    <span className="text-purple-100 text-sm">{service}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <Button asChild size="lg" variant="secondary" className="bg-white text-purple-600 hover:bg-gray-50">
                  <Link href="/precios">
                    Ver planes desde €49/mes
                  </Link>
                </Button>
              </div>
            </div>

            {/* Services illustration placeholder */}
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8">
              {/* Placeholder para ilustración de servicios */}
              {/* Tamaño recomendado: 500x400px */}
              <div className="bg-white/20 rounded-lg h-80 flex items-center justify-center">
                <div className="text-center text-white/70">
                  <Palette className="w-16 h-16 mx-auto mb-4 opacity-50" />
                  <p className="text-sm">Creative Services</p>
                  <p className="text-xs mt-1">500x400px illustration</p>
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
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-12 text-center">
              {/* Testimonial photo placeholder */}
              {/* Tamaño recomendado: 80x80px circular */}
              <div className="w-20 h-20 bg-purple-200 rounded-full mx-auto mb-6 flex items-center justify-center">
                <Users className="w-10 h-10 text-purple-600" />
              </div>

              <blockquote className="text-xl text-gray-700 mb-6 italic leading-relaxed">
                "{testimonial.quote}"
              </blockquote>

              <div className="text-center">
                <div className="font-semibold text-gray-900 text-lg">
                  {testimonial.name}
                </div>
                <div className="text-purple-600 font-medium">
                  {testimonial.position}
                </div>
                <div className="text-gray-600">
                  {testimonial.company}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-gray-900 to-purple-900">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Enfócate en crear, nosotros nos ocupamos del resto
          </h2>
          <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
            Únete a más de 200 agencias creativas que ya han optimizado
            su gestión y aumentado su rentabilidad.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button asChild size="lg" className="bg-purple-600 hover:bg-purple-700">
              <Link href="/portal/register">
                Empezar prueba gratuita
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-gray-400 text-gray-300 hover:bg-gray-700">
              <Link href="/contacto">
                Hablar con un especialista
              </Link>
            </Button>
          </div>
          <p className="text-sm text-gray-400">
            30 días gratis • Setup personalizado • Migración incluida • Soporte especializado
          </p>
        </div>
      </section>
    </div>
  );
}