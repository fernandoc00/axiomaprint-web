import { Metadata } from "next";
import {
  UtensilsCrossed,
  Users,
  CreditCard,
  BarChart3,
  Calendar,
  Package,
  CheckCircle,
  ArrowRight,
  Coffee,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Software para Hostelería y Restaurantes | Axiomaprint - Gestión Integral",
  description: "Solución completa para restaurantes, bares y hoteles. TPV integrado, gestión de mesas, control de stock, facturación y análisis de rentabilidad.",
};

const features = [
  {
    icon: UtensilsCrossed,
    title: "TPV y gestión de comandas",
    description: "Sistema de punto de venta integrado con gestión de mesas, comandas y facturación automática."
  },
  {
    icon: Package,
    title: "Control de stock gastronómico",
    description: "Inventario especializado para cocina con control de materias primas, mermas y costes por plato."
  },
  {
    icon: Users,
    title: "Gestión de personal",
    description: "Control de horarios, turnos, productividad y costes laborales del equipo de hostelería."
  },
  {
    icon: BarChart3,
    title: "Análisis de rentabilidad",
    description: "Métricas detalladas de ventas, costes, márgenes por producto y rentabilidad por mesa o servicio."
  },
  {
    icon: Calendar,
    title: "Reservas y planificación",
    description: "Sistema de reservas online integrado con gestión de capacidad y planificación de eventos."
  },
  {
    icon: CreditCard,
    title: "Facturación y pagos múltiples",
    description: "Facturación rápida con múltiples formas de pago: efectivo, tarjeta, móvil y plataformas delivery."
  }
];

const hospitalityBlocks = [
  {
    icon: UtensilsCrossed,
    title: "TPV completo para restaurantes",
    subtitle: "Gestión eficiente de mesas y comandas",
    description: "Sistema de punto de venta diseñado específicamente para hostelería con gestión de mesas, comandas de cocina y facturación integrada.",
    features: [
      "Interfaz táctil optimizada para uso en restaurantes.",
      "Gestión visual de mesas con estados en tiempo real.",
      "Comandas automáticas a cocina y barra por impresoras.",
      "División de cuentas y pagos parciales por mesa.",
      "Integración con delivery (Uber Eats, Just Eat, Glovo)."
    ],
    image: "tpv-restaurante.jpg"
  },
  {
    icon: Package,
    title: "Control de inventario gastronómico",
    subtitle: "Gestión especializada para cocina",
    description: "Sistema de inventario diseñado para el sector gastronómico con control de ingredientes, mermas, recetas y costes por plato.",
    features: [
      "Inventario por ingredientes con control de caducidades.",
      "Recetas con costes automáticos y márgenes por plato.",
      "Control de mermas y desperdicios de cocina.",
      "Alertas de stock mínimo para ingredientes críticos.",
      "Análisis de rentabilidad por producto del menú."
    ],
    image: "inventario-gastronomico.jpg"
  },
  {
    icon: Calendar,
    title: "Reservas y gestión de capacidad",
    subtitle: "Optimización completa de tu aforo",
    description: "Sistema completo de reservas con widget web, gestión de capacidad y planificación de eventos especiales.",
    features: [
      "Widget de reservas online para tu página web.",
      "Gestión visual de capacidad y disponibilidad.",
      "Planificación de eventos y celebraciones privadas.",
      "Recordatorios automáticos de reservas por SMS/email.",
      "Estadísticas de ocupación y análisis de demanda."
    ],
    image: "reservas-restaurante.jpg"
  },
  {
    icon: BarChart3,
    title: "Análisis de rentabilidad hostelería",
    subtitle: "Decisiones basadas en datos del negocio",
    description: "Informes especializados para hostelería con análisis de ventas, costes, márgenes y rentabilidad por producto y servicio.",
    features: [
      "Dashboard con métricas clave del restaurante.",
      "Análisis de venta por franja horaria y día de semana.",
      "Rentabilidad por plato y bebida del menú.",
      "Control de costes de personal por turno.",
      "Comparativas de rendimiento entre períodos."
    ],
    image: "analytics-hosteleria.jpg"
  }
];

const benefits = [
  { metric: "35%", description: "Reducción tiempo servicio" },
  { metric: "25%", description: "Ahorro costes inventario" },
  { metric: "40%", description: "Mejora control stock" },
  { metric: "90%", description: "Satisfacción clientes" }
];

const testimonial = {
  quote: "Axiomaprint ha revolucionado la gestión de nuestro restaurante. El TPV es intuitivo y rápido, el control de stock nos ha permitido reducir desperdicios, y los informes de rentabilidad nos ayudan a optimizar nuestro menú constantemente.",
  name: "Carlos Mendoza",
  position: "Propietario",
  company: "Restaurante El Jardín",
  employees: "18 empleados",
  tables: "45 mesas"
};

const hospitalityFeatures = [
  "TPV táctil especializado en hostelería",
  "Gestión visual de mesas y reservas",
  "Control de inventario gastronómico",
  "Comandas automáticas a cocina",
  "Integración con plataformas delivery",
  "Gestión de personal y turnos",
  "Control de costes por plato",
  "Sistema de reservas online",
  "Análisis de rentabilidad por producto",
  "Múltiples formas de pago",
  "Gestión de eventos y celebraciones",
  "Informes específicos de hostelería"
];

export default function HosteleriaPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 pt-32 pb-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-sm font-medium mb-6">
                <UtensilsCrossed className="w-4 h-4 mr-2" />
                Sector Hostelería
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                Gestión completa para
                <span className="text-amber-600"> restaurantes y hostelería</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Optimiza tu restaurante, bar u hotel con TPV integrado, gestión de inventario gastronómico,
                reservas online y análisis de rentabilidad especializado.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Button asChild size="lg" className="bg-amber-600 hover:bg-amber-700">
                  <Link href="/portal/register">
                    Probar gratis 30 días <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-amber-600 text-amber-600 hover:bg-amber-50">
                  <Link href="/contacto">
                    Demo para restaurantes
                  </Link>
                </Button>
              </div>

              <div className="grid grid-cols-2 gap-6">
                {benefits.slice(0, 2).map((benefit, index) => (
                  <div key={index} className="text-center">
                    <div className="text-2xl font-bold text-amber-600 mb-1">
                      {benefit.metric}
                    </div>
                    <div className="text-sm text-gray-600">
                      {benefit.description}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Hospitality dashboard placeholder */}
            <div className="relative">
              <div className="bg-white rounded-xl shadow-2xl p-6 border">
                <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-lg h-96 flex items-center justify-center">
                  <div className="text-center text-amber-400">
                    <UtensilsCrossed className="w-16 h-16 mx-auto mb-4 opacity-50" />
                    <p className="text-sm">Restaurant Dashboard</p>
                    <p className="text-xs mt-1">600x500px screenshot</p>
                  </div>
                </div>
              </div>

              {/* Floating hospitality metrics */}
              <div className="absolute -top-4 -left-4 bg-white rounded-lg shadow-lg p-3 border">
                <div className="text-lg font-bold text-amber-600">45</div>
                <div className="text-xs text-gray-600">Mesas activas</div>
              </div>
              <div className="absolute top-8 -right-4 bg-white rounded-lg shadow-lg p-3 border">
                <div className="text-lg font-bold text-green-600">€2.8K</div>
                <div className="text-xs text-gray-600">Ventas hoy</div>
              </div>
              <div className="absolute -bottom-4 right-8 bg-white rounded-lg shadow-lg p-3 border">
                <div className="text-lg font-bold text-blue-600">85%</div>
                <div className="text-xs text-gray-600">Ocupación</div>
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
              Tecnología especializada para hostelería
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Herramientas diseñadas específicamente para restaurantes, bares y hoteles
              que buscan optimizar su operación y aumentar la rentabilidad.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="p-6 rounded-xl border border-gray-200 hover:shadow-lg hover:border-amber-300 transition-all group">
                  <Icon className="w-10 h-10 text-amber-600 mb-4 group-hover:scale-110 transition-transform" />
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

      {/* Detailed Hospitality Blocks */}
      {hospitalityBlocks.map((block, index) => {
        const Icon = block.icon;
        const isEven = index % 2 === 0;

        return (
          <section key={index} className={`py-20 ${isEven ? 'bg-gray-50' : 'bg-white'}`}>
            <div className="container mx-auto px-4">
              <div className={`grid lg:grid-cols-2 gap-16 items-center ${!isEven ? 'lg:grid-flow-col-dense' : ''}`}>
                <div className={!isEven ? 'lg:col-start-2' : ''}>
                  <div className="flex items-center mb-6">
                    <Icon className="w-12 h-12 text-amber-600 mr-4" />
                    <div>
                      <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                        {block.title}
                      </h2>
                      <p className="text-lg text-amber-600 font-medium mt-2">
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

                  <Button asChild className="bg-amber-600 hover:bg-amber-700">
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

      {/* Hospitality Features List */}
      <section className="py-20 bg-amber-600">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Plataforma completa para hostelería
            </h2>
            <p className="text-lg text-amber-100 max-w-3xl mx-auto">
              Funcionalidades especializadas para optimizar cada aspecto de tu
              restaurante, bar u hotel.
            </p>
          </div>

          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
            {hospitalityFeatures.map((feature, index) => (
              <div key={index} className="flex items-center bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                <CheckCircle className="w-6 h-6 text-amber-300 mr-4 flex-shrink-0" />
                <span className="text-white font-medium">{feature}</span>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg" variant="secondary" className="bg-white text-amber-600 hover:bg-gray-50 text-lg px-8 py-4">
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
                <div className="w-20 h-20 bg-amber-200 rounded-full mx-auto mb-6 flex items-center justify-center">
                  <Coffee className="w-10 h-10 text-amber-600" />
                </div>

                <blockquote className="text-xl text-gray-700 mb-6 italic leading-relaxed">
                  "{testimonial.quote}"
                </blockquote>

                <div>
                  <div className="font-semibold text-gray-900 text-lg">
                    {testimonial.name}
                  </div>
                  <div className="text-amber-600 font-medium">
                    {testimonial.position} • {testimonial.company}
                  </div>
                  <div className="text-gray-600 text-sm">
                    {testimonial.employees} • {testimonial.tables}
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-4 gap-6">
                {benefits.map((benefit, index) => (
                  <div key={index} className="text-center">
                    <div className="text-2xl font-bold text-amber-600 mb-1">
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
      <section className="py-20 bg-gradient-to-r from-amber-600 to-orange-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Optimiza tu restaurante hoy mismo
          </h2>
          <p className="text-lg text-amber-100 mb-8 max-w-2xl mx-auto">
            Únete a restaurantes y bares que ya han optimizado su gestión
            y han aumentado significativamente su rentabilidad.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button asChild size="lg" variant="secondary" className="bg-white text-amber-600 hover:bg-gray-50">
              <Link href="/portal/register">
                Empezar gratis ahora
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-gray-300 text-amber-600 hover:bg-amber-600 hover:text-white hover:border-amber-600 transition-all duration-300 hover:shadow-lg hover:shadow-amber-600/25 hover:scale-105">
              <Link href="/contacto">
                Demo para restaurantes
              </Link>
            </Button>
          </div>
          <p className="text-sm text-amber-200">
            30 días gratis • TPV incluido • Soporte especializado
          </p>
        </div>
      </section>
    </div>
  );
}