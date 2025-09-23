'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Check, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';

const PLANS = [
  {
    id: 'basic',
    name: 'Básico',
    description: 'Perfecto para pequeñas empresas',
    monthly: 29,
    yearly: 290,
    features: [
      'Hasta 100 facturas/mes',
      'Hasta 3 usuarios',
      'Dashboard básico',
      'Soporte por email',
      'API básica',
      'Plantillas estándar',
    ],
    notIncluded: [
      'Automatizaciones avanzadas',
      'Integraciones premium',
      'Soporte prioritario',
      'API ilimitada',
    ],
    popular: false,
  },
  {
    id: 'pro',
    name: 'Profesional',
    description: 'Para empresas en crecimiento',
    monthly: 79,
    yearly: 790,
    features: [
      'Hasta 1000 facturas/mes',
      'Hasta 10 usuarios',
      'Dashboard avanzado',
      'Soporte prioritario',
      'API completa',
      'Plantillas personalizables',
      'Automatizaciones básicas',
      'Integraciones populares',
      'Exportación masiva',
      'Multi-idioma',
    ],
    notIncluded: [
      'Soporte 24/7',
      'Manager dedicado',
    ],
    popular: true,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    description: 'Para grandes organizaciones',
    monthly: 199,
    yearly: 1990,
    features: [
      'Facturas ilimitadas',
      'Usuarios ilimitados',
      'Dashboard personalizable',
      'Soporte 24/7',
      'API ilimitada',
      'Plantillas ilimitadas',
      'Automatizaciones avanzadas',
      'Todas las integraciones',
      'Manager de cuenta dedicado',
      'Formación personalizada',
      'SLA garantizado',
      'Backup prioritario',
    ],
    notIncluded: [],
    popular: false,
  },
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
          email: '', // Will be collected in Stripe Checkout
          tenantName: '', // Will be collected after payment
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
    <>
      <Navbar />

      <section className="pt-24 pb-20 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Planes que crecen con tu negocio
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Sin costes ocultos. Cancela cuando quieras. 30 días de prueba gratis en todos los planes.
            </p>
          </div>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center mb-12">
            <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-1 inline-flex">
              <button
                onClick={() => setBillingCycle('monthly')}
                className={cn(
                  'px-6 py-2 rounded-md text-sm font-medium transition-all',
                  billingCycle === 'monthly'
                    ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                )}
              >
                Mensual
              </button>
              <button
                onClick={() => setBillingCycle('yearly')}
                className={cn(
                  'px-6 py-2 rounded-md text-sm font-medium transition-all',
                  billingCycle === 'yearly'
                    ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                )}
              >
                Anual
                <span className="ml-2 text-xs text-green-600 dark:text-green-400">-20%</span>
              </button>
            </div>
          </div>

          {/* Pricing Cards */}
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {PLANS.map((plan) => (
              <div
                key={plan.id}
                className={cn(
                  'relative rounded-2xl border bg-white dark:bg-gray-800 p-8 shadow-sm transition-all hover:shadow-lg',
                  plan.popular
                    ? 'border-blue-600 dark:border-blue-400 scale-105'
                    : 'border-gray-200 dark:border-gray-700'
                )}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-0 right-0 mx-auto w-fit">
                    <span className="bg-gradient-to-r from-blue-600 to-blue-500 text-white text-sm font-medium px-4 py-1 rounded-full">
                      Más popular
                    </span>
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">{plan.description}</p>
                </div>

                <div className="mb-6">
                  <div className="flex items-baseline">
                    <span className="text-5xl font-bold text-gray-900 dark:text-white">
                      €{billingCycle === 'monthly' ? plan.monthly : Math.floor(plan.yearly / 12)}
                    </span>
                    <span className="ml-2 text-gray-600 dark:text-gray-400">/mes</span>
                  </div>
                  {billingCycle === 'yearly' && (
                    <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                      Facturado anualmente: €{plan.yearly}
                    </p>
                  )}
                </div>

                <Button
                  className="w-full mb-6"
                  variant={plan.popular ? 'default' : 'outline'}
                  size="lg"
                  onClick={() => handleCheckout(plan.id)}
                >
                  Empezar prueba gratis
                </Button>

                <div className="space-y-3">
                  <p className="text-sm font-medium text-gray-900 dark:text-white mb-3">
                    Incluye:
                  </p>
                  {plan.features.map((feature, index) => (
                    <div key={index} className="flex items-start">
                      <Check className="w-5 h-5 text-green-500 mt-0.5 mr-3 flex-shrink-0" />
                      <span className="text-sm text-gray-600 dark:text-gray-300">{feature}</span>
                    </div>
                  ))}
                  {plan.notIncluded.map((feature, index) => (
                    <div key={index} className="flex items-start opacity-50">
                      <X className="w-5 h-5 text-gray-400 mt-0.5 mr-3 flex-shrink-0" />
                      <span className="text-sm text-gray-500 dark:text-gray-400 line-through">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* FAQ or Additional Info */}
          <div className="mt-16 text-center">
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              ¿Necesitas un plan personalizado?
            </p>
            <Button variant="outline" size="lg" asChild>
              <a href="/contacto">Contactar con ventas</a>
            </Button>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-12 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            <img src="/trust-badge-1.svg" alt="ISO 27001" className="h-12" />
            <img src="/trust-badge-2.svg" alt="GDPR" className="h-12" />
            <img src="/trust-badge-3.svg" alt="SSL" className="h-12" />
            <img src="/trust-badge-4.svg" alt="PCI DSS" className="h-12" />
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}