import { Metadata } from "next";
import {
  Building2,
  Users,
  BarChart3,
  Shield,
  Zap,
  Settings,
  CheckCircle,
  TrendingUp,
  ArrowRight,
  Database,
  Clock,
  Target
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Axiomaprint para Empresas Medianas | Solución escalable 10-100 empleados",
  description: "Gestión empresarial avanzada para organizaciones de 10-100 empleados. Multi-empresa, usuarios ilimitados, análisis avanzados y escalabilidad garantizada.",
};

const challenges = [
  {
    icon: Users,
    title: "Gestión de múltiples equipos",
    description: "Coordinación entre departamentos, roles complejos y flujos de trabajo interdependientes."
  },
  {
    icon: Database,
    title: "Volumen de datos elevado",
    description: "Miles de facturas, clientes y transacciones que requieren organización y análisis eficiente."
  },
  {
    icon: Shield,
    title: "Compliance y auditorías",
    description: "Cumplimiento normativo, trazabilidad completa y preparación para auditorías."
  },
  {
    icon: Target,
    title: "Escalabilidad",
    description: "Necesidad de sistemas que crezcan con la organización sin pérdida de rendimiento."
  }
];

const solutions = [
  {
    icon: Users,
    title: "Usuarios y permisos ilimitados",
    description: "Sin límite de usuarios. Roles granulares, permisos por departamento y jerarquías organizacionales complejas.",
    features: ["Usuarios ilimitados", "Roles personalizados", "Jerarquías complejas", "Auditoría de accesos"]
  },
  {
    icon: Building2,
    title: "Multi-empresa avanzada",
    description: "Gestiona múltiples empresas, filiales o divisiones desde una sola plataforma centralizada.",
    features: ["Empresas ilimitadas", "Consolidación financiera", "Reportes corporativos", "Facturación inter-company"]
  },
  {
    icon: BarChart3,
    title: "Business Intelligence",
    description: "Análisis avanzado con dashboards ejecutivos, KPIs personalizados y reportes automatizados.",
    features: ["Dashboards ejecutivos", "KPIs personalizados", "Análisis predictivo", "Reportes automáticos"]
  },
  {
    icon: Zap,
    title: "Automatización empresarial",
    description: "Flujos de trabajo complejos, aprobaciones multinivel y procesos automatizados a gran escala.",
    features: ["Workflows complejos", "Aprobaciones multinivel", "Procesos automáticos", "Integraciones API"]
  }
];

const features = [
  "Usuarios ilimitados sin coste extra",
  "Multi-empresa con consolidación",
  "Roles y permisos granulares",
  "API REST completa",
  "Dashboards ejecutivos personalizados",
  "Reportes automáticos programados",
  "Integraciones enterprise (SAP, Oracle)",
  "Backup y disaster recovery",
  "SLA 99.9% garantizado",
  "Manager de cuenta dedicado",
  "Soporte 24/7 prioritario",
  "Formación in-company",
  "Onboarding personalizado",
  "Consultoría de procesos"
];

const benefits = [
  { metric: "60%", description: "Reducción tiempo administrativo" },
  { metric: "35%", description: "Mejora en cash flow" },
  { metric: "50%", description: "Menos errores manuales" },
  { metric: "40%", description: "Aumento productividad equipos" }
];

const testimonial = {
  quote: "Axiomaprint nos ha permitido escalar de 15 a 85 empleados sin perder control financiero. La visibilidad en tiempo real y los reportes automáticos han sido clave para nuestra expansión.",
  name: "Roberto Silva",
  position: "CFO",
  company: "TechSolutions Group",
  employees: "85 empleados"
};

export default function EmpresasMedianasPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-50 via-blue-50 to-cyan-50 pt-32 pb-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-sm font-medium mb-6">
                <Building2 className="w-4 h-4 mr-2" />
                Empresas Medianas 10-100 empleados
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                Gestión empresarial que
                <span className="text-indigo-600"> escala sin límites</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                La plataforma integral diseñada para empresas en crecimiento acelerado.
                Usuarios ilimitados, multi-empresa, análisis avanzado y escalabilidad garantizada.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Button asChild size="lg" className="bg-indigo-600 hover:bg-indigo-700">
                  <Link href="/portal/register">
                    Demo personalizada <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-indigo-600 text-indigo-600 hover:bg-indigo-50">
                  <Link href="/contacto">
                    Hablar con especialista
                  </Link>
                </Button>
              </div>

              <div className="grid grid-cols-2 gap-6">
                {benefits.slice(0, 2).map((benefit, index) => (
                  <div key={index} className="text-center">
                    <div className="text-2xl font-bold text-indigo-600 mb-1">
                      {benefit.metric}
                    </div>
                    <div className="text-sm text-gray-600">
                      {benefit.description}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Enterprise dashboard placeholder */}
            <div className="relative">
              {/* Placeholder para dashboard empresarial */}
              {/* Tamaño recomendado: 600x500px */}
              <div className="bg-white rounded-xl shadow-2xl p-6 border">
                <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-lg h-96 flex items-center justify-center">
                  <div className="text-center text-indigo-400">
                    <BarChart3 className="w-16 h-16 mx-auto mb-4 opacity-50" />
                    <p className="text-sm">Enterprise Dashboard</p>
                    <p className="text-xs mt-1">600x500px screenshot</p>
                  </div>
                </div>
              </div>

              {/* Floating metrics */}
              <div className="absolute -top-4 -left-4 bg-white rounded-lg shadow-lg p-3 border">
                <div className="text-xl font-bold text-green-600">€2.5M</div>
                <div className="text-xs text-gray-600">Facturación anual</div>
              </div>
              <div className="absolute top-8 -right-4 bg-white rounded-lg shadow-lg p-3 border">
                <div className="text-xl font-bold text-blue-600">50</div>
                <div className="text-xs text-gray-600">Usuarios activos</div>
              </div>
              <div className="absolute -bottom-4 right-8 bg-white rounded-lg shadow-lg p-3 border">
                <div className="text-xl font-bold text-purple-600">99.9%</div>
                <div className="text-xs text-gray-600">Uptime</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Challenges Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Retos únicos de las empresas medianas
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Entendemos los desafíos específicos que enfrentan las organizaciones
              en crecimiento acelerado.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {challenges.map((challenge, index) => {
              const Icon = challenge.icon;
              return (
                <div key={index} className="text-center p-6 rounded-xl border border-gray-200 hover:shadow-lg transition-all">
                  <Icon className="w-12 h-12 text-red-500 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    {challenge.title}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {challenge.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Soluciones enterprise que escalan
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Tecnología avanzada diseñada específicamente para empresas
              en crecimiento y expansión.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {solutions.map((solution, index) => {
              const Icon = solution.icon;
              return (
                <div key={index} className="bg-white p-8 rounded-xl border border-gray-200 hover:shadow-lg transition-all">
                  <Icon className="w-12 h-12 text-indigo-600 mb-6" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">
                    {solution.title}
                  </h3>
                  <p className="text-gray-600 mb-6">
                    {solution.description}
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {solution.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center text-sm text-gray-700">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Enterprise */}
      <section className="py-20 bg-indigo-600">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-white mb-6">
                Funcionalidades enterprise incluidas
              </h2>
              <p className="text-lg text-indigo-100 mb-8">
                Todo lo que una empresa mediana necesita para optimizar
                su gestión y prepararse para el siguiente nivel de crecimiento.
              </p>

              <div className="grid grid-cols-1 gap-2">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-400 mr-3 flex-shrink-0" />
                    <span className="text-indigo-100 text-sm">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* ROI Calculator placeholder */}
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8">
              {/* Placeholder para calculadora ROI */}
              {/* Tamaño recomendado: 400x350px */}
              <div className="bg-white/20 rounded-lg h-72 flex items-center justify-center">
                <div className="text-center text-white/70">
                  <Target className="w-16 h-16 mx-auto mb-4 opacity-50" />
                  <p className="text-sm">ROI Calculator</p>
                  <p className="text-xs mt-1">400x350px interactive</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-2xl p-12">
              <div className="text-center mb-8">
                {/* Testimonial photo placeholder */}
                {/* Tamaño recomendado: 80x80px circular */}
                <div className="w-20 h-20 bg-indigo-200 rounded-full mx-auto mb-6 flex items-center justify-center">
                  <Users className="w-10 h-10 text-indigo-600" />
                </div>

                <blockquote className="text-xl text-gray-700 mb-6 italic leading-relaxed">
                  "{testimonial.quote}"
                </blockquote>

                <div>
                  <div className="font-semibold text-gray-900 text-lg">
                    {testimonial.name}
                  </div>
                  <div className="text-indigo-600 font-medium">
                    {testimonial.position} • {testimonial.company}
                  </div>
                  <div className="text-gray-600 text-sm">
                    {testimonial.employees}
                  </div>
                </div>
              </div>

              {/* Benefits metrics */}
              <div className="grid md:grid-cols-4 gap-6">
                {benefits.map((benefit, index) => (
                  <div key={index} className="text-center">
                    <div className="text-2xl font-bold text-indigo-600 mb-1">
                      {benefit.metric}
                    </div>
                    <div className="text-sm text-gray-600">
                      {benefit.description}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-gray-900 to-indigo-900">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Haz crecer tu empresa sin límites
          </h2>
          <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
            Únete a empresas medianas líderes que ya han optimizado su gestión
            y están preparadas para el siguiente nivel de crecimiento.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button asChild size="lg" className="bg-indigo-600 hover:bg-indigo-700">
              <Link href="/contacto">
                Solicitar demo ejecutiva
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-gray-400 text-gray-300 hover:bg-gray-700">
              <Link href="/precios">
                Ver plan Corporativo
              </Link>
            </Button>
          </div>
          <p className="text-sm text-gray-400">
            Demo personalizada • Onboarding dedicado • Manager de cuenta • Soporte 24/7
          </p>
        </div>
      </section>
    </div>
  );
}