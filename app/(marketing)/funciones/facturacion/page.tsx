import { Metadata } from "next";
import {
  FileText,
  Clock,
  Mail,
  CreditCard,
  Download,
  Eye,
  CheckCircle,
  ArrowRight,
  Calculator,
  Shield
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Facturación Profesional | Axiomaprint - Facturas en segundos",
  description: "Crea facturas profesionales en segundos con Axiomaprint. Numeración automática, envío por email, seguimiento de pagos y cumplimiento fiscal garantizado.",
};

const features = [
  {
    icon: Clock,
    title: "Facturación en segundos",
    description: "Crea facturas profesionales con solo unos clics. Plantillas predefinidas y datos autocompletados para máxima rapidez."
  },
  {
    icon: Mail,
    title: "Envío automático por email",
    description: "Las facturas se envían automáticamente a tus clientes con un diseño profesional y enlaces de pago integrados."
  },
  {
    icon: CreditCard,
    title: "Seguimiento de pagos",
    description: "Controla el estado de todas tus facturas: pendientes, pagadas, vencidas. Recordatorios automáticos incluidos."
  },
  {
    icon: Download,
    title: "Múltiples formatos",
    description: "Exporta tus facturas en PDF, Excel o envíalas directamente por WhatsApp o email con un clic."
  },
  {
    icon: Calculator,
    title: "Cálculos automáticos",
    description: "IVA, retenciones, descuentos y recargos se calculan automáticamente según la normativa vigente."
  },
  {
    icon: Shield,
    title: "Cumplimiento fiscal",
    description: "Facturas que cumplen con todos los requisitos legales. Numeración consecutiva y libro de facturas automático."
  }
];

const benefits = [
  "Plantillas profesionales personalizables",
  "Numeración automática consecutiva",
  "Cálculo automático de impuestos",
  "Envío masivo de facturas",
  "Recordatorios de pago automáticos",
  "Facturas recurrentes programadas",
  "Múltiples idiomas y monedas",
  "Integración con bancos",
  "Backup automático en la nube",
  "Acceso desde móvil y tablet"
];

export default function FacturacionPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 to-indigo-100 pt-32 pb-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium mb-6">
                <FileText className="w-4 h-4 mr-2" />
                Facturación Profesional
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                Facturas profesionales en
                <span className="text-blue-600"> segundos</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Olvídate de las hojas de cálculo y los errores manuales.
                Crea facturas elegantes que impresionen a tus clientes y cumplan
                con toda la normativa fiscal española.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700">
                  <Link href="/portal/register">
                    Crear mi primera factura <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-blue-600 text-blue-600">
                  <Link href="/contacto">
                    Ver demo en vivo
                  </Link>
                </Button>
              </div>

              <p className="text-sm text-gray-600 flex items-center">
                <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                Prueba gratis 30 días • Sin permanencia • Soporte incluido
              </p>
            </div>

            {/* Invoice preview placeholder */}
            <div className="relative">
              {/* Placeholder para preview de factura */}
              {/* Tamaño recomendado: 500x600px */}
              <div className="bg-white rounded-xl shadow-2xl p-6 border transform rotate-1 hover:rotate-0 transition-transform duration-300">
                <div className="bg-gray-50 rounded-lg h-96 flex items-center justify-center">
                  <div className="text-center text-gray-400">
                    <FileText className="w-16 h-16 mx-auto mb-4 opacity-50" />
                    <p className="text-sm">Preview Factura</p>
                    <p className="text-xs mt-1">500x600px screenshot</p>
                  </div>
                </div>
              </div>

              {/* Floating badges */}
              <div className="absolute -top-4 -left-4 bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                Cumplimiento fiscal
              </div>
              <div className="absolute -bottom-4 -right-4 bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                Diseño profesional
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
              Todo lo que necesitas para facturar
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Funcionalidades avanzadas diseñadas para simplificar tu proceso de facturación
              y garantizar el cumplimiento de todas las normativas.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="p-6 rounded-xl border border-gray-200 hover:shadow-lg hover:border-blue-300 transition-all group">
                  <Icon className="w-10 h-10 text-blue-600 mb-4 group-hover:scale-110 transition-transform" />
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

      {/* Process Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Cómo funciona
            </h2>
            <p className="text-lg text-gray-600">
              Crear facturas nunca había sido tan fácil y rápido
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-600">1</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Selecciona cliente
              </h3>
              <p className="text-gray-600 text-sm">
                Elige un cliente existente o añade uno nuevo al instante
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-600">2</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Añade productos
              </h3>
              <p className="text-gray-600 text-sm">
                Agrega productos o servicios con precios e impuestos automáticos
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-600">3</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Revisa y personaliza
              </h3>
              <p className="text-gray-600 text-sm">
                Previsualiza tu factura y añade notas o términos personalizados
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-green-600">4</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Envía o descarga
              </h3>
              <p className="text-gray-600 text-sm">
                Envía por email automáticamente o descarga en PDF al instante
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Checklist */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Características incluidas
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Todo lo que necesitas para una facturación profesional
                y que cumpla con la normativa española.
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

            {/* Feature highlight placeholder */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-8">
              {/* Placeholder para destacar funcionalidad */}
              {/* Tamaño recomendado: 400x300px */}
              <div className="bg-white/70 rounded-lg h-64 flex items-center justify-center">
                <div className="text-center text-blue-400">
                  <Eye className="w-16 h-16 mx-auto mb-4 opacity-70" />
                  <p className="text-sm">Feature Preview</p>
                  <p className="text-xs mt-1">400x300px visual</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Empieza a facturar como un profesional
          </h2>
          <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto">
            Únete a miles de empresas que ya han optimizado su proceso de facturación
            y ahorran horas cada semana.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button asChild size="lg" variant="secondary" className="bg-white text-blue-600 hover:bg-gray-50">
              <Link href="/portal/register">
                Crear mi primera factura gratis
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-gray-300 text-blue-600 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all duration-300 hover:shadow-lg hover:shadow-blue-600/25 hover:scale-105">
              <Link href="/contacto">
                Ver todas las funciones
              </Link>
            </Button>
          </div>
          <p className="text-sm text-blue-200">
            30 días gratis • Configuración en 5 minutos • Soporte incluido
          </p>
        </div>
      </section>
    </div>
  );
}