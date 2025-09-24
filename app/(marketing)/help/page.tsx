import { Metadata } from "next"
import Link from "next/link"
import { Search, HelpCircle, Book, MessageCircle, Mail, Phone, ChevronRight, FileQuestion, CheckCircle, Clock, Shield, Star } from "lucide-react"

export const metadata: Metadata = {
  title: "Centro de Ayuda | Axiomaprint",
  description: "Encuentra respuestas a tus preguntas y obtén soporte para usar Axiomaprint.",
}

const faqs = [
  {
    category: "General",
    questions: [
      {
        q: "¿Qué es Axiomaprint?",
        a: "Axiomaprint es una plataforma integral de gestión para imprentas que incluye facturación, presupuestos, gestión de clientes, inventario y análisis."
      },
      {
        q: "¿Cómo funciona el período de prueba?",
        a: "Ofrecemos 14 días de prueba gratuita con acceso completo a todas las funciones. No se requiere tarjeta de crédito."
      },
      {
        q: "¿Puedo cambiar de plan en cualquier momento?",
        a: "Sí, puedes actualizar o cambiar tu plan en cualquier momento desde tu panel de control."
      }
    ]
  },
  {
    category: "Facturación",
    questions: [
      {
        q: "¿Cómo creo mi primera factura?",
        a: "Ve a Facturas > Nueva Factura, selecciona el cliente, añade los productos/servicios y guarda. La factura se generará automáticamente."
      },
      {
        q: "¿Puedo personalizar las plantillas de factura?",
        a: "Sí, puedes personalizar completamente las plantillas desde Configuración > Plantillas."
      },
      {
        q: "¿Cómo envío facturas por email?",
        a: "Desde la vista de factura, haz clic en 'Enviar por email'. El cliente recibirá un PDF profesional."
      }
    ]
  },
  {
    category: "Pagos",
    questions: [
      {
        q: "¿Qué métodos de pago aceptan?",
        a: "Aceptamos tarjetas de crédito/débito y transferencias bancarias a través de Stripe."
      },
      {
        q: "¿Cuándo se cobra mi suscripción?",
        a: "Las suscripciones se cobran mensual o anualmente según el plan elegido, siempre el mismo día del mes."
      },
      {
        q: "¿Puedo cancelar en cualquier momento?",
        a: "Sí, puedes cancelar tu suscripción cuando quieras. Mantendrás acceso hasta el final del período pagado."
      }
    ]
  },
  {
    category: "Seguridad",
    questions: [
      {
        q: "¿Mis datos están seguros?",
        a: "Utilizamos encriptación de grado bancario y cumplimos con GDPR. Tus datos están completamente protegidos."
      },
      {
        q: "¿Hacen copias de seguridad?",
        a: "Realizamos copias de seguridad automáticas diarias con redundancia en múltiples ubicaciones."
      },
      {
        q: "¿Puedo exportar mis datos?",
        a: "Sí, puedes exportar todos tus datos en formatos estándar (Excel, CSV, PDF) en cualquier momento."
      }
    ]
  }
]

const supportOptions = [
  {
    title: "Documentación",
    description: "Guías detalladas y tutoriales",
    icon: Book,
    href: "/docs",
    action: "Ver documentación",
    color: "blue"
  },
  {
    title: "Contacto directo",
    description: "Habla con nuestro equipo",
    icon: MessageCircle,
    href: "/contacto",
    action: "Contactar soporte",
    color: "green"
  },
  {
    title: "Email",
    description: "soporte@axiomaprint.com",
    icon: Mail,
    href: "mailto:soporte@axiomaprint.com",
    action: "Enviar email",
    color: "purple"
  },
  {
    title: "Teléfono",
    description: "+34 900 123 456",
    icon: Phone,
    href: "tel:+34900123456",
    action: "Llamar ahora",
    color: "orange"
  }
]

const stats = [
  { number: "98%", label: "Satisfacción cliente", icon: Star },
  { number: "< 2h", label: "Tiempo respuesta", icon: Clock },
  { number: "24/7", label: "Soporte disponible", icon: Shield },
  { number: "5,000+", label: "Tickets resueltos", icon: CheckCircle }
]

export default function HelpPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 to-indigo-700 py-32">
        <div className="absolute inset-0 bg-grid-white/10"></div>
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center bg-blue-500/20 text-blue-100 px-4 py-2 rounded-full text-sm font-medium mb-6 border border-blue-400/20 backdrop-blur-sm">
              <HelpCircle className="w-4 h-4 mr-2" />
              Centro de Ayuda
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl mb-6">
              ¿Cómo podemos ayudarte?
            </h1>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Busca en nuestra base de conocimientos o contacta con soporte
            </p>

            {/* Search Bar */}
            <div className="flex justify-center mb-12">
              <div className="relative w-full max-w-2xl group">
                <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400 transition-colors group-hover:text-blue-500" />
                <input
                  type="search"
                  placeholder="Buscar ayuda..."
                  className="w-full rounded-xl border-0 pl-12 pr-4 py-4 text-gray-900 placeholder:text-gray-400 shadow-lg focus:outline-none focus:ring-4 focus:ring-white/20 transition-all backdrop-blur-sm"
                />
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div key={index} className="text-center group">
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-white/10 rounded-lg mb-3 group-hover:bg-white/20 transition-colors backdrop-blur-sm">
                      <Icon className="w-6 h-6 text-blue-100" />
                    </div>
                    <div className="text-3xl font-bold text-white mb-1">{stat.number}</div>
                    <div className="text-sm text-blue-100">{stat.label}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute -top-4 -right-4 w-72 h-72 bg-blue-500/20 rounded-full opacity-60 blur-3xl"></div>
        <div className="absolute -bottom-4 -left-4 w-96 h-96 bg-indigo-500/20 rounded-full opacity-40 blur-3xl"></div>
      </div>

      {/* FAQ Section */}
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Preguntas Frecuentes
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Encuentra respuestas rápidas a las dudas más comunes sobre nuestra plataforma
          </p>
        </div>

        <div className="space-y-12">
          {faqs.map((category, categoryIndex) => (
            <div key={category.category} className="group">
              <div className="flex items-center mb-8">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mr-4 group-hover:bg-blue-200 transition-colors">
                  <span className="text-blue-600 font-bold">{categoryIndex + 1}</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                  {category.category}
                </h3>
              </div>

              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {category.questions.map((item, index) => (
                  <div key={index} className="group/card rounded-xl border border-gray-200 bg-white p-6 shadow-sm hover:shadow-lg hover:border-blue-300 transition-all duration-300 hover:-translate-y-1">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0 group-hover/card:bg-blue-100 transition-colors">
                        <FileQuestion className="h-5 w-5 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-900 mb-3 group-hover/card:text-blue-600 transition-colors">
                          {item.q}
                        </h4>
                        <p className="text-sm text-gray-600 leading-relaxed">
                          {item.a}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Support Options */}
      <div className="bg-gray-50 py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              ¿Necesitas más ayuda?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Nuestro equipo está aquí para ayudarte. Elige la opción que mejor se adapte a tu necesidad
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {supportOptions.map((option) => {
              const Icon = option.icon;
              const colorClasses = {
                blue: "bg-blue-50 text-blue-600 group-hover:bg-blue-100",
                green: "bg-green-50 text-green-600 group-hover:bg-green-100",
                purple: "bg-purple-50 text-purple-600 group-hover:bg-purple-100",
                orange: "bg-orange-50 text-orange-600 group-hover:bg-orange-100"
              };

              return (
                <Link
                  key={option.title}
                  href={option.href}
                  className="group rounded-2xl border border-gray-200 bg-white p-8 shadow-sm hover:border-blue-400 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                >
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-xl mb-6 transition-colors ${colorClasses[option.color]}`}>
                    <Icon className="h-8 w-8" />
                  </div>
                  <h3 className="font-bold text-gray-900 text-lg mb-2 group-hover:text-blue-600 transition-colors">
                    {option.title}
                  </h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {option.description}
                  </p>
                  <span className="inline-flex items-center text-sm font-medium text-blue-600 group-hover:text-blue-700">
                    {option.action}
                    <ChevronRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* Premium Support CTA */}
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 p-12 text-center">
          <div className="absolute inset-0 bg-grid-white/10"></div>
          <div className="relative">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white/10 rounded-2xl mb-6 backdrop-blur-sm">
              <HelpCircle className="h-10 w-10 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-white mb-4">
              Soporte prioritario para clientes Pro
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto leading-relaxed">
              Los clientes con plan Profesional y Empresa tienen acceso a soporte prioritario
              con tiempos de respuesta garantizados y atención personalizada.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/precios"
                className="inline-flex items-center justify-center rounded-xl bg-white px-8 py-4 text-base font-semibold text-blue-600 hover:bg-gray-50 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Ver planes disponibles
                <ChevronRight className="ml-2 h-5 w-5" />
              </Link>
              <Link
                href="/contacto"
                className="inline-flex items-center justify-center rounded-xl border-2 border-white px-8 py-4 text-base font-semibold text-white hover:bg-white hover:text-blue-600 transition-all duration-300"
              >
                Contactar ahora
              </Link>
            </div>
          </div>

          {/* Decorative elements */}
          <div className="absolute -top-4 -right-4 w-24 h-24 bg-white/10 rounded-full opacity-60"></div>
          <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-white/10 rounded-full opacity-40"></div>
        </div>
      </div>
    </div>
  )
}