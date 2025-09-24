import { Metadata } from "next";
import {
  CreditCard,
  Banknote,
  Clock,
  Shield,
  CheckCircle,
  ArrowRight,
  Euro,
  Bell,
  BarChart3,
  Calendar
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Gestión de Pagos y Cobros | Axiomaprint - Control total de tesorería",
  description: "Controla todos tus pagos y cobros con Axiomaprint. Seguimiento automático, recordatorios de pago, múltiples formas de cobro y análisis de flujo de caja.",
};

const features = [
  {
    icon: CreditCard,
    title: "Múltiples formas de cobro",
    description: "Ofrece a tus clientes diversas opciones de pago para facilitar el cobro y mejorar tu flujo de caja."
  },
  {
    icon: Bell,
    title: "Recordatorios automáticos",
    description: "Envía recordatorios de pago automáticos a clientes morosos sin esfuerzo adicional."
  },
  {
    icon: BarChart3,
    title: "Análisis de flujo de caja",
    description: "Visualiza y predice tu flujo de caja con reportes detallados de pagos pendientes y previsiones."
  },
  {
    icon: Clock,
    title: "Seguimiento en tiempo real",
    description: "Controla el estado de todos tus cobros y pagos desde un dashboard centralizado y actualizado."
  },
  {
    icon: Shield,
    title: "Pagos seguros",
    description: "Todas las transacciones están protegidas con la máxima seguridad bancaria y cifrado SSL."
  },
  {
    icon: Calendar,
    title: "Programación de pagos",
    description: "Programa pagos recurrentes y automatiza tus obligaciones financieras mensuales."
  }
];

const paymentMethods = [
  "Transferencia bancaria",
  "Tarjeta de crédito/débito",
  "PayPal integrado",
  "Bizum para pagos instantáneos",
  "Domiciliación bancaria (SEPA)",
  "Financiación y pago aplazado",
  "Efectivo con control de caja",
  "Cheques con seguimiento"
];

const benefits = [
  { metric: "30%", description: "Reducción tiempo cobros" },
  { metric: "25%", description: "Menos facturas impagadas" },
  { metric: "40%", description: "Mejora flujo de caja" },
  { metric: "60%", description: "Ahorro gestión administrativa" }
];

const testimonial = {
  quote: "Desde que uso Axiomaprint para gestionar los pagos, he reducido los impagos en un 40%. Los recordatorios automáticos son una maravilla.",
  name: "Elena Martín",
  position: "Directora Financiera",
  company: "Consultores Asociados",
  employees: "15 empleados"
};

export default function PagosPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 pt-32 pb-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium mb-6">
                <CreditCard className="w-4 h-4 mr-2" />
                Gestión de Pagos y Cobros
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                Control total de tu
                <span className="text-green-600"> tesorería y flujo de caja</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Gestiona todos tus cobros y pagos desde una sola plataforma. Recordatorios
                automáticos, múltiples formas de pago y análisis avanzado de flujo de caja.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Button asChild size="lg" className="bg-green-600 hover:bg-green-700">
                  <Link href="/portal/register">
                    Probar gratis 30 días <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-green-600 text-green-600 hover:bg-green-50">
                  <Link href="/contacto">
                    Ver demo en vivo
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

            {/* Payment dashboard placeholder */}
            <div className="relative">
              {/* Placeholder para dashboard de pagos */}
              {/* Tamaño recomendado: 600x500px */}
              <div className="bg-white rounded-xl shadow-2xl p-6 border">
                <div className="bg-gradient-to-br from-green-50 to-teal-50 rounded-lg h-96 flex items-center justify-center">
                  <div className="text-center text-green-400">
                    <CreditCard className="w-16 h-16 mx-auto mb-4 opacity-50" />
                    <p className="text-sm">Payment Dashboard</p>
                    <p className="text-xs mt-1">600x500px screenshot</p>
                  </div>
                </div>
              </div>

              {/* Floating payment metrics */}
              <div className="absolute -top-4 -left-4 bg-white rounded-lg shadow-lg p-3 border">
                <div className="text-xl font-bold text-green-600">€15.2K</div>
                <div className="text-xs text-gray-600">Pendiente cobro</div>
              </div>
              <div className="absolute top-8 -right-4 bg-white rounded-lg shadow-lg p-3 border">
                <div className="text-xl font-bold text-blue-600">85%</div>
                <div className="text-xs text-gray-600">Cobros a tiempo</div>
              </div>
              <div className="absolute -bottom-4 right-8 bg-white rounded-lg shadow-lg p-3 border">
                <div className="text-xl font-bold text-purple-600">5</div>
                <div className="text-xs text-gray-600">Recordatorios hoy</div>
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
              Funcionalidades avanzadas para pagos
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Todo lo que necesitas para gestionar eficientemente todos
              los aspectos financieros de tu negocio.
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

      {/* Payment Methods */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Múltiples formas de pago disponibles
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Ofrece a tus clientes la flexibilidad de pagar como prefieran
                y mejora significativamente tus ratios de cobro.
              </p>

              <div className="grid grid-cols-1 gap-3">
                {paymentMethods.map((method, index) => (
                  <div key={index} className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                    <span className="text-gray-700">{method}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Payment methods illustration */}
            <div className="bg-white rounded-xl p-8 shadow-lg">
              {/* Placeholder para ilustración formas de pago */}
              {/* Tamaño recomendado: 500x400px */}
              <div className="bg-gray-50 rounded-lg h-80 flex items-center justify-center">
                <div className="text-center text-gray-400">
                  <Banknote className="w-16 h-16 mx-auto mb-4 opacity-50" />
                  <p className="text-sm">Payment Methods</p>
                  <p className="text-xs mt-1">500x400px illustration</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Flow */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Cómo funciona la gestión de pagos
            </h2>
            <p className="text-lg text-gray-600">
              Un proceso automatizado que te ahorra tiempo y mejora tu flujo de caja
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-green-600">1</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Factura enviada
                </h3>
                <p className="text-gray-600 text-sm">
                  La factura se envía automáticamente con opciones de pago integradas
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-blue-600">2</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Seguimiento automático
                </h3>
                <p className="text-gray-600 text-sm">
                  El sistema controla automáticamente los vencimientos
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-orange-600">3</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Recordatorios enviados
                </h3>
                <p className="text-gray-600 text-sm">
                  Se envían recordatorios automáticos antes y después del vencimiento
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-purple-600">4</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Pago confirmado
                </h3>
                <p className="text-gray-600 text-sm">
                  El pago se registra automáticamente y actualiza tu flujo de caja
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-20 bg-green-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl p-12 shadow-lg border">
              <div className="text-center mb-8">
                {/* Testimonial photo placeholder */}
                <div className="w-20 h-20 bg-green-200 rounded-full mx-auto mb-6 flex items-center justify-center">
                  <Euro className="w-10 h-10 text-green-600" />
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
                    {testimonial.employees}
                  </div>
                </div>
              </div>

              {/* Benefits metrics */}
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
            Mejora tu flujo de caja hoy mismo
          </h2>
          <p className="text-lg text-green-100 mb-8 max-w-2xl mx-auto">
            Únete a miles de empresas que ya han optimizado su gestión de cobros
            y han reducido significativamente los impagos.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button asChild size="lg" variant="secondary" className="bg-white text-green-600 hover:bg-gray-50">
              <Link href="/portal/register">
                Empezar gratis ahora
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-gray-300 text-green-600 hover:bg-green-600 hover:text-white hover:border-green-600 transition-all duration-300 hover:shadow-lg hover:shadow-green-600/25 hover:scale-105">
              <Link href="/funciones">
                Ver todas las funciones
              </Link>
            </Button>
          </div>
          <p className="text-sm text-green-200">
            30 días gratis • Recordatorios automáticos • Múltiples formas de pago
          </p>
        </div>
      </section>
    </div>
  );
}