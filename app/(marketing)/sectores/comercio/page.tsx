import { Metadata } from "next";
import {
  ShoppingCart,
  Package,
  TrendingUp,
  Users,
  BarChart3,
  CreditCard,
  CheckCircle,
  ArrowRight,
  Store,
  Smartphone,
  Globe,
  Clock
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Axiomaprint para Comercios | Gestión integral retail y ecommerce",
  description: "Solución especializada para tiendas físicas y online. Gestión de inventario, TPV integrado, facturación automática y análisis de ventas en tiempo real.",
};

const challenges = [
  {
    icon: Package,
    title: "Control de inventario",
    description: "Gestionar stock, rotaciones, productos estacionales y múltiples proveedores simultáneamente."
  },
  {
    icon: CreditCard,
    title: "Múltiples formas de pago",
    description: "Efectivo, tarjeta, transferencias, financiación y pagos aplazados con control total."
  },
  {
    icon: Users,
    title: "Gestión de clientes",
    description: "Base de datos, historial de compras, programas de fidelización y seguimiento personalizado."
  },
  {
    icon: BarChart3,
    title: "Análisis de ventas",
    description: "Productos más vendidos, análisis estacional, márgenes y previsión de demanda."
  }
];

const solutions = [
  {
    icon: Store,
    title: "TPV integrado completo",
    description: "Terminal punto de venta con gestión de inventario, clientes y facturación automática.",
    features: ["TPV táctil", "Códigos de barras", "Control de caja", "Tickets y facturas"]
  },
  {
    icon: Package,
    title: "Gestión de inventario avanzada",
    description: "Control de stock en tiempo real, alertas de reposición y gestión de proveedores.",
    features: ["Stock en tiempo real", "Alertas automáticas", "Múltiples almacenes", "Gestión proveedores"]
  },
  {
    icon: Smartphone,
    title: "Comercio multicanal",
    description: "Integra tienda física y online con sincronización automática de inventario y precios.",
    features: ["Tienda online", "Sincronización automática", "Gestión unificada", "Omnichannel"]
  },
  {
    icon: TrendingUp,
    title: "Análisis comercial inteligente",
    description: "Reportes de ventas, análisis de rentabilidad por producto y predicción de demanda.",
    features: ["Análisis de ventas", "Rentabilidad producto", "Predicción demanda", "KPIs comerciales"]
  }
];

const features = [
  "TPV integrado con tablet/PC",
  "Lectura códigos de barras",
  "Control de stock en tiempo real",
  "Gestión de proveedores",
  "Catálogo de productos ilimitado",
  "Precios y ofertas dinámicas",
  "Programa de fidelización",
  "Facturación automática",
  "Tickets personalizados",
  "Múltiples formas de pago",
  "Control de caja y arqueos",
  "Gestión de empleados y turnos",
  "Integración con ecommerce",
  "Sincronización multitienda",
  "Análisis de ventas avanzado",
  "Reportes por período y producto",
  "Alertas de stock mínimo",
  "Conexión con distribuidores"
];

const benefits = [
  { metric: "40%", description: "Reducción tiempo en caja" },
  { metric: "25%", description: "Mejora control inventario" },
  { metric: "30%", description: "Incremento ventas cruzadas" },
  { metric: "60%", description: "Ahorro tiempo gestión" }
];

const testimonial = {
  quote: "Desde que usamos Axiomaprint hemos mejorado mucho el control de nuestro stock. Ya no tenemos roturas ni excesos, y la facturación se ha simplificado enormemente.",
  name: "Carlos Ruiz",
  position: "Propietario",
  company: "Electrodomésticos Ruiz",
  stores: "3 tiendas",
  employees: "8 empleados"
};

export default function ComercioPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 pt-32 pb-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-medium mb-6">
                <ShoppingCart className="w-4 h-4 mr-2" />
                Para Comercios y Retail
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                La gestión integral que tu
                <span className="text-orange-600"> comercio necesita</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                TPV integrado, control de inventario en tiempo real y facturación automática.
                Todo lo que necesitas para gestionar tu tienda física y online desde una sola plataforma.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Button asChild size="lg" className="bg-orange-600 hover:bg-orange-700">
                  <Link href="/portal/register">
                    Prueba gratis 30 días <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-orange-600 text-orange-600 hover:bg-orange-50">
                  <Link href="/contacto">
                    Ver demo en vivo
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

            {/* POS system placeholder */}
            <div className="relative">
              {/* Placeholder para sistema TPV */}
              {/* Tamaño recomendado: 600x500px */}
              <div className="bg-white rounded-xl shadow-2xl p-6 border">
                <div className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-lg h-96 flex items-center justify-center">
                  <div className="text-center text-orange-400">
                    <Store className="w-16 h-16 mx-auto mb-4 opacity-50" />
                    <p className="text-sm">POS System Interface</p>
                    <p className="text-xs mt-1">600x500px screenshot</p>
                  </div>
                </div>
              </div>

              {/* Floating retail metrics */}
              <div className="absolute -top-4 -left-4 bg-white rounded-lg shadow-lg p-3 border">
                <div className="text-xl font-bold text-green-600">€15K</div>
                <div className="text-xs text-gray-600">Ventas mes</div>
              </div>
              <div className="absolute top-8 -right-4 bg-white rounded-lg shadow-lg p-3 border">
                <div className="text-xl font-bold text-blue-600">847</div>
                <div className="text-xs text-gray-600">Productos stock</div>
              </div>
              <div className="absolute -bottom-4 right-8 bg-white rounded-lg shadow-lg p-3 border">
                <div className="text-xl font-bold text-purple-600">24/7</div>
                <div className="text-xs text-gray-600">Tienda online</div>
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
              Retos diarios del comercio moderno
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Conocemos perfectamente los desafíos que enfrentas día a día
              gestionando tu negocio.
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
              Soluciones pensadas para tu comercio
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Herramientas específicamente diseñadas para optimizar
              la gestión de comercios y tiendas.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {solutions.map((solution, index) => {
              const Icon = solution.icon;
              return (
                <div key={index} className="bg-white p-8 rounded-xl border border-gray-200 hover:shadow-lg transition-all">
                  <Icon className="w-12 h-12 text-orange-600 mb-6" />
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
      <section className="py-20 bg-orange-600">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-white mb-6">
                Todo lo que tu comercio necesita
              </h2>
              <p className="text-lg text-orange-100 mb-8">
                Funcionalidades completas para gestionar eficientemente
                tu tienda física y online.
              </p>

              <div className="grid grid-cols-1 gap-2">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-400 mr-3 flex-shrink-0" />
                    <span className="text-orange-100 text-sm">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Retail analytics placeholder */}
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8">
              {/* Placeholder para analytics retail */}
              {/* Tamaño recomendado: 400x350px */}
              <div className="bg-white/20 rounded-lg h-72 flex items-center justify-center">
                <div className="text-center text-white/70">
                  <BarChart3 className="w-16 h-16 mx-auto mb-4 opacity-50" />
                  <p className="text-sm">Retail Analytics</p>
                  <p className="text-xs mt-1">400x350px dashboard</p>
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
            <div className="bg-gradient-to-r from-orange-50 to-yellow-50 rounded-2xl p-12">
              <div className="text-center mb-8">
                {/* Testimonial photo placeholder */}
                {/* Tamaño recomendado: 80x80px circular */}
                <div className="w-20 h-20 bg-orange-200 rounded-full mx-auto mb-6 flex items-center justify-center">
                  <Users className="w-10 h-10 text-orange-600" />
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
                    {testimonial.stores} • {testimonial.employees}
                  </div>
                </div>
              </div>

              {/* Benefits metrics */}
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
      <section className="py-20 bg-gradient-to-r from-gray-900 to-orange-900">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Haz crecer tu negocio con la gestión adecuada
          </h2>
          <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
            Únete a miles de comercios que ya han optimizado sus ventas
            y mejorado su rentabilidad con Axiomaprint.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button asChild size="lg" className="bg-orange-600 hover:bg-orange-700">
              <Link href="/portal/register">
                Empezar prueba gratuita
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-gray-400 text-gray-300 hover:bg-gray-700">
              <Link href="/contacto">
                Ver demo personalizada
              </Link>
            </Button>
          </div>
          <p className="text-sm text-gray-400">
            30 días gratis • TPV incluido • Setup gratuito • Soporte técnico especializado
          </p>
        </div>
      </section>
    </div>
  );
}