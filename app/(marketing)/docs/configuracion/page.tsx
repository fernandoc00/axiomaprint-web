import { Metadata } from "next"
import Link from "next/link"
import { Settings, Building, CreditCard, Mail, Bell, Palette, Shield, ArrowRight, CheckCircle, Users, Globe, Database } from "lucide-react"

export const metadata: Metadata = {
  title: "Configuración inicial | Documentación Axiomaprint",
  description: "Aprende a configurar tu cuenta de Axiomaprint paso a paso. Datos de empresa, plantillas, usuarios y preferencias.",
}

const configSections = [
  {
    id: "empresa",
    title: "Datos de empresa",
    icon: Building,
    description: "Configura la información básica de tu negocio",
    color: "blue",
    steps: [
      "Nombre de la empresa y CIF/NIF",
      "Dirección fiscal completa",
      "Información de contacto",
      "Logotipo de empresa",
      "Configuración de idioma y moneda"
    ]
  },
  {
    id: "plantillas",
    title: "Plantillas de documentos",
    icon: Palette,
    description: "Personaliza el diseño de tus facturas y presupuestos",
    color: "green",
    steps: [
      "Seleccionar plantilla base",
      "Personalizar colores corporativos",
      "Añadir logotipo y elementos de marca",
      "Configurar campos personalizados",
      "Vista previa y ajustes finales"
    ]
  },
  {
    id: "usuarios",
    title: "Gestión de usuarios",
    icon: Users,
    description: "Añade y configura los usuarios de tu equipo",
    color: "purple",
    steps: [
      "Invitar usuarios por email",
      "Asignar roles y permisos",
      "Configurar acceso por módulos",
      "Establecer límites de facturación",
      "Activar notificaciones por usuario"
    ]
  },
  {
    id: "integraciones",
    title: "Integraciones",
    icon: Database,
    description: "Conecta con tus herramientas favoritas",
    color: "orange",
    steps: [
      "Conectar con tu banco",
      "Integrar tienda online",
      "Sincronizar con CRM",
      "Configurar contabilidad",
      "Activar notificaciones automáticas"
    ]
  }
]

const quickSettings = [
  {
    title: "Configuración de pagos",
    description: "Conecta Stripe para cobros automáticos",
    icon: CreditCard,
    href: "#pagos"
  },
  {
    title: "Notificaciones por email",
    description: "Personaliza qué avisos quieres recibir",
    icon: Mail,
    href: "#notificaciones"
  },
  {
    title: "Configuración de seguridad",
    description: "Activa 2FA y configura copias de seguridad",
    icon: Shield,
    href: "#seguridad"
  },
  {
    title: "Configuración regional",
    description: "Idioma, moneda y formato de fechas",
    icon: Globe,
    href: "#regional"
  }
]

const tips = [
  {
    tip: "Configura tu logotipo desde el primer día para dar una imagen profesional",
    icon: "💡"
  },
  {
    tip: "Activa las notificaciones de pago para estar al día con tus cobros",
    icon: "🔔"
  },
  {
    tip: "Invita a tu equipo desde el inicio para colaborar eficientemente",
    icon: "👥"
  },
  {
    tip: "Conecta tu banco para automatizar la conciliación de pagos",
    icon: "🏦"
  }
]

export default function ConfiguracionPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Header */}
      <div className="relative overflow-hidden bg-gradient-to-r from-green-600 to-teal-700 py-32">
        <div className="absolute inset-0 bg-grid-white/10"></div>
        <div className="relative mx-auto max-w-4xl px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center bg-green-500/20 text-green-100 px-4 py-2 rounded-full text-sm font-medium mb-6 border border-green-400/20 backdrop-blur-sm">
              <Settings className="w-4 h-4 mr-2" />
              Configuración
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl mb-6">
              Configuración inicial
            </h1>
            <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
              Configura tu cuenta paso a paso para aprovechar al máximo todas las funcionalidades de Axiomaprint
            </p>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute -top-4 -right-4 w-72 h-72 bg-green-500/20 rounded-full opacity-60 blur-3xl"></div>
        <div className="absolute -bottom-4 -left-4 w-96 h-96 bg-teal-500/20 rounded-full opacity-40 blur-3xl"></div>
      </div>

      {/* Configuration Sections */}
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Áreas principales de configuración
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Te guiamos a través de cada sección para que tengas todo configurado perfectamente
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {configSections.map((section) => {
            const Icon = section.icon;
            const colorClasses = {
              blue: "bg-blue-50 text-blue-600 group-hover:bg-blue-100",
              green: "bg-green-50 text-green-600 group-hover:bg-green-100",
              purple: "bg-purple-50 text-purple-600 group-hover:bg-purple-100",
              orange: "bg-orange-50 text-orange-600 group-hover:bg-orange-100"
            };

            return (
              <div key={section.id} className="group bg-white rounded-2xl p-8 shadow-sm border border-gray-200 hover:shadow-lg hover:border-green-300 transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-center gap-4 mb-6">
                  <div className={`flex h-14 w-14 items-center justify-center rounded-xl transition-colors ${colorClasses[section.color]}`}>
                    <Icon className="h-7 w-7" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-green-600 transition-colors">
                      {section.title}
                    </h3>
                    <p className="text-gray-600 text-sm">
                      {section.description}
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  {section.steps.map((step, index) => (
                    <div key={index} className="flex items-center p-3 rounded-lg hover:bg-gray-50 transition-colors">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                      <span className="text-gray-700 text-sm">{step}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 pt-4 border-t border-gray-200">
                  <button className="inline-flex items-center text-green-600 hover:text-green-700 font-medium text-sm">
                    Configurar ahora
                    <ArrowRight className="ml-1 h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quick Settings */}
      <div className="bg-gray-50 py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Configuraciones rápidas
            </h2>
            <p className="text-lg text-gray-600">
              Ajustes importantes que puedes configurar en pocos clics
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {quickSettings.map((setting) => {
              const Icon = setting.icon;
              return (
                <Link
                  key={setting.title}
                  href={setting.href}
                  className="group bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-lg hover:border-green-300 transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-green-50 rounded-lg mb-4 group-hover:bg-green-100 transition-colors">
                    <Icon className="h-6 w-6 text-green-600" />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2 group-hover:text-green-600 transition-colors">
                    {setting.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {setting.description}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* Tips */}
      <div className="mx-auto max-w-4xl px-6 py-20 lg:px-8">
        <div className="bg-white rounded-3xl p-12 shadow-lg border border-gray-200">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Consejos para una configuración perfecta
            </h2>
            <p className="text-lg text-gray-600">
              Recomendaciones de nuestro equipo para sacar el máximo provecho
            </p>
          </div>

          <div className="space-y-6">
            {tips.map((tip, index) => (
              <div key={index} className="flex items-start p-6 rounded-xl bg-gradient-to-r from-green-50 to-teal-50 border border-green-200">
                <div className="text-2xl mr-4 flex-shrink-0">
                  {tip.icon}
                </div>
                <div className="flex-1">
                  <p className="text-gray-700 font-medium leading-relaxed">
                    {tip.tip}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/portal/register"
              className="inline-flex items-center rounded-xl bg-green-600 px-8 py-4 text-base font-semibold text-white hover:bg-green-700 transition-all duration-300 shadow-lg hover:shadow-xl"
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
              href="/docs/guia-inicio"
              className="inline-flex items-center text-green-600 hover:text-green-700 font-medium"
            >
              ← Guía de inicio rápido
            </Link>

            <div className="text-center">
              <p className="text-gray-600 mb-2">Siguiente paso recomendado:</p>
              <Link
                href="/docs/primera-factura"
                className="inline-flex items-center rounded-lg bg-green-600 px-6 py-3 text-white font-medium hover:bg-green-700 transition-colors"
              >
                Tu primera factura
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}