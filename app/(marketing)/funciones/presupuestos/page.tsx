import { Metadata } from "next";
import {
  Calculator,
  ArrowRight,
  CheckCircle,
  FileText,
  Clock,
  TrendingUp,
  Users,
  Copy,
  Target,
  Zap
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Presupuestos Profesionales | Axiomaprint - Cotiza y convierte",
  description: "Crea presupuestos ganadores con Axiomaprint. Plantillas profesionales, conversión a factura automática y seguimiento de estados de aprobación.",
};

const features = [
  {
    icon: Calculator,
    title: "Cálculos automáticos",
    description: "Precios, descuentos, impuestos y totales se calculan automáticamente. Evita errores y ahorra tiempo."
  },
  {
    icon: Copy,
    title: "Plantillas personalizables",
    description: "Diseños profesionales que puedes personalizar con tu marca. Causa una excelente primera impresión."
  },
  {
    icon: Zap,
    title: "Conversión a factura",
    description: "Presupuesto aprobado = factura creada automáticamente. Un solo clic y listo para cobrar."
  },
  {
    icon: Clock,
    title: "Fechas de validez",
    description: "Establece la vigencia de tus presupuestos y recibe notificaciones automáticas antes del vencimiento."
  },
  {
    icon: Target,
    title: "Estados de seguimiento",
    description: "Pendiente, enviado, revisado, aprobado, rechazado. Controla el estado de cada presupuesto."
  },
  {
    icon: TrendingUp,
    title: "Análisis de conversión",
    description: "Estadísticas detalladas sobre tus ratios de conversión y presupuestos más exitosos."
  }
];

const benefits = [
  "Plantillas por sector y servicio",
  "Cálculos automáticos sin errores",
  "Conversión directa a factura",
  "Seguimiento de estados",
  "Notificaciones de vencimiento",
  "Comparativas entre versiones",
  "Términos y condiciones personalizados",
  "Envío automático por email",
  "Firma digital del cliente",
  "Historial completo de cambios"
];

const conversionStats = [
  { label: "Tiempo medio creación", value: "3 min", color: "text-blue-600" },
  { label: "Conversión promedio", value: "45%", color: "text-green-600" },
  { label: "Ahorro semanal", value: "5 horas", color: "text-purple-600" },
  { label: "Presupuestos/mes", value: "150+", color: "text-orange-600" }
];

export default function PresupuestosPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-green-50 to-emerald-100 pt-32 pb-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium mb-6">
                <Calculator className="w-4 h-4 mr-2" />
                Presupuestos Inteligentes
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                Presupuestos que
                <span className="text-green-600"> convencen y convierten</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Crea cotizaciones profesionales que impresionen a tus clientes
                y se conviertan en facturas automáticamente cuando las aprueben.
                Sin errores, sin complicaciones.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Button asChild size="lg" className="bg-green-600 hover:bg-green-700">
                  <Link href="/portal/register">
                    Crear mi primer presupuesto <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-green-600 text-green-600">
                  <Link href="/contacto">
                    Ver plantillas
                  </Link>
                </Button>
              </div>

              <div className="grid grid-cols-2 gap-6">
                {conversionStats.slice(0, 2).map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className={`text-2xl font-bold ${stat.color} mb-1`}>
                      {stat.value}
                    </div>
                    <div className="text-sm text-gray-600">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quote preview placeholder */}
            <div className="relative">
              {/* Placeholder para preview de presupuesto */}
              {/* Tamaño recomendado: 500x600px */}
              <div className="bg-white rounded-xl shadow-2xl p-6 border transform -rotate-1 hover:rotate-0 transition-transform duration-300">
                <div className="bg-green-50 rounded-lg h-96 flex items-center justify-center">
                  <div className="text-center text-green-400">
                    <Calculator className="w-16 h-16 mx-auto mb-4 opacity-50" />
                    <p className="text-sm">Preview Presupuesto</p>
                    <p className="text-xs mt-1">500x600px screenshot</p>
                  </div>
                </div>
              </div>

              {/* Floating conversion badge */}
              <div className="absolute -top-4 -right-4 bg-orange-100 text-orange-800 px-3 py-2 rounded-full text-sm font-medium">
                <TrendingUp className="w-4 h-4 inline mr-1" />
                45% conversión
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            {conversionStats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className={`text-3xl font-bold ${stat.color} mb-2`}>
                  {stat.value}
                </div>
                <div className="text-sm text-gray-600">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Funcionalidades avanzadas para presupuestos
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Todo lo que necesitas para crear presupuestos ganadores que se conviertan
              en ventas reales.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-lg hover:border-green-300 transition-all group">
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

      {/* Process Flow */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Del presupuesto a la factura en 3 pasos
            </h2>
            <p className="text-lg text-gray-600">
              El proceso más eficiente para convertir oportunidades en ingresos
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              {/* Step 1 */}
              <div className="flex-1 text-center">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Calculator className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Crear presupuesto
                </h3>
                <p className="text-gray-600 text-sm">
                  Usa nuestras plantillas profesionales y cálculos automáticos
                </p>
              </div>

              <ArrowRight className="hidden md:block w-8 h-8 text-gray-400" />

              {/* Step 2 */}
              <div className="flex-1 text-center">
                <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Cliente aprueba
                </h3>
                <p className="text-gray-600 text-sm">
                  Seguimiento automático del estado y notificaciones
                </p>
              </div>

              <ArrowRight className="hidden md:block w-8 h-8 text-gray-400" />

              {/* Step 3 */}
              <div className="flex-1 text-center">
                <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FileText className="w-8 h-8 text-orange-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Factura automática
                </h3>
                <p className="text-gray-600 text-sm">
                  Conversión instantánea a factura lista para cobrar
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Checklist */}
      <section className="py-20 bg-green-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Características profesionales incluidas
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Todo lo que necesitas para crear presupuestos que destaquen
                sobre la competencia y generen más ventas.
              </p>

              <div className="grid grid-cols-1 gap-3">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                    <span className="text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Templates showcase placeholder */}
            <div className="bg-white rounded-xl p-8 shadow-lg">
              {/* Placeholder para showcase de plantillas */}
              {/* Tamaño recomendado: 400x300px */}
              <div className="bg-green-50 rounded-lg h-64 flex items-center justify-center">
                <div className="text-center text-green-400">
                  <Copy className="w-16 h-16 mx-auto mb-4 opacity-70" />
                  <p className="text-sm">Template Showcase</p>
                  <p className="text-xs mt-1">400x300px gallery</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-emerald-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Convierte más oportunidades en ventas
          </h2>
          <p className="text-lg text-green-100 mb-8 max-w-2xl mx-auto">
            Presupuestos profesionales que impresionan a tus clientes
            y te ayudan a cerrar más tratos.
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
            Plantillas profesionales • Conversión automática • 30 días gratis
          </p>
        </div>
      </section>
    </div>
  );
}