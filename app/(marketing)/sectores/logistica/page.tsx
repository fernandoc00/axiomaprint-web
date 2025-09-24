import { Metadata } from "next";
import {
  Truck,
  Package,
  Clock,
  BarChart3,
  Route,
  Warehouse,
  CheckCircle,
  ArrowRight,
  Target,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Software para Empresas de Logística | Axiomaprint - Gestión Integral",
  description: "Solución completa para empresas de logística y transporte. Control de flota, gestión de rutas, seguimiento de envíos y facturación especializada.",
};

const features = [
  {
    icon: Truck,
    title: "Gestión integral de flota",
    description: "Control completo de vehículos, mantenimientos, conductores y costes operativos de tu flota de transporte."
  },
  {
    icon: Route,
    title: "Optimización de rutas",
    description: "Planificación inteligente de rutas para reducir costes, tiempos y mejorar la eficiencia de entregas."
  },
  {
    icon: Package,
    title: "Seguimiento de envíos",
    description: "Trazabilidad completa desde origen hasta destino con actualizaciones en tiempo real para clientes."
  },
  {
    icon: BarChart3,
    title: "Control de costes operativos",
    description: "Análisis detallado de rentabilidad por ruta, vehículo y cliente para optimizar márgenes."
  },
  {
    icon: Clock,
    title: "Planificación de entregas",
    description: "Programación eficiente de entregas con alertas y notificaciones automáticas a clientes."
  },
  {
    icon: Warehouse,
    title: "Gestión de almacén",
    description: "Control de stock, ubicaciones y movimientos de mercancía en tiempo real."
  }
];

const logisticsBlocks = [
  {
    icon: Truck,
    title: "Control total de tu flota",
    subtitle: "Gestión integral de vehículos y conductores",
    description: "Sistema completo para gestionar tu flota: desde el mantenimiento preventivo hasta el control de combustible y la gestión de conductores.",
    features: [
      "Ficha completa de cada vehículo con historial de mantenimiento.",
      "Control de costes: combustible, seguros, reparaciones y amortizaciones.",
      "Gestión de conductores con control de horas y productividad.",
      "Alertas automáticas de revisiones, seguros y documentación.",
      "Análisis de rentabilidad por vehículo y conductor."
    ],
    image: "gestion-flota.jpg"
  },
  {
    icon: Route,
    title: "Rutas optimizadas e inteligentes",
    subtitle: "Planificación que ahorra tiempo y combustible",
    description: "Algoritmos avanzados que calculan las rutas más eficientes considerando tráfico, horarios de entrega y capacidad de vehículos.",
    features: [
      "Optimización automática de rutas multi-parada.",
      "Consideración de restricciones de tráfico y horarios.",
      "Integración con GPS para seguimiento en tiempo real.",
      "Alertas de desviaciones y retrasos en entregas.",
      "Comparativas de eficiencia entre diferentes rutas."
    ],
    image: "optimizacion-rutas.jpg"
  },
  {
    icon: Package,
    title: "Trazabilidad completa de envíos",
    subtitle: "Transparencia total para ti y tus clientes",
    description: "Sistema de seguimiento que permite conocer en todo momento el estado y ubicación de cada envío, con comunicación automática al cliente.",
    features: [
      "Código de seguimiento único para cada envío.",
      "Estados automáticos: recogido, en tránsito, entregado.",
      "Portal del cliente para consulta autónoma de envíos.",
      "Notificaciones automáticas por SMS y email.",
      "Prueba de entrega digital con firma y fotografía."
    ],
    image: "trazabilidad-envios.jpg"
  },
  {
    icon: BarChart3,
    title: "Análisis de rentabilidad operativa",
    subtitle: "Decisiones basadas en datos reales",
    description: "Informes detallados de rentabilidad por cliente, ruta y vehículo para identificar oportunidades de mejora y optimización de recursos.",
    features: [
      "Análisis de rentabilidad por cliente y tipo de servicio.",
      "Control de márgenes por ruta y zona geográfica.",
      "Comparativas de eficiencia entre vehículos.",
      "Identificación de rutas y clientes no rentables.",
      "Predicciones de demanda y planificación de capacidad."
    ],
    image: "analisis-rentabilidad.jpg"
  }
];

const benefits = [
  { metric: "30%", description: "Reducción costes operativos" },
  { metric: "25%", description: "Mejora eficiencia entregas" },
  { metric: "40%", description: "Ahorro tiempo planificación" },
  { metric: "95%", description: "Satisfacción clientes" }
];

const testimonial = {
  quote: "Axiomaprint ha transformado nuestra operación logística. El control de flota y la optimización de rutas nos han permitido reducir costes en un 30% mientras mejoramos el servicio al cliente. Es imprescindible para cualquier empresa de transporte.",
  name: "Antonio Ruiz",
  position: "Director de Operaciones",
  company: "Transportes Mediterráneo",
  employees: "75 empleados",
  fleet: "45 vehículos"
};

const logisticsFeatures = [
  "Gestión completa de flota y vehículos",
  "Optimización inteligente de rutas",
  "Seguimiento en tiempo real de envíos",
  "Control de costes operativos detallado",
  "Gestión de conductores y horarios",
  "Mantenimiento preventivo automatizado",
  "Portal del cliente para seguimiento",
  "Facturación especializada en transporte",
  "Análisis de rentabilidad por servicio",
  "Integración con GPS y telemetría",
  "Gestión documental de permisos",
  "Alertas automáticas de vencimientos"
];

export default function LogisticaPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-orange-50 via-red-50 to-pink-50 pt-32 pb-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-medium mb-6">
                <Truck className="w-4 h-4 mr-2" />
                Sector Logística
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                Gestión integral para
                <span className="text-orange-600"> empresas de logística</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Optimiza tu operación logística con control total de flota, rutas inteligentes,
                seguimiento de envíos y análisis de rentabilidad. Todo integrado en una sola plataforma.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Button asChild size="lg" className="bg-orange-600 hover:bg-orange-700">
                  <Link href="/portal/register">
                    Probar gratis 30 días <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-orange-600 text-orange-600 hover:bg-orange-50">
                  <Link href="/contacto">
                    Demo especializada
                  </Link>
                </Button>
              </div>

              <div className="grid grid-cols-2 gap-6">
                {benefits.slice(0, 2).map((benefit, index) => (
                  <div key={index} className="text-center">
                    <div className="text-2xl font-bold text-orange-600 mb-1">
                      {benefit.metric}
                    </div>
                    <div className="text-sm text-gray-600">
                      {benefit.description}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Logistics dashboard placeholder */}
            <div className="relative">
              <div className="bg-white rounded-xl shadow-2xl p-6 border">
                <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-lg h-96 flex items-center justify-center">
                  <div className="text-center text-orange-400">
                    <Truck className="w-16 h-16 mx-auto mb-4 opacity-50" />
                    <p className="text-sm">Logistics Dashboard</p>
                    <p className="text-xs mt-1">600x500px screenshot</p>
                  </div>
                </div>
              </div>

              {/* Floating logistics metrics */}
              <div className="absolute -top-4 -left-4 bg-white rounded-lg shadow-lg p-3 border">
                <div className="text-lg font-bold text-orange-600">45</div>
                <div className="text-xs text-gray-600">Vehículos activos</div>
              </div>
              <div className="absolute top-8 -right-4 bg-white rounded-lg shadow-lg p-3 border">
                <div className="text-lg font-bold text-green-600">1.2K</div>
                <div className="text-xs text-gray-600">Envíos mes</div>
              </div>
              <div className="absolute -bottom-4 right-8 bg-white rounded-lg shadow-lg p-3 border">
                <div className="text-lg font-bold text-blue-600">98%</div>
                <div className="text-xs text-gray-600">Entregas a tiempo</div>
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
              Solución completa para logística y transporte
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Todas las herramientas que necesitas para optimizar tu operación logística
              y mejorar la rentabilidad de tu empresa de transporte.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="p-6 rounded-xl border border-gray-200 hover:shadow-lg hover:border-orange-300 transition-all group">
                  <Icon className="w-10 h-10 text-orange-600 mb-4 group-hover:scale-110 transition-transform" />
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

      {/* Detailed Logistics Blocks */}
      {logisticsBlocks.map((block, index) => {
        const Icon = block.icon;
        const isEven = index % 2 === 0;

        return (
          <section key={index} className={`py-20 ${isEven ? 'bg-gray-50' : 'bg-white'}`}>
            <div className="container mx-auto px-4">
              <div className={`grid lg:grid-cols-2 gap-16 items-center ${!isEven ? 'lg:grid-flow-col-dense' : ''}`}>
                <div className={!isEven ? 'lg:col-start-2' : ''}>
                  <div className="flex items-center mb-6">
                    <Icon className="w-12 h-12 text-orange-600 mr-4" />
                    <div>
                      <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                        {block.title}
                      </h2>
                      <p className="text-lg text-orange-600 font-medium mt-2">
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

                  <Button asChild className="bg-orange-600 hover:bg-orange-700">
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

      {/* Logistics Features List */}
      <section className="py-20 bg-orange-600">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Plataforma especializada en logística y transporte
            </h2>
            <p className="text-lg text-orange-100 max-w-3xl mx-auto">
              Funcionalidades diseñadas específicamente para las necesidades
              del sector logístico y de transporte.
            </p>
          </div>

          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
            {logisticsFeatures.map((feature, index) => (
              <div key={index} className="flex items-center bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                <CheckCircle className="w-6 h-6 text-orange-300 mr-4 flex-shrink-0" />
                <span className="text-white font-medium">{feature}</span>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg" variant="secondary" className="bg-white text-orange-600 hover:bg-gray-50 text-lg px-8 py-4">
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
                <div className="w-20 h-20 bg-orange-200 rounded-full mx-auto mb-6 flex items-center justify-center">
                  <Target className="w-10 h-10 text-orange-600" />
                </div>

                <blockquote className="text-xl text-gray-700 mb-6 italic leading-relaxed">
                  "{testimonial.quote}"
                </blockquote>

                <div>
                  <div className="font-semibold text-gray-900 text-lg">
                    {testimonial.name}
                  </div>
                  <div className="text-orange-600 font-medium">
                    {testimonial.position} • {testimonial.company}
                  </div>
                  <div className="text-gray-600 text-sm">
                    {testimonial.employees} • {testimonial.fleet}
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-4 gap-6">
                {benefits.map((benefit, index) => (
                  <div key={index} className="text-center">
                    <div className="text-2xl font-bold text-orange-600 mb-1">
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
      <section className="py-20 bg-gradient-to-r from-orange-600 to-red-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Optimiza tu operación logística hoy mismo
          </h2>
          <p className="text-lg text-orange-100 mb-8 max-w-2xl mx-auto">
            Únete a empresas de logística que ya han optimizado sus operaciones
            y han reducido significativamente sus costes operativos.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button asChild size="lg" variant="secondary" className="bg-white text-orange-600 hover:bg-gray-50">
              <Link href="/portal/register">
                Empezar gratis ahora
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-gray-300 text-orange-600 hover:bg-orange-600 hover:text-white hover:border-orange-600 transition-all duration-300 hover:shadow-lg hover:shadow-orange-600/25 hover:scale-105">
              <Link href="/contacto">
                Demo especializada
              </Link>
            </Button>
          </div>
          <p className="text-sm text-orange-200">
            30 días gratis • Control de flota incluido • Soporte especializado
          </p>
        </div>
      </section>
    </div>
  );
}