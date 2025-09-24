import { Button } from '@/components/ui/button';
import {
  ArrowRight,
  CheckCircle,
  FileText,
  Calculator,
  Package,
  Users,
  BarChart,
  Zap,
  CreditCard,
  Settings
} from 'lucide-react';
import Link from 'next/link';

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-50 to-white dark:from-gray-900 dark:to-gray-800 pt-32 pb-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Content */}
            <div className="max-w-xl">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
                Sistema de gestión empresarial para
                <span className="text-blue-600 dark:text-blue-400"> autónomos y empresas</span>
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
                Simplifica tu facturación, presupuestos, contabilidad e inventario. Todo lo que necesitas para gestionar tu negocio en una sola plataforma.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <Button asChild size="lg" className="text-lg px-8 bg-blue-600 hover:bg-blue-700">
                  <Link href="/portal/register">
                    Probar gratis <ArrowRight className="ml-2" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="text-lg px-8 border-blue-600 text-blue-600 hover:bg-blue-50 dark:border-blue-400 dark:text-blue-400">
                  <Link href="/contacto">Ver demo</Link>
                </Button>
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-4">
                <CheckCircle className="w-4 h-4 text-green-500" />
                Gratis 30 días
                <CheckCircle className="w-4 h-4 text-green-500" />
                Sin permanencia
                <CheckCircle className="w-4 h-4 text-green-500" />
                Soporte incluido
              </p>
            </div>

            {/* Right Column - Dashboard Preview */}
            <div className="relative">
              {/* Placeholder para screenshot del dashboard */}
              {/* Tamaño recomendado: 600x400px */}
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-2xl p-4 border border-gray-200 dark:border-gray-700">
                <div className="bg-gray-100 dark:bg-gray-900 rounded-md h-80 flex items-center justify-center">
                  <div className="text-center text-gray-400">
                    <BarChart className="w-16 h-16 mx-auto mb-4 opacity-50" />
                    <p className="text-sm">Dashboard Preview</p>
                    <p className="text-xs mt-1">600x400px screenshot</p>
                  </div>
                </div>
              </div>
              {/* Elementos decorativos */}
              <div className="absolute -top-4 -right-4 w-72 h-72 bg-blue-100 dark:bg-blue-900/20 rounded-full opacity-20 -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Todas las herramientas que necesitas
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Una solución completa para gestionar todos los aspectos de tu negocio desde una sola plataforma
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-xl border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all duration-300 hover:border-blue-300 dark:hover:border-blue-600">
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mb-4">
                <FileText className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Facturación
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Crea facturas profesionales en segundos. Envío automático y seguimiento de pagos.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all duration-300 hover:border-blue-300 dark:hover:border-blue-600">
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center mb-4">
                <Calculator className="w-6 h-6 text-green-600 dark:text-green-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Presupuestos
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Elabora presupuestos detallados y conviértelos en facturas con un clic.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all duration-300 hover:border-blue-300 dark:hover:border-blue-600">
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center mb-4">
                <BarChart className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Contabilidad
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Control total de ingresos y gastos. Informes financieros automáticos.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all duration-300 hover:border-blue-300 dark:hover:border-blue-600">
              <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900 rounded-lg flex items-center justify-center mb-4">
                <Package className="w-6 h-6 text-orange-600 dark:text-orange-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Inventario
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Gestiona tu stock en tiempo real. Alertas automáticas de reposición.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all duration-300 hover:border-blue-300 dark:hover:border-blue-600">
              <div className="w-12 h-12 bg-pink-100 dark:bg-pink-900 rounded-lg flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-pink-600 dark:text-pink-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Clientes
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Base de datos completa con historial de transacciones y comunicaciones.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all duration-300 hover:border-blue-300 dark:hover:border-blue-600">
              <div className="w-12 h-12 bg-cyan-100 dark:bg-cyan-900 rounded-lg flex items-center justify-center mb-4">
                <BarChart className="w-6 h-6 text-cyan-600 dark:text-cyan-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Informes
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Dashboards interactivos con métricas clave de tu negocio en tiempo real.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all duration-300 hover:border-blue-300 dark:hover:border-blue-600">
              <div className="w-12 h-12 bg-yellow-100 dark:bg-yellow-900 rounded-lg flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Automatización
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Recordatorios automáticos, facturación recurrente y procesos optimizados.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all duration-300 hover:border-blue-300 dark:hover:border-blue-600">
              <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900 rounded-lg flex items-center justify-center mb-4">
                <Settings className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Integraciones
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Conecta con tus herramientas favoritas: bancos, CRM, tiendas online y más.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted by Section */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-lg font-semibold text-gray-600 dark:text-gray-400 mb-8">
              Más de 5.000 empresas confían en Axiomaprint
            </h3>
            {/* Placeholder para logotipos de clientes */}
            {/* Tamaño recomendado por logo: 120x60px */}
            <div className="flex flex-wrap items-center justify-center gap-8 opacity-60">
              <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
                <div className="w-24 h-12 bg-gray-200 dark:bg-gray-600 rounded flex items-center justify-center">
                  <span className="text-xs text-gray-400">Logo</span>
                </div>
              </div>
              <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
                <div className="w-24 h-12 bg-gray-200 dark:bg-gray-600 rounded flex items-center justify-center">
                  <span className="text-xs text-gray-400">Logo</span>
                </div>
              </div>
              <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
                <div className="w-24 h-12 bg-gray-200 dark:bg-gray-600 rounded flex items-center justify-center">
                  <span className="text-xs text-gray-400">Logo</span>
                </div>
              </div>
              <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
                <div className="w-24 h-12 bg-gray-200 dark:bg-gray-600 rounded flex items-center justify-center">
                  <span className="text-xs text-gray-400">Logo</span>
                </div>
              </div>
              <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
                <div className="w-24 h-12 bg-gray-200 dark:bg-gray-600 rounded flex items-center justify-center">
                  <span className="text-xs text-gray-400">Logo</span>
                </div>
              </div>
              <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
                <div className="w-24 h-12 bg-gray-200 dark:bg-gray-600 rounded flex items-center justify-center">
                  <span className="text-xs text-gray-400">Logo</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-blue-600 dark:bg-blue-800">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-white mb-2">5.000+</div>
              <div className="text-blue-100">Empresas activas</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-white mb-2">€25M+</div>
              <div className="text-blue-100">Facturado anualmente</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-white mb-2">99.9%</div>
              <div className="text-blue-100">Tiempo de actividad</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-white mb-2">24/7</div>
              <div className="text-blue-100">Soporte técnico</div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-white dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Sin permanencia
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Cancela cuando quieras, sin penalizaciones ni compromisos a largo plazo.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <CreditCard className="w-8 h-8 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                30 días gratis
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Prueba todas las funcionalidades sin coste durante un mes completo.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-purple-600 dark:text-purple-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Soporte incluido
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Asistencia técnica especializada incluida en todos nuestros planes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-700 dark:from-blue-800 dark:to-blue-900">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Empieza a gestionar tu negocio hoy mismo
          </h2>
          <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto">
            Únete a más de 5.000 empresas que ya utilizan Axiomaprint para simplificar su gestión diaria
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
            <Button asChild size="lg" className="text-lg px-8 bg-white/95 text-blue-600 hover:bg-white hover:scale-105 border-2 border-white/30 shadow-xl hover:shadow-2xl transition-all font-semibold">
              <Link href="/portal/register">
                Probar gratis 30 días <ArrowRight className="ml-2" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="text-lg px-8 border-gray-300 text-blue-600 hover:bg-blue-600 hover:text-white">
              <Link href="/contacto">
                Solicitar demo
              </Link>
            </Button>
          </div>
          <p className="text-sm text-blue-100">
            No necesitas tarjeta de crédito • Configuración en 5 minutos • Soporte gratuito
          </p>
        </div>
      </section>
    </>
  );
}