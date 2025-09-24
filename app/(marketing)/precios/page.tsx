'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Check, ArrowRight, HelpCircle, Mail, Phone } from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';

const PLANS = [
  {
    id: 'autonomos',
    name: 'Autónomos',
    description: 'Facilita la gestión de tus facturas con clientes y proveedores',
    originalPrice: 25.90,
    discountedPrice: 12.95,
    yearlyOriginal: 310.80,
    yearlyDiscounted: 155.40,
    features: [
      '1 usuario',
      '100 facturas/año',
      '500 gastos/año',
      'Soporte de email y chat',
      'Directorio de clientes y proveedores',
      'Catálogo de 50 productos',
      'Cumple Verifactu',
      'Albaranes',
      'Escaneo inteligente de gastos',
      'Conciliación bancaria',
      'Informes financieros',
      'Roles de usuario predefinidos',
    ],
    notIncluded: [
      'Múltiples usuarios',
      'Usuarios ilimitados',
      'Integraciones avanzadas'
    ],
    popular: false,
    cta: 'Empieza ahora'
  },
  {
    id: 'empresas',
    name: 'Empresas',
    description: 'Mejora la administración de tus finanzas con tecnología avanzada e IA',
    originalPrice: 59.90,
    discountedPrice: 29.95,
    yearlyOriginal: 718.80,
    yearlyDiscounted: 359.40,
    features: [
      '5 usuarios',
      '2.400 facturas/año',
      '2.000 gastos/año',
      'Soporte email, chat y videollamada',
      'Directorio de clientes y proveedores',
      'Catálogo de 500 productos',
      'Cumple Verifactu',
      'Albaranes',
      '200 escaneos/mes',
      'Conciliación bancaria',
      'Informes financieros',
      'Roles de usuario predefinidos',
      'Roles personalizables',
    ],
    notIncluded: [
      'Usuarios ilimitados',
      'Soporte 24/7'
    ],
    popular: true,
    cta: 'Empieza ahora'
  },
  {
    id: 'corporativo',
    name: 'Corporativo',
    description: 'Automatiza el control de tu facturación para mayor eficiencia',
    originalPrice: 109.90,
    discountedPrice: 54.95,
    yearlyOriginal: 1318.80,
    yearlyDiscounted: 659.40,
    features: [
      '15 usuarios',
      'Facturas ilimitadas',
      'Gastos ilimitados',
      'Soporte email, chat y videollamada',
      'Directorio de clientes y proveedores',
      'Catálogo de productos ilimitados',
      'Cumple Verifactu',
      'Albaranes',
      'Escaneos ilimitados',
      'Conciliación bancaria',
      'Informes personalizables',
      'Roles de usuario predefinidos',
      'Roles personalizables',
      'Integraciones avanzadas',
      'API completa',
      'Soporte 24/7'
    ],
    notIncluded: [],
    popular: false,
    cta: 'Empieza ahora'
  },
];

const faqs = [
  {
    question: "¿Cuánto tiempo tengo de prueba gratuita?",
    answer: "Ofrecemos 30 días completamente gratis sin necesidad de tarjeta de crédito. Puedes cancelar en cualquier momento."
  },
  {
    question: "¿Puedo cambiar de plan en cualquier momento?",
    answer: "Sí, puedes actualizar o cambiar tu plan en cualquier momento desde tu panel de control. Los cambios se aplican inmediatamente."
  },
  {
    question: "¿Los precios incluyen IVA?",
    answer: "Los precios mostrados no incluyen IVA. Para empresas españolas se aplicará el 21% de IVA según la legislación vigente."
  },
  {
    question: "¿Qué métodos de pago aceptan?",
    answer: "Aceptamos tarjetas de crédito/débito y transferencias bancarias a través de Stripe. Todos los pagos son 100% seguros."
  },
  {
    question: "¿Puedo cancelar mi suscripción cuando quiera?",
    answer: "Por supuesto. No hay permanencia. Puedes cancelar desde tu cuenta y seguirás teniendo acceso hasta el final del período pagado."
  },
  {
    question: "¿Las facturas cumplen con la normativa española?",
    answer: "Absolutamente. Todas nuestras plantillas cumplen con los requisitos legales y fiscales vigentes, incluyendo Verifactu."
  }
];

export default function PricingPage() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

  const handleCheckout = async (planId: string) => {
    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          planId: `${planId}_${billingCycle}`,
          email: '',
          tenantName: '',
        }),
      });

      const data = await response.json();
      if (data.url) {
        window.location.href = data.url;
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Promotional Banner */}
      <section className="bg-gradient-to-r from-green-600 to-emerald-600 py-3">
        <div className="container mx-auto px-4 text-center">
          <p className="text-white font-medium">
            Empieza hoy y disfruta de un 50% de descuento el primer mes
            <Link href="#planes" className="ml-2 underline hover:no-underline">
              Ver planes
            </Link>
          </p>
        </div>
      </section>

      {/* Header */}
      <section className="pt-20 pb-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="mb-6">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Planes y precios
              </h1>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              Precios claros, sin sorpresas
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Empieza <strong>gratis</strong> durante 30 días, sin tarjeta ni compromiso.
              Y si te gusta, elige un plan al 50%
            </p>
          </div>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center mb-16">
            <div className="bg-gray-100 rounded-lg p-1 inline-flex">
              <button
                onClick={() => setBillingCycle('monthly')}
                className={cn(
                  'px-6 py-3 rounded-md text-sm font-medium transition-all',
                  billingCycle === 'monthly'
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                )}
              >
                Mensual
              </button>
              <button
                onClick={() => setBillingCycle('yearly')}
                className={cn(
                  'px-6 py-3 rounded-md text-sm font-medium transition-all',
                  billingCycle === 'yearly'
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                )}
              >
                Anual
                <span className="ml-2 text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">-15%</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section id="planes" className="pb-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {PLANS.map((plan) => (
              <div
                key={plan.id}
                className={cn(
                  'relative rounded-2xl border bg-white shadow-lg hover:shadow-xl transition-all',
                  plan.popular
                    ? 'border-blue-600 transform scale-105 ring-2 ring-blue-100'
                    : 'border-gray-200'
                )}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-0 right-0 mx-auto w-fit">
                    <span className="bg-blue-600 text-white text-sm font-bold px-6 py-2 rounded-full shadow-lg">
                      MÁS POPULAR
                    </span>
                  </div>
                )}

                <div className="p-8">
                  {/* Price */}
                  <div className="text-center mb-8">
                    <div className="flex items-center justify-center mb-4">
                      <div className="text-right mr-2">
                        <div className="text-3xl font-bold text-gray-900">
                          €{billingCycle === 'monthly' ? plan.discountedPrice : Math.round(plan.yearlyDiscounted / 12)}
                        </div>
                        <div className="text-sm text-gray-500">/Mes</div>
                      </div>
                      <div className="text-left ml-2">
                        <div className="text-2xl text-gray-400 line-through">
                          €{billingCycle === 'monthly' ? plan.originalPrice : Math.round(plan.yearlyOriginal / 12)}
                        </div>
                        <div className="text-xs text-green-600 font-bold">
                          50% de descuento el primer mes
                        </div>
                      </div>
                    </div>

                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {plan.name}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {plan.description}
                    </p>
                  </div>

                  {/* Features */}
                  <div className="space-y-3 mb-8">
                    {plan.features.map((feature, index) => (
                      <div key={index} className="flex items-start">
                        <Check className="w-5 h-5 text-green-500 mt-0.5 mr-3 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <Button
                    className={cn(
                      "w-full text-lg py-6",
                      plan.popular
                        ? "bg-blue-600 hover:bg-blue-700 text-white"
                        : "bg-gray-900 hover:bg-gray-800 text-white"
                    )}
                    onClick={() => handleCheckout(plan.id)}
                  >
                    {plan.cta}
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {/* Additional Info */}
          <div className="text-center mt-12">
            <p className="text-gray-600 mb-8">
              Impuestos no incluidos en los precios
            </p>
            <Link
              href="/funciones"
              className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium"
            >
              Compara todas las funcionalidades
              <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-16">
              Preguntas frecuentes
            </h2>

            <div className="grid md:grid-cols-2 gap-8">
              {faqs.map((faq, index) => (
                <div key={index} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                  <div className="flex items-start">
                    <HelpCircle className="w-5 h-5 text-blue-600 mt-1 mr-3 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-3 text-lg">
                        {faq.question}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Support */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                ¿Cómo podemos ayudarte?
              </h2>
              <p className="text-lg text-gray-600">
                Nuestro equipo de expertos está a tu disposición para lo que necesites.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Email Contact */}
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-8 text-center">
                <Mail className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  Contacta por email
                </h3>
                <p className="text-gray-600 mb-6">
                  Solicita información específica y resuelve cualquier duda sobre Axiomaprint.
                </p>
                <Button asChild className="bg-blue-600 hover:bg-blue-700">
                  <Link href="/contacto">
                    Escríbenos
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
              </div>

              {/* Phone Contact */}
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-8 text-center">
                <Phone className="w-12 h-12 text-green-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  Llámanos directamente
                </h3>
                <p className="text-gray-600 mb-6">
                  Habla directamente con nuestro equipo técnico y comercial.
                </p>
                <div className="space-y-2">
                  <p className="text-2xl font-bold text-gray-900">+34 900 123 456</p>
                  <p className="text-sm text-gray-600">Lunes a Viernes 9:00 - 18:00</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            ¿Listo para empezar?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Únete a más de 10.000 empresas que ya confían en Axiomaprint
            para gestionar su facturación y contabilidad.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              variant="secondary"
              className="bg-white text-blue-600 hover:bg-gray-50 text-lg px-8 py-4"
            >
              <Link href="/portal/register">
                Empezar gratis 30 días
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-gray-300 text-blue-600 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all duration-300 hover:shadow-lg hover:shadow-blue-600/25 hover:scale-105 text-lg px-8 py-4"
            >
              <Link href="/contacto">
                Hablar con ventas
              </Link>
            </Button>
          </div>

          <div className="flex flex-wrap justify-center gap-8 mt-8 text-sm text-blue-200">
            <div className="flex items-center">
              <Check className="w-4 h-4 mr-2" />
              30 días gratis sin tarjeta
            </div>
            <div className="flex items-center">
              <Check className="w-4 h-4 mr-2" />
              Configuración gratuita
            </div>
            <div className="flex items-center">
              <Check className="w-4 h-4 mr-2" />
              Soporte incluido
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}