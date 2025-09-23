import { Button } from '@/components/ui/button';
import { ArrowRight, CheckCircle, Zap, Shield, Users, BarChart } from 'lucide-react';
import Link from 'next/link';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';

export default function HomePage() {
  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-50 to-white dark:from-gray-900 dark:to-gray-800 pt-24 pb-32">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6 animate-fade-in-up">
              Gestiona tu negocio de forma
              <span className="text-blue-600 dark:text-blue-400"> inteligente</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 animate-fade-in-up">
              Todo lo que necesitas para administrar facturas, presupuestos y clientes en una plataforma unificada
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up">
              <Button asChild size="lg" className="text-lg px-8">
                <Link href="/portal/register">
                  Empezar gratis <ArrowRight className="ml-2" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="text-lg px-8">
                <Link href="/precios">Ver planes</Link>
              </Button>
            </div>
            <p className="mt-4 text-sm text-gray-500 dark:text-gray-400 animate-fade-in">
              Sin tarjeta de crédito • 30 días gratis • Cancela cuando quieras
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Todo lo que tu negocio necesita
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Herramientas profesionales diseñadas para simplificar tu gestión diaria
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="p-6 rounded-xl border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow"
              >
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-blue-600 dark:bg-blue-800">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <div key={index}>
                <div className="text-4xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-blue-100">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            ¿Listo para transformar tu negocio?
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
            Únete a miles de empresas que ya confían en Axiomaprint para gestionar su negocio
          </p>
          <Button asChild size="lg" className="text-lg px-8">
            <Link href="/portal/register">
              Comenzar prueba gratuita <ArrowRight className="ml-2" />
            </Link>
          </Button>
        </div>
      </section>

      <Footer />
    </>
  );
}

const features = [
  {
    icon: Zap,
    title: 'Facturación rápida',
    description: 'Crea y envía facturas profesionales en segundos con plantillas personalizables',
  },
  {
    icon: Users,
    title: 'Gestión de clientes',
    description: 'Mantén toda la información de tus clientes organizada y accesible',
  },
  {
    icon: BarChart,
    title: 'Análisis en tiempo real',
    description: 'Visualiza el estado de tu negocio con dashboards interactivos',
  },
  {
    icon: Shield,
    title: 'Seguridad garantizada',
    description: 'Tus datos están protegidos con encriptación de nivel bancario',
  },
  {
    icon: CheckCircle,
    title: 'Cumplimiento fiscal',
    description: 'Siempre al día con las regulaciones fiscales actuales',
  },
  {
    icon: Zap,
    title: 'Automatización inteligente',
    description: 'Ahorra tiempo con procesos automáticos y recordatorios',
  },
];

const stats = [
  { value: '10,000+', label: 'Empresas activas' },
  { value: '€50M+', label: 'Facturado' },
  { value: '99.9%', label: 'Uptime' },
  { value: '24/7', label: 'Soporte' },
];