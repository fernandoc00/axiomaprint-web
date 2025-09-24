import { Metadata } from "next"
import Link from "next/link"
import { CheckCircle, ArrowRight, PlayCircle, Clock, Users, Zap, FileText, Settings, Mail } from "lucide-react"

export const metadata: Metadata = {
  title: "Guía de inicio rápido | Documentación Axiomaprint",
  description: "Comienza a usar Axiomaprint en pocos minutos. Guía paso a paso para configurar tu cuenta y crear tu primera factura.",
}

const quickSteps = [
  {
    step: "1",
    title: "Crea tu cuenta",
    description: "Regístrate gratis y accede a tu dashboard en segundos",
    icon: Users,
    color: "blue"
  },
  {
    step: "2",
    title: "Configura tu empresa",
    description: "Añade los datos de tu empresa y personaliza tu configuración",
    icon: Settings,
    color: "green"
  },
  {
    step: "3",
    title: "Crea tu primera factura",
    description: "Utiliza nuestro asistente para generar tu primera factura",
    icon: FileText,
    color: "purple"
  }
]

const features = [
  {
    title: "Configuración en 5 minutos",
    description: "Nuestro proceso de onboarding te guía paso a paso",
    icon: Clock
  },
  {
    title: "Sin conocimientos técnicos",
    description: "Interfaz intuitiva pensada para cualquier usuario",
    icon: Zap
  },
  {
    title: "Soporte incluido",
    description: "Nuestro equipo te ayuda durante todo el proceso",
    icon: Mail
  }
]

const checklist = [
  "Crear cuenta gratuita de 30 días",
  "Verificar email de confirmación",
  "Completar datos de tu empresa",
  "Configurar método de pago (opcional)",
  "Añadir tu primer cliente",
  "Crear tu primera factura",
  "Configurar plantilla personalizada",
  "Activar notificaciones por email"
]

export default function GuiaInicioPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Header */}
      <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 to-indigo-700 py-32">
        <div className="absolute inset-0 bg-grid-white/10"></div>
        <div className="relative mx-auto max-w-4xl px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center bg-blue-500/20 text-blue-100 px-4 py-2 rounded-full text-sm font-medium mb-6 border border-blue-400/20 backdrop-blur-sm">
              <PlayCircle className="w-4 h-4 mr-2" />
              Primeros pasos
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl mb-6">
              Guía de inicio rápido
            </h1>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Todo lo que necesitas para empezar con Axiomaprint y crear tu primera factura en menos de 10 minutos
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/portal/register"
                className="inline-flex items-center rounded-xl bg-white px-8 py-4 text-base font-semibold text-blue-600 hover:bg-gray-50 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Empezar ahora gratis
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link
                href="/docs"
                className="inline-flex items-center rounded-xl border-2 border-white px-8 py-4 text-base font-semibold text-white hover:bg-white hover:text-blue-600 transition-all duration-300"
              >
                Ver toda la documentación
              </Link>
            </div>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute -top-4 -right-4 w-72 h-72 bg-blue-500/20 rounded-full opacity-60 blur-3xl"></div>
        <div className="absolute -bottom-4 -left-4 w-96 h-96 bg-indigo-500/20 rounded-full opacity-40 blur-3xl"></div>
      </div>

      {/* Quick Steps */}
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            3 pasos para empezar
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            El proceso más rápido para tener tu sistema de facturación funcionando
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {quickSteps.map((step, index) => {
            const Icon = step.icon;
            const colorClasses = {
              blue: "bg-blue-50 text-blue-600 border-blue-200",
              green: "bg-green-50 text-green-600 border-green-200",
              purple: "bg-purple-50 text-purple-600 border-purple-200"
            };

            return (
              <div key={step.step} className="relative">
                {/* Connector line */}
                {index < quickSteps.length - 1 && (
                  <div className="hidden md:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-gray-300 to-transparent transform translate-x-4"></div>
                )}

                <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-xl mb-6 border-2 ${colorClasses[step.color]}`}>
                    <Icon className="h-8 w-8" />
                  </div>
                  <div className="text-sm font-semibold text-gray-500 mb-2">
                    Paso {step.step}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-gray-600">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Features */}
      <div className="bg-gray-50 py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              ¿Por qué Axiomaprint es tan fácil de usar?
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div key={feature.title} className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-xl mb-6">
                    <Icon className="h-8 w-8 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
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
      </div>

      {/* Checklist */}
      <div className="mx-auto max-w-4xl px-6 py-20 lg:px-8">
        <div className="bg-white rounded-3xl p-12 shadow-lg border border-gray-200">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Checklist de configuración inicial
            </h2>
            <p className="text-lg text-gray-600">
              Sigue estos pasos para tener tu cuenta completamente configurada
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {checklist.map((item, index) => (
              <div key={index} className="flex items-center p-4 rounded-lg hover:bg-gray-50 transition-colors">
                <CheckCircle className="w-6 h-6 text-green-500 mr-4 flex-shrink-0" />
                <span className="text-gray-700 font-medium">{item}</span>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/portal/register"
              className="inline-flex items-center rounded-xl bg-blue-600 px-8 py-4 text-base font-semibold text-white hover:bg-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Empezar configuración
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="bg-gray-50 py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
            <Link
              href="/docs"
              className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium"
            >
              ← Volver a documentación
            </Link>

            <div className="text-center">
              <p className="text-gray-600 mb-2">Siguiente paso recomendado:</p>
              <Link
                href="/docs/configuracion"
                className="inline-flex items-center rounded-lg bg-blue-600 px-6 py-3 text-white font-medium hover:bg-blue-700 transition-colors"
              >
                Configuración inicial
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}