import { Metadata } from "next";
import {
  Users,
  Building,
  BarChart3,
  Zap,
  Shield,
  Clock,
  CheckCircle,
  TrendingUp,
  FileText,
  Settings,
  ArrowRight,
  Package
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Axiomaprint para Pequeñas Empresas | Gestión integral escalable",
  description: "Solución de gestión completa para empresas de 2-10 empleados. Facturación, CRM, inventario y análisis en una plataforma integrada.",
};

const benefits = [
  {
    icon: Users,
    title: "Multi-usuario",
    description: "Hasta 5 usuarios trabajando simultáneamente con roles y permisos personalizados."
  },
  {
    icon: BarChart3,
    title: "Análisis completo",
    description: "Dashboards ejecutivos con KPIs, tendencias y proyecciones para tomar mejores decisiones."
  },
  {
    icon: Package,
    title: "Control de inventario",
    description: "Gestiona tu stock en tiempo real con alertas automáticas y control de costes."
  },
  {
    icon: FileText,
    title: "Facturación avanzada",
    description: "Facturas automáticas, recurrentes y personalizadas. Envío masivo y seguimiento de pagos."
  },
  {
    icon: Zap,
    title: "Automatizaciones",
    description: "Flujos de trabajo que se ejecutan solos: recordatorios, facturas recurrentes y más."
  },
  {
    icon: Shield,
    title: "Seguridad empresarial",
    description: "Backup automático, accesos seguros y cumplimiento de normativas de protección de datos."
  }
];

const useCases = [
  {
    icon: Building,
    title: "Empresas de servicios",
    description: "Consultorías, agencias, estudios profesionales",
    features: ["Gestión de proyectos", "Facturación por horas", "CRM avanzado"]
  },
  {
    icon: Package,
    title: "Comercio y distribución",
    description: "Tiendas, distribuidoras, mayoristas",
    features: ["Control de stock", "Gestión de proveedores", "Análisis de ventas"]
  },
  {
    icon: Settings,
    title: "Empresas técnicas",
    description: "Talleres, mantenimiento, instalaciones",
    features: ["Gestión de equipos", "Seguimiento de trabajos", "Control de materiales"]
  }
];

const features = [
  "Gestión multi-empresa",
  "Hasta 5 usuarios simultáneos",
  "Roles y permisos avanzados",
  "Inventario en tiempo real",
  "CRM con historial completo",
  "Informes ejecutivos",
  "Automatizaciones personalizadas",
  "Integraciones con terceros",
  "Backup automático diario",
  "Soporte técnico prioritario"
];

const stats = [
  {
    number: "150+",
    label: "Empresas activas"
  },
  {
    number: "40%",
    label: "Reducción tiempo admin"
  },
  {
    number: "25%",
    label: "Aumento productividad"
  },
  {
    number: "99.9%",
    label: "Tiempo de actividad"
  }
];

export default function PequenasEmpresasPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-50 to-blue-100 pt-32 pb-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div>
              <div className="inline-flex items-center bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-sm font-medium mb-6">
                <Building className="w-4 h-4 mr-2" />
                Para Pequeñas Empresas
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                Gestión empresarial que
                <span className="text-indigo-600"> escala contigo</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                La plataforma integral que necesitan las empresas en crecimiento.
                Facturación, CRM, inventario y análisis en una sola herramienta.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Button asChild size="lg" className="bg-indigo-600 hover:bg-indigo-700">
                  <Link href="/portal/register">
                    Prueba gratis 30 días <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-indigo-600 text-indigo-600 hover:bg-indigo-50">
                  <Link href="/contacto">
                    Ver demo personalizada
                  </Link>
                </Button>
              </div>

              <div className="flex items-center gap-6 text-sm text-gray-600">
                <div className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  Hasta 5 usuarios
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  Desde €49/mes
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  Soporte prioritario
                </div>
              </div>
            </div>

            {/* Dashboard placeholder */}
            <div className="relative">
              {/* Placeholder para screenshot del dashboard empresarial */}
              {/* Tamaño recomendado: 600x500px */}
              <div className="bg-white rounded-xl shadow-2xl p-6 border">
                <div className="bg-gray-100 rounded-lg h-96 flex items-center justify-center">
                  <div className="text-center text-gray-400">
                    <BarChart3 className="w-16 h-16 mx-auto mb-4 opacity-50" />
                    <p className="text-sm">Dashboard Empresarial</p>
                    <p className="text-xs mt-1">600x500px screenshot</p>
                  </div>
                </div>
              </div>
              {/* Floating stats */}
              <div className="absolute -top-4 -left-4 bg-white rounded-lg shadow-lg p-4 border">
                <div className="text-2xl font-bold text-indigo-600">+25%</div>
                <div className="text-xs text-gray-600">Productividad</div>
              </div>
              <div className="absolute -bottom-4 -right-4 bg-white rounded-lg shadow-lg p-4 border">
                <div className="text-2xl font-bold text-green-600">€15K</div>
                <div className="text-xs text-gray-600">Ahorro anual</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <div key={index}>
                <div className="text-3xl font-bold text-indigo-600 mb-2">
                  {stat.number}
                </div>
                <div className="text-sm text-gray-600">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Herramientas profesionales para empresas en crecimiento
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Todas las funcionalidades que necesitas para gestionar eficientemente
              tu empresa y escalar sin complicaciones.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <div key={index} className="bg-white p-6 rounded-xl border border-gray-200 hover:border-indigo-300 hover:shadow-lg transition-all group">
                  <Icon className="w-10 h-10 text-indigo-600 mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600">
                    {benefit.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Perfecto para tu tipo de empresa
            </h2>
            <p className="text-lg text-gray-600">
              Independientemente de tu sector, Axiomaprint se adapta a tus necesidades
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {useCases.map((useCase, index) => {
              const Icon = useCase.icon;
              return (
                <div key={index} className="p-6 rounded-xl border border-gray-200 hover:shadow-lg transition-all">
                  <Icon className="w-12 h-12 text-indigo-600 mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {useCase.title}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {useCase.description}
                  </p>
                  <ul className="space-y-2">
                    {useCase.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm text-gray-700">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features List */}
      <section className="py-20 bg-indigo-600">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-white mb-6">
                Funcionalidades completas incluidas
              </h2>
              <p className="text-lg text-indigo-100 mb-8">
                Todo lo que una pequeña empresa necesita para optimizar
                su gestión y aumentar su productividad.
              </p>

              <div className="grid grid-cols-1 gap-3">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-400 mr-3 flex-shrink-0" />
                    <span className="text-indigo-100">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Feature highlight placeholder */}
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8">
              {/* Placeholder para destacar una funcionalidad específica */}
              {/* Tamaño recomendado: 400x300px */}
              <div className="bg-white/20 rounded-lg h-64 flex items-center justify-center">
                <div className="text-center text-white/70">
                  <TrendingUp className="w-16 h-16 mx-auto mb-4 opacity-50" />
                  <p className="text-sm">Feature Highlight</p>
                  <p className="text-xs mt-1">400x300px visual</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-gray-900 to-gray-800">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Haz crecer tu empresa con Axiomaprint
          </h2>
          <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
            Únete a cientos de pequeñas empresas que ya han optimizado
            su gestión y aumentado su rentabilidad.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button asChild size="lg" className="bg-indigo-600 hover:bg-indigo-700">
              <Link href="/portal/register">
                Comenzar prueba gratuita
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-gray-400 text-gray-300 hover:bg-gray-700">
              <Link href="/contacto">
                Solicitar demo personalizada
              </Link>
            </Button>
          </div>
          <p className="text-sm text-gray-400">
            30 días gratis • Hasta 5 usuarios • Migración gratuita • Soporte prioritario
          </p>
        </div>
      </section>
    </div>
  );
}