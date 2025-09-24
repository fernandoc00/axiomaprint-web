import { Metadata } from "next";
import {
  Building,
  Users,
  Globe,
  Shield,
  BarChart3,
  Settings,
  CheckCircle,
  TrendingUp,
  ArrowRight,
  Zap,
  Database,
  Clock,
  Target,
  Scale
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Axiomaprint para Grandes Empresas | Solución empresarial +500 empleados",
  description: "Gestión empresarial avanzada para corporaciones de +500 empleados. Integraciones ERP, API completa, alta disponibilidad y soporte enterprise 24/7.",
};

const challenges = [
  {
    icon: Scale,
    title: "Escalabilidad extrema",
    description: "Miles de facturas, múltiples filiales y volúmenes de datos que requieren infraestructura enterprise."
  },
  {
    icon: Shield,
    title: "Compliance y seguridad",
    description: "Cumplimiento SOX, GDPR, auditorías externas y estándares de seguridad internacionales."
  },
  {
    icon: Database,
    title: "Integraciones complejas",
    description: "Conectar con ERP (SAP, Oracle), CRM, bancos y sistemas legacy existentes."
  },
  {
    icon: Globe,
    title: "Multi-país y monedas",
    description: "Operaciones internacionales con diferentes normativas fiscales y monedas."
  }
];

const solutions = [
  {
    icon: Database,
    title: "Infraestructura enterprise",
    description: "Arquitectura escalable con alta disponibilidad, redundancia y respaldos automáticos multi-región.",
    features: ["99.99% SLA garantizado", "Respaldos geo-redundantes", "CDN global", "Escalado automático"]
  },
  {
    icon: Zap,
    title: "Integraciones ERP completas",
    description: "Conectores nativos para SAP, Oracle, Microsoft Dynamics y API REST completa para desarrollos custom.",
    features: ["Conectores SAP/Oracle", "API REST completa", "Webhooks en tiempo real", "SDK personalizado"]
  },
  {
    icon: Users,
    title: "Gestión masiva de usuarios",
    description: "Soporte para miles de usuarios con SSO, Active Directory y roles granulares por departamento.",
    features: ["SSO/SAML integrado", "Active Directory", "Roles granulares", "Usuarios ilimitados"]
  },
  {
    icon: BarChart3,
    title: "Business Intelligence avanzado",
    description: "Dashboards ejecutivos en tiempo real, análisis predictivo y reportes automáticos personalizados.",
    features: ["Dashboards ejecutivos", "Análisis predictivo", "ML para forecasting", "Reportes automáticos"]
  }
];

const features = [
  "Usuarios y empresas ilimitados",
  "SLA 99.99% con penalizaciones",
  "Soporte 24/7/365 dedicado",
  "Manager de cuenta enterprise",
  "Consultores especializados on-site",
  "API REST completa documentada",
  "Webhooks tiempo real",
  "SSO/SAML/Active Directory",
  "Integraciones ERP (SAP, Oracle)",
  "Multi-moneda y multi-país",
  "Cumplimiento SOX/GDPR/ISO",
  "Auditorías de seguridad incluidas",
  "Backups geo-redundantes",
  "DR (Disaster Recovery)",
  "Migración datos incluida",
  "Formación executive",
  "Onboarding personalizado",
  "Desarrollo custom disponible"
];

const benefits = [
  { metric: "99.99%", description: "SLA garantizado con penalizaciones" },
  { metric: "75%", description: "Reducción tiempo procesamiento" },
  { metric: "60%", description: "Mejora en compliance y auditorías" },
  { metric: "50%", description: "Reducción costes IT internos" }
];

const testimonial = {
  quote: "La migración de nuestro ERP legacy a Axiomaprint ha sido un éxito rotundo. Procesamos +50,000 facturas mensuales con total fiabilidad y hemos reducido nuestros costes operativos en un 40%.",
  name: "María José Torres",
  position: "CTO",
  company: "Iberconstructora",
  employees: "+1,200 empleados",
  revenue: "€250M facturación anual"
};

export default function GrandesEmpresasPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 pt-32 pb-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center bg-slate-100 text-slate-800 px-3 py-1 rounded-full text-sm font-medium mb-6">
                <Building className="w-4 h-4 mr-2" />
                Grandes Empresas +500 empleados
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                Solución enterprise para
                <span className="text-slate-600"> corporaciones globales</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                La plataforma más robusta del mercado para grandes corporaciones.
                Escalabilidad ilimitada, integraciones ERP y compliance internacional garantizado.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Button asChild size="lg" className="bg-slate-600 hover:bg-slate-700">
                  <Link href="/contacto">
                    Solicitar reunión ejecutiva <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-slate-600 text-slate-600 hover:bg-slate-50">
                  <Link href="/contacto">
                    Consultoría gratuita
                  </Link>
                </Button>
              </div>

              <div className="grid grid-cols-2 gap-6">
                {benefits.slice(0, 2).map((benefit, index) => (
                  <div key={index} className="text-center">
                    <div className="text-2xl font-bold text-slate-600 mb-1">
                      {benefit.metric}
                    </div>
                    <div className="text-sm text-gray-600">
                      {benefit.description}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Enterprise architecture placeholder */}
            <div className="relative">
              {/* Placeholder para arquitectura enterprise */}
              {/* Tamaño recomendado: 650x550px */}
              <div className="bg-white rounded-xl shadow-2xl p-6 border">
                <div className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-lg h-96 flex items-center justify-center">
                  <div className="text-center text-slate-400">
                    <Database className="w-16 h-16 mx-auto mb-4 opacity-50" />
                    <p className="text-sm">Enterprise Architecture</p>
                    <p className="text-xs mt-1">650x550px diagram</p>
                  </div>
                </div>
              </div>

              {/* Floating enterprise metrics */}
              <div className="absolute -top-4 -left-4 bg-white rounded-lg shadow-lg p-3 border">
                <div className="text-xl font-bold text-green-600">€50M+</div>
                <div className="text-xs text-gray-600">Procesado anual</div>
              </div>
              <div className="absolute top-8 -right-4 bg-white rounded-lg shadow-lg p-3 border">
                <div className="text-xl font-bold text-blue-600">1000+</div>
                <div className="text-xs text-gray-600">Usuarios concurrentes</div>
              </div>
              <div className="absolute -bottom-4 right-8 bg-white rounded-lg shadow-lg p-3 border">
                <div className="text-xl font-bold text-purple-600">24/7</div>
                <div className="text-xs text-gray-600">Soporte dedicado</div>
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
              Retos únicos de las grandes corporaciones
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Entendemos los desafíos complejos que enfrentan las organizaciones
              de escala enterprise.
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
              Tecnología enterprise que escala sin límites
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Infraestructura y funcionalidades diseñadas específicamente
              para organizaciones de gran escala.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {solutions.map((solution, index) => {
              const Icon = solution.icon;
              return (
                <div key={index} className="bg-white p-8 rounded-xl border border-gray-200 hover:shadow-lg transition-all">
                  <Icon className="w-12 h-12 text-slate-600 mb-6" />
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
      <section className="py-20 bg-slate-600">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-white mb-6">
                Funcionalidades enterprise completas
              </h2>
              <p className="text-lg text-slate-100 mb-8">
                Todo lo que una gran corporación necesita para gestionar
                operaciones complejas a escala global.
              </p>

              <div className="grid grid-cols-1 gap-2">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-400 mr-3 flex-shrink-0" />
                    <span className="text-slate-100 text-sm">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Security & Compliance placeholder */}
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8">
              {/* Placeholder para certificaciones de seguridad */}
              {/* Tamaño recomendado: 450x350px */}
              <div className="bg-white/20 rounded-lg h-72 flex items-center justify-center">
                <div className="text-center text-white/70">
                  <Shield className="w-16 h-16 mx-auto mb-4 opacity-50" />
                  <p className="text-sm">Security & Compliance</p>
                  <p className="text-xs mt-1">450x350px certifications</p>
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
            <div className="bg-gradient-to-r from-slate-50 to-blue-50 rounded-2xl p-12">
              <div className="text-center mb-8">
                {/* Testimonial photo placeholder */}
                {/* Tamaño recomendado: 80x80px circular */}
                <div className="w-20 h-20 bg-slate-200 rounded-full mx-auto mb-6 flex items-center justify-center">
                  <Users className="w-10 h-10 text-slate-600" />
                </div>

                <blockquote className="text-xl text-gray-700 mb-6 italic leading-relaxed">
                  "{testimonial.quote}"
                </blockquote>

                <div>
                  <div className="font-semibold text-gray-900 text-lg">
                    {testimonial.name}
                  </div>
                  <div className="text-slate-600 font-medium">
                    {testimonial.position} • {testimonial.company}
                  </div>
                  <div className="text-gray-600 text-sm">
                    {testimonial.employees} • {testimonial.revenue}
                  </div>
                </div>
              </div>

              {/* Benefits metrics */}
              <div className="grid md:grid-cols-4 gap-6">
                {benefits.map((benefit, index) => (
                  <div key={index} className="text-center">
                    <div className="text-2xl font-bold text-slate-600 mb-1">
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
      <section className="py-20 bg-gradient-to-r from-gray-900 to-slate-900">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Transforma tu organización a escala enterprise
          </h2>
          <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
            Únete a las corporaciones líderes que ya han optimizado sus procesos
            con la solución más robusta del mercado.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button asChild size="lg" className="bg-slate-600 hover:bg-slate-700">
              <Link href="/contacto">
                Solicitar reunión ejecutiva
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-gray-400 text-gray-300 hover:bg-gray-700">
              <Link href="/contacto">
                Consultoría enterprise gratuita
              </Link>
            </Button>
          </div>
          <p className="text-sm text-gray-400">
            Consultoría gratuita • POC incluido • Migración asistida • Manager dedicado • SLA 99.99%
          </p>
        </div>
      </section>
    </div>
  );
}