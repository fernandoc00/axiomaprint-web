import { Metadata } from "next"
import Link from "next/link"
import { FileText, Plus, Mail, Download, Eye, ArrowRight, CheckCircle, Calculator, User, CreditCard, Clock, Bell } from "lucide-react"

export const metadata: Metadata = {
  title: "Tu primera factura | Documentación Axiomaprint",
  description: "Aprende a crear tu primera factura con Axiomaprint paso a paso. Guía completa con capturas y consejos.",
}

const steps = [
  {
    step: "1",
    title: "Accede a Facturas",
    description: "Desde tu dashboard, haz clic en 'Facturas' en el menú principal",
    icon: FileText,
    color: "blue"
  },
  {
    step: "2",
    title: "Nueva Factura",
    description: "Pulsa el botón 'Nueva Factura' para abrir el formulario de creación",
    icon: Plus,
    color: "green"
  },
  {
    step: "3",
    title: "Selecciona el cliente",
    description: "Elige un cliente existente o crea uno nuevo desde el mismo formulario",
    icon: User,
    color: "purple"
  },
  {
    step: "4",
    title: "Añade productos/servicios",
    description: "Agrega los elementos a facturar con cantidad, precio e impuestos",
    icon: Calculator,
    color: "orange"
  },
  {
    step: "5",
    title: "Revisa y guarda",
    description: "Verifica que toda la información sea correcta y guarda la factura",
    icon: Eye,
    color: "teal"
  },
  {
    step: "6",
    title: "Envía la factura",
    description: "Envía por email o descarga en PDF para entregar a tu cliente",
    icon: Mail,
    color: "indigo"
  }
]

const requiredFields = [
  {
    field: "Cliente",
    description: "Datos del cliente o empresa que recibirá la factura",
    required: true
  },
  {
    field: "Fecha de factura",
    description: "Fecha de emisión (por defecto la fecha actual)",
    required: true
  },
  {
    field: "Número de factura",
    description: "Se genera automáticamente siguiendo tu numeración",
    required: true
  },
  {
    field: "Productos/Servicios",
    description: "Al menos un concepto a facturar con precio",
    required: true
  },
  {
    field: "Método de pago",
    description: "Cómo quieres que te paguen (transferencia, efectivo, etc.)",
    required: false
  },
  {
    field: "Fecha de vencimiento",
    description: "Cuándo debe pagarse la factura (opcional)",
    required: false
  }
]

const tips = [
  {
    title: "Numeración automática",
    description: "Axiomaprint genera automáticamente el número de factura siguiendo la secuencia legal",
    icon: "🔢"
  },
  {
    title: "Plantillas personalizadas",
    description: "Puedes personalizar el diseño desde Configuración → Plantillas",
    icon: "🎨"
  },
  {
    title: "Envío automático",
    description: "Programa el envío automático de recordatorios de pago",
    icon: "📧"
  },
  {
    title: "Diferentes formatos",
    description: "Descarga en PDF, envía por WhatsApp o comparte por link",
    icon: "📄"
  }
]

const nextSteps = [
  {
    title: "Configurar recordatorios",
    description: "Automatiza el envío de recordatorios de pago",
    icon: Bell,
    href: "/docs/recordatorios"
  },
  {
    title: "Gestión de clientes",
    description: "Organiza y gestiona tu base de clientes",
    icon: User,
    href: "/docs/clientes"
  },
  {
    title: "Métodos de cobro",
    description: "Configura diferentes formas de pago",
    icon: CreditCard,
    href: "/docs/pagos"
  }
]

export default function PrimeraFacturaPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Header */}
      <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 to-purple-700 py-32">
        <div className="absolute inset-0 bg-grid-white/10"></div>
        <div className="relative mx-auto max-w-4xl px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center bg-blue-500/20 text-blue-100 px-4 py-2 rounded-full text-sm font-medium mb-6 border border-blue-400/20 backdrop-blur-sm">
              <FileText className="w-4 h-4 mr-2" />
              Tutorial
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl mb-6">
              Tu primera factura
            </h1>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Aprende a crear tu primera factura profesional en menos de 5 minutos con nuestro tutorial paso a paso
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/portal/register"
                className="inline-flex items-center rounded-xl bg-white px-8 py-4 text-base font-semibold text-blue-600 hover:bg-gray-50 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Crear mi primera factura
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute -top-4 -right-4 w-72 h-72 bg-blue-500/20 rounded-full opacity-60 blur-3xl"></div>
        <div className="absolute -bottom-4 -left-4 w-96 h-96 bg-purple-500/20 rounded-full opacity-40 blur-3xl"></div>
      </div>

      {/* Steps */}
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            6 pasos para crear tu factura
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Sigue esta guía paso a paso para crear tu primera factura profesional
          </p>
        </div>

        <div className="space-y-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const colorClasses = {
              blue: "bg-blue-50 text-blue-600 border-blue-200",
              green: "bg-green-50 text-green-600 border-green-200",
              purple: "bg-purple-50 text-purple-600 border-purple-200",
              orange: "bg-orange-50 text-orange-600 border-orange-200",
              teal: "bg-teal-50 text-teal-600 border-teal-200",
              indigo: "bg-indigo-50 text-indigo-600 border-indigo-200"
            };

            return (
              <div key={step.step} className="relative">
                {/* Connector line */}
                {index < steps.length - 1 && (
                  <div className="absolute left-8 top-20 w-0.5 h-16 bg-gradient-to-b from-gray-300 to-transparent"></div>
                )}

                <div className="flex items-start gap-6">
                  <div className={`flex-shrink-0 w-16 h-16 rounded-xl border-2 flex items-center justify-center ${colorClasses[step.color]}`}>
                    <Icon className="h-7 w-7" />
                  </div>

                  <div className="flex-1 bg-white rounded-2xl p-8 shadow-sm border border-gray-200 hover:shadow-lg transition-all duration-300">
                    <div className="flex items-center gap-4 mb-4">
                      <span className="text-sm font-bold text-gray-500">
                        Paso {step.step}
                      </span>
                      <div className="h-px flex-1 bg-gray-200"></div>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Required Fields */}
      <div className="bg-gray-50 py-20">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Campos necesarios para facturar
            </h2>
            <p className="text-lg text-gray-600">
              Información mínima que necesitas para crear una factura válida
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-200">
            <div className="space-y-4">
              {requiredFields.map((field, index) => (
                <div key={index} className="flex items-start gap-4 p-4 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="flex-shrink-0 mt-1">
                    {field.required ? (
                      <div className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center">
                        <span className="text-red-600 text-xs font-bold">!</span>
                      </div>
                    ) : (
                      <CheckCircle className="w-6 h-6 text-green-500" />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-gray-900">{field.field}</h3>
                      {field.required && (
                        <span className="text-xs bg-red-100 text-red-600 px-2 py-1 rounded font-medium">
                          Obligatorio
                        </span>
                      )}
                    </div>
                    <p className="text-gray-600 text-sm">{field.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Tips */}
      <div className="mx-auto max-w-4xl px-6 py-20 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Consejos para tu primera factura
          </h2>
          <p className="text-lg text-gray-600">
            Trucos y recomendaciones para sacar el máximo provecho
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {tips.map((tip, index) => (
            <div key={index} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <div className="flex items-start gap-4">
                <div className="text-3xl flex-shrink-0">
                  {tip.icon}
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 mb-2">
                    {tip.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {tip.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Next Steps */}
      <div className="bg-gray-50 py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Siguientes pasos recomendados
            </h2>
            <p className="text-lg text-gray-600">
              Una vez creada tu primera factura, continúa con estos tutoriales
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {nextSteps.map((step) => {
              const Icon = step.icon;
              return (
                <Link
                  key={step.title}
                  href={step.href}
                  className="group bg-white rounded-2xl p-8 shadow-sm border border-gray-200 hover:shadow-lg hover:border-blue-300 transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="inline-flex items-center justify-center w-14 h-14 bg-blue-50 rounded-xl mb-6 group-hover:bg-blue-100 transition-colors">
                    <Icon className="h-7 w-7 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed mb-4">
                    {step.description}
                  </p>
                  <span className="inline-flex items-center text-blue-600 font-medium text-sm group-hover:text-blue-700">
                    Leer tutorial
                    <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="bg-gray-50 py-16 border-t border-gray-200">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
            <Link
              href="/docs/configuracion"
              className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium"
            >
              ← Configuración inicial
            </Link>

            <div className="text-center">
              <Link
                href="/portal/register"
                className="inline-flex items-center rounded-lg bg-blue-600 px-8 py-4 text-white font-semibold hover:bg-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Crear mi cuenta gratis
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}