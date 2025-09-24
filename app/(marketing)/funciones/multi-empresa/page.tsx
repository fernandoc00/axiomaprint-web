import { Metadata } from "next"
import {
  Building2,
  Users,
  Database,
  Settings,
  BarChart3,
  Shield,
  Globe,
  Zap,
  ArrowRight,
  CheckCircle,
  TrendingUp,
  Lock,
  Workflow,
  PieChart,
  FileText,
  CreditCard
} from "lucide-react"

export const metadata: Metadata = {
  title: "Multi-Empresa | Axiomaprint - Gestión Centralizada de Múltiples Empresas",
  description: "Gestiona múltiples empresas desde una sola plataforma. Control centralizado, informes consolidados y administración eficiente de tu holding empresarial.",
}

const features = [
  {
    icon: Building2,
    title: "Gestión Centralizada",
    description: "Administra todas tus empresas desde un único dashboard con vistas individuales y consolidadas."
  },
  {
    icon: Database,
    title: "Base de Datos Unificada",
    description: "Mantén la información de todas las empresas organizada y accesible desde una sola interfaz."
  },
  {
    icon: Users,
    title: "Control de Usuarios",
    description: "Asigna permisos específicos por empresa y define roles granulares para cada usuario."
  },
  {
    icon: BarChart3,
    title: "Informes Consolidados",
    description: "Genera reportes financieros combinados o individuales con comparativas entre empresas."
  },
  {
    icon: Shield,
    title: "Seguridad por Empresa",
    description: "Aislamiento total de datos entre empresas con backup y recuperación independientes."
  },
  {
    icon: Workflow,
    title: "Flujos Automatizados",
    description: "Configura procesos automáticos que se aplican a todas o empresas específicas."
  }
]

const benefits = [
  {
    icon: TrendingUp,
    title: "Eficiencia Operativa",
    description: "Reduce tiempo administrativo hasta un 60% gestionando todo desde una plataforma.",
    metric: "60% menos tiempo"
  },
  {
    icon: PieChart,
    title: "Visión Global",
    description: "Dashboard ejecutivo con KPIs consolidados de todo tu holding empresarial.",
    metric: "Vista 360°"
  },
  {
    icon: Lock,
    title: "Cumplimiento Legal",
    description: "Cada empresa mantiene su contabilidad independiente según normativas locales.",
    metric: "100% compliant"
  },
  {
    icon: Globe,
    title: "Expansión Internacional",
    description: "Gestiona empresas en diferentes países con monedas e idiomas locales.",
    metric: "Multi-país"
  }
]

const useCases = [
  {
    title: "Holdings Empresariales",
    description: "Perfecta para grupos empresariales con múltiples filiales y participaciones.",
    features: ["Consolidación financiera", "Control de participaciones", "Reporting ejecutivo"]
  },
  {
    title: "Franquicias",
    description: "Gestiona tu red de franquicias con control centralizado y autonomía local.",
    features: ["Gestión por ubicación", "Estándares corporativos", "Análisis comparativo"]
  },
  {
    title: "Empresas Multi-Sede",
    description: "Administra diferentes sedes o divisiones de tu empresa desde un punto único.",
    features: ["Control por sede", "Costes centralizados", "Informes por división"]
  }
]

export default function MultiEmpresaPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-white">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-slate-900 to-slate-800 py-32">
        <div className="absolute inset-0 bg-grid-white/5"></div>
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
              Multi-Empresa
            </h1>
            <p className="mt-6 text-lg leading-8 text-slate-300">
              Gestiona múltiples empresas desde una sola plataforma. Control centralizado,
              informes consolidados y administración eficiente de todo tu ecosistema empresarial.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <a
                href="/contacto"
                className="rounded-lg bg-white px-6 py-3 text-base font-semibold text-slate-900 shadow-sm hover:bg-slate-50 transition-colors"
              >
                Solicitar demo
              </a>
              <a
                href="/precios"
                className="text-base font-semibold leading-6 text-white hover:text-slate-200 transition-colors"
              >
                Ver precios <ArrowRight className="inline w-4 h-4 ml-1" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-white py-12">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-slate-900">500+</div>
              <div className="text-sm text-slate-600">Holdings gestionados</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-slate-900">2,000+</div>
              <div className="text-sm text-slate-600">Empresas conectadas</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-slate-900">60%</div>
              <div className="text-sm text-slate-600">Reducción tiempo admin</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-slate-900">99.9%</div>
              <div className="text-sm text-slate-600">Disponibilidad</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Features */}
      <div className="py-16 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:text-center mb-16">
            <h2 className="text-base font-semibold leading-7 text-slate-600">
              Gestión avanzada
            </h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Todo tu ecosistema empresarial unificado
            </p>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              Desde startups con múltiples proyectos hasta grandes holdings,
              nuestra plataforma escala contigo manteniendo el control total.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <div
                  key={index}
                  className="relative rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:border-slate-400 hover:shadow-lg"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-slate-100">
                    <Icon className="h-6 w-6 text-slate-600" />
                  </div>
                  <h3 className="mt-6 text-lg font-semibold text-slate-900">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {feature.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Dashboard Preview */}
      <div className="bg-slate-50 py-16 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold text-slate-900 mb-6">
                Dashboard ejecutivo consolidado
              </h3>
              <p className="text-lg text-slate-600 mb-8">
                Visualiza el rendimiento de todas tus empresas en tiempo real. KPIs consolidados,
                comparativas entre empresas y alertas automáticas para tomar decisiones informadas.
              </p>
              <div className="space-y-4">
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
                  <span className="text-slate-700">Vista consolidada en tiempo real</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
                  <span className="text-slate-700">Comparativas automáticas entre empresas</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
                  <span className="text-slate-700">Alertas predictivas con IA</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
                  <span className="text-slate-700">Exportación a Excel/PDF automática</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-white rounded-lg shadow-2xl border border-slate-200 p-6">
                <div className="bg-gradient-to-br from-slate-100 to-slate-200 rounded-lg h-80 flex items-center justify-center">
                  <div className="text-center text-slate-500">
                    <BarChart3 className="w-16 h-16 mx-auto mb-4 opacity-60" />
                    <p className="text-sm font-medium">Dashboard Multi-Empresa</p>
                    <p className="text-xs mt-1">Vista consolidada en tiempo real</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Benefits Grid */}
      <div className="py-16 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-slate-900 mb-16">
            Beneficios que impulsan tu crecimiento
          </h2>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon
              return (
                <div key={index} className="text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-slate-100">
                    <Icon className="h-8 w-8 text-slate-600" />
                  </div>
                  <h3 className="mt-6 text-lg font-semibold text-slate-900">
                    {benefit.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600">
                    {benefit.description}
                  </p>
                  <div className="mt-4 text-2xl font-bold text-slate-900">
                    {benefit.metric}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Use Cases */}
      <div className="bg-slate-50 py-16 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Casos de uso perfectos
            </h2>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              Desde holdings empresariales hasta redes de franquicias,
              nuestra solución se adapta a tu modelo de negocio.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {useCases.map((useCase, index) => (
              <div
                key={index}
                className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm"
              >
                <h3 className="text-xl font-bold text-slate-900 mb-4">
                  {useCase.title}
                </h3>
                <p className="text-slate-600 mb-6">
                  {useCase.description}
                </p>
                <ul className="space-y-2">
                  {useCase.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-slate-700">
                      <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Testimonial */}
      <div className="py-16 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <div className="rounded-3xl bg-slate-900 px-8 py-16">
              <blockquote className="text-xl font-medium text-white sm:text-2xl">
                "Gestionar nuestras 12 empresas era un caos antes de Axiomaprint.
                Ahora tenemos visibilidad completa y hemos reducido el tiempo administrativo
                en un 65%. Los informes consolidados nos permiten tomar decisiones estratégicas
                basadas en datos reales."
              </blockquote>
              <div className="mt-8">
                <div className="font-semibold text-white">María González</div>
                <div className="text-slate-300">CEO, Grupo Innovación Empresarial</div>
                <div className="text-slate-400 text-sm mt-2">12 empresas • 450 empleados</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              ¿Listo para unificar tu ecosistema empresarial?
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-slate-300">
              Únete a más de 500 holdings que ya confían en nuestra plataforma
              para gestionar múltiples empresas de forma eficiente.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contacto"
                className="rounded-lg bg-white px-6 py-3 text-base font-semibold text-slate-900 shadow-sm hover:bg-slate-50 transition-colors"
              >
                Solicitar demo personalizada
              </a>
              <a
                href="/precios"
                className="rounded-lg border border-white px-6 py-3 text-base font-semibold text-white hover:bg-white hover:text-slate-900 transition-colors"
              >
                Ver planes Enterprise
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}