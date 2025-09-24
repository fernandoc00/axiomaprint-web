import { Metadata } from "next";
import {
  FileText,
  Calculator,
  Clock,
  TrendingUp,
  Shield,
  Smartphone,
  CheckCircle,
  User,
  BarChart3,
  ArrowRight,
  Mail,
  Brain,
  Target
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Software de facturación para autónomos | Axiomaprint",
  description: "El programa de facturación online diseñado para simplificar la gestión de autónomos. Facturas profesionales, control de gastos y cumplimiento fiscal automático.",
};

const functionalityBlocks = [
  {
    icon: FileText,
    title: "Controla tu facturación",
    subtitle: "Crea y envía facturas en pocos clics",
    description: "Con Axiomaprint puedes emitir facturas profesionales y hacer un seguimiento completo de los cobros cuando y donde quieras.",
    features: [
      "Elige una plantilla profesional y personalízala con tu logo.",
      "Programa facturas recurrentes para clientes habituales.",
      "Convierte presupuestos en factura con un solo clic.",
      "Numeración automática y cumplimiento fiscal garantizado."
    ],
    image: "autonomos_facturacion.png", // 600x400px
    imageAlt: "Interface de facturación profesional para autónomos"
  },
  {
    icon: Brain,
    title: "Registro automatizado de gastos",
    subtitle: "Digitaliza tus gastos mediante IA",
    description: "Deja de picar facturas manualmente y pon a trabajar a una IA especializada en registrar y categorizar gastos automáticamente.",
    features: [
      "Buzón electrónico para que no se escape ningún gasto.",
      "Escaneo inteligente de facturas, tickets y recibos.",
      "Categorización automática de gastos deducibles.",
      "Datos en tiempo real sobre la evolución de tu negocio."
    ],
    image: "autonomos_gastos_ia.png", // 600x400px
    imageAlt: "Escaneo inteligente de gastos con IA para autónomos"
  },
  {
    icon: Calculator,
    title: "Previsión de impuestos",
    subtitle: "Anticípate a tus obligaciones fiscales",
    description: "Mantente siempre informado sobre los impuestos que deberás liquidar. Evita sorpresas desagradables con Hacienda.",
    features: [
      "Elimina por completo los errores de cálculo.",
      "Indicador visual de impuestos devengados por fechas.",
      "Informes automáticos para presentar IVA e IRPF.",
      "Simulador de declaración de la renta integrado."
    ],
    image: "autonomos_impuestos.png", // 600x400px
    imageAlt: "Panel de control de impuestos y obligaciones fiscales"
  },
  {
    icon: BarChart3,
    title: "Información centralizada",
    subtitle: "Mucho más que un software de facturación",
    description: "Centraliza todos los datos operativos de tu negocio en una sola plataforma de gestión y optimiza tu tiempo productivo.",
    features: [
      "Los datos de tus clientes y proveedores siempre a mano.",
      "Catálogo de servicios y precios para facturar rápidamente.",
      "Aplicar estratégias comerciales personalizadas por cliente.",
      "Dashboard completo con métricas clave de tu negocio."
    ],
    image: "autonomos_dashboard.png", // 600x400px
    imageAlt: "Dashboard centralizado de gestión para autónomos"
  }
];

const testimonials = [
  {
    name: "María González",
    profession: "Consultora de Marketing Digital",
    company: "MG Marketing",
    image: "maria_gonzalez.jpg", // 80x80px
    logo: "mg-logo.svg", // 100x40px
    quote: "La plataforma es muy práctica y sencilla de utilizar. Tiene una interfaz visual e intuitiva que me facilita mucho la operativa diaria. Ahorro 10 horas semanales en administración."
  },
  {
    name: "Carlos Ruiz",
    profession: "Diseñador Gráfico",
    company: "Estudio Visual",
    image: "carlos_ruiz.jpg", // 80x80px
    logo: "estudio-visual-logo.svg", // 100x40px
    quote: "Es una maravilla contar con Axiomaprint. Muy fácil de utilizar y me ha sido de ayuda desde el primer día. Mis facturas ahora son súper profesionales."
  },
  {
    name: "Ana Fernández",
    profession: "Fotografa Freelance",
    company: "Ana Fernández Photography",
    image: "ana_fernandez.jpg", // 80x80px
    logo: "ana-photo-logo.svg", // 100x40px
    quote: "Gracias a la funcionalidad de IA he ahorrado bastante tiempo en contabilizar tickets y facturas. Perfecto para autónomos creativos como yo."
  }
];

const benefits = [
  {
    icon: Clock,
    title: "Ahorra tiempo y dinero",
    description: "Automatiza procesos repetitivos y ahorra hasta 20 horas al mes en tareas administrativas."
  },
  {
    icon: Smartphone,
    title: "Donde y cuando quieras",
    description: "Gestiona tu negocio desde cualquier dispositivo con acceso a internet. Tu oficina siempre contigo."
  },
  {
    icon: Target,
    title: "Todo en un único lugar",
    description: "Toda tu gestión empresarial en una plataforma integral para tenerlo todo perfectamente organizado."
  },
  {
    icon: Shield,
    title: "Elimina errores humanos",
    description: "Un programa de facturación inteligente diseñado específicamente para prevenir errores."
  },
  {
    icon: TrendingUp,
    title: "Indicadores de evolución",
    description: "Obtén información vital de tu negocio de un vistazo y actualizada en tiempo real."
  },
  {
    icon: CheckCircle,
    title: "Cumplimiento garantizado",
    description: "Mantente siempre al día con todas tus obligaciones fiscales y normativa Verifactu."
  }
];

export default function AutonomosPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-indigo-50 to-blue-100 pt-32 pb-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight max-w-5xl mx-auto">
              El programa de facturación online para
              <span className="text-blue-600"> autónomos</span>
            </h1>
            <p className="text-xl text-gray-600 mb-10 leading-relaxed max-w-4xl mx-auto">
              Reduce el tiempo que dedicas a tareas rutinarias con Axiomaprint, un software
              de gestión diseñado para simplificar los procesos administrativos de freelancers
              y trabajadores independientes.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700 text-lg px-8 py-4">
                <Link href="/portal/register">
                  Prueba gratis 30 días <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50 text-lg px-8 py-4">
                <Link href="/contacto">
                  Ver demo en vivo
                </Link>
              </Button>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative max-w-6xl mx-auto">
            {/* Placeholder para imagen principal de autónomo trabajando */}
            {/* Tamaño recomendado: 1200x700px */}
            <div className="bg-white rounded-xl shadow-2xl p-8 border">
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg h-[400px] flex items-center justify-center">
                <div className="text-center text-blue-400">
                  <User className="w-24 h-24 mx-auto mb-4 opacity-50" />
                  <p className="text-lg">Freelancer Hero Image</p>
                  <p className="text-sm mt-2">1200x700px hero photo</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Functionality Blocks - Alternating Layout like Facturaly */}
      {functionalityBlocks.map((block, index) => {
        const Icon = block.icon;
        const isReversed = index % 2 === 1;

        return (
          <section key={index} className="py-20 bg-white">
            <div className="container mx-auto px-4">
              <div className={`grid lg:grid-cols-2 gap-12 items-center ${isReversed ? 'lg:grid-flow-col-dense' : ''}`}>
                {/* Content */}
                <div className={isReversed ? 'lg:col-start-2' : ''}>
                  <div className="max-w-xl">
                    <div className="flex items-center mb-6">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                        <Icon className="w-6 h-6 text-blue-600" />
                      </div>
                      <div className="text-blue-600 font-medium text-sm uppercase tracking-wide">
                        {block.title}
                      </div>
                    </div>

                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                      {block.subtitle}
                    </h2>
                    <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                      {block.description}
                    </p>

                    <ul className="space-y-4">
                      {block.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start">
                          <CheckCircle className="w-6 h-6 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Image */}
                <div className={isReversed ? 'lg:col-start-1' : ''}>
                  <div className="relative">
                    {/* Placeholder para imagen funcionalidad */}
                    <div className="bg-gray-50 rounded-xl p-6 border shadow-lg">
                      <div className="bg-white rounded-lg h-80 flex items-center justify-center">
                        <div className="text-center text-gray-400">
                          <Icon className="w-16 h-16 mx-auto mb-4 opacity-50" />
                          <p className="text-sm">{block.imageAlt}</p>
                          <p className="text-xs mt-1">600x400px screenshot</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Autónomos que confían en Axiomaprint
            </h2>
            <p className="text-lg text-gray-600">
              Más de 5.000 freelancers españoles ya optimizan su gestión con nuestra plataforma
            </p>
          </div>

          {/* Testimonials Carousel */}
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white rounded-xl p-8 shadow-lg border hover:shadow-xl transition-shadow">
                {/* Client Photo */}
                <div className="flex items-center mb-6">
                  {/* Placeholder para foto del cliente */}
                  <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mr-4">
                    <User className="w-8 h-8 text-gray-400" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 text-lg">
                      {testimonial.name}
                    </div>
                    <div className="text-blue-600 font-medium text-sm">
                      {testimonial.profession}
                    </div>
                  </div>
                </div>

                {/* Testimonial Quote */}
                <blockquote className="text-gray-700 mb-6 italic text-lg leading-relaxed">
                  "{testimonial.quote}"
                </blockquote>

                {/* Company Info */}
                <div className="flex items-center justify-between">
                  <div className="text-gray-600 text-sm">
                    {testimonial.company}
                  </div>
                  {/* Company Logo Placeholder */}
                  <div className="w-16 h-6 bg-gray-100 rounded flex items-center justify-center">
                    <div className="w-12 h-2 bg-gray-300 rounded"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              ¿Cómo ayuda Axiomaprint a los autónomos?
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Una solución integral diseñada específicamente para las necesidades
              de los trabajadores independientes españoles.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <div key={index} className="text-center p-6">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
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

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-indigo-700 relative overflow-hidden">
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="max-w-4xl mx-auto">
            {/* CTA Image Placeholder */}
            <div className="mb-8">
              <div className="w-32 h-32 bg-white/20 rounded-full mx-auto flex items-center justify-center">
                <User className="w-16 h-16 text-white/70" />
              </div>
            </div>

            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              Prueba Axiomaprint durante 30 días completamente gratis
            </h2>
            <p className="text-xl text-blue-100 mb-10 leading-relaxed">
              Únete a más de 5.000 autónomos que ya han simplificado su administración
              y dedican más tiempo a hacer crecer su negocio.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button asChild size="lg" variant="secondary" className="bg-white text-blue-600 hover:bg-gray-50 text-lg px-8 py-4">
                <Link href="/portal/register">
                  <User className="w-5 h-5 mr-2" />
                  Empezar gratis ahora
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-gray-300 text-blue-600 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all duration-300 hover:shadow-lg hover:shadow-blue-600/25 hover:scale-105 text-lg px-8 py-4">
                <Link href="/contacto">
                  <Mail className="w-5 h-5 mr-2" />
                  Contactar con ventas
                </Link>
              </Button>
            </div>

            <div className="flex flex-wrap justify-center gap-8 text-sm text-blue-200">
              <div className="flex items-center">
                <CheckCircle className="w-4 h-4 mr-2" />
                30 días gratis sin tarjeta
              </div>
              <div className="flex items-center">
                <CheckCircle className="w-4 h-4 mr-2" />
                Configuración en 5 minutos
              </div>
              <div className="flex items-center">
                <CheckCircle className="w-4 h-4 mr-2" />
                Soporte especializado incluido
              </div>
              <div className="flex items-center">
                <CheckCircle className="w-4 h-4 mr-2" />
                Cumplimiento fiscal garantizado
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Legal Compliance */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="bg-white rounded-xl p-8 shadow-lg border max-w-4xl mx-auto">
            <div className="text-center">
              <Shield className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Axiomaprint, preparado para la facturación electrónica
              </h3>
              <p className="text-lg text-gray-600 mb-6">
                Cumpliremos con todos los requisitos de la ley Antifraude y la ley Crea y Crece.
                Mientras tanto, aprende cómo van a afectar a tu negocio como autónomo.
              </p>
              <Button asChild variant="outline" className="border-green-600 text-green-600 hover:bg-green-50">
                <Link href="/blog/ley-antifraude-autonomos">
                  Conoce las nuevas leyes
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}