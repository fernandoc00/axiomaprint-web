import { Metadata } from "next";
import {
  Building2,
  Users,
  TrendingUp,
  Globe,
  Database,
  Shield,
  Settings,
  CheckCircle,
  ArrowRight,
  Target,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Gestión Corporativa | Axiomaprint - Solución Enterprise para Grandes Empresas",
  description: "Plataforma enterprise para grandes corporaciones. Multi-empresa, usuarios ilimitados, integraciones avanzadas, API completa y arquitectura escalable.",
};

const challenges = [
  {
    icon: Database,
    title: "Complejidad de gestión multi-empresa",
    description: "Las corporaciones necesitan gestionar múltiples empresas, filiales y centros de coste desde una plataforma unificada.",
    solution: "Arquitectura multi-tenant con gestión consolidada y autonomía operativa por empresa."
  },
  {
    icon: Users,
    title: "Gestión de equipos distribuidos",
    description: "Cientos de usuarios con diferentes roles, permisos y responsabilidades en ubicaciones geográficas dispersas.",
    solution: "Sistema de roles granular con gestión de permisos avanzada y acceso desde cualquier ubicación."
  },
  {
    icon: Globe,
    title: "Compliance y normativas internacionales",
    description: "Cumplimiento de múltiples normativas fiscales y regulatorias en diferentes países y jurisdicciones.",
    solution: "Configuración específica por país con cumplimiento automático de normativas locales."
  },
  {
    icon: Settings,
    title: "Integraciones con sistemas existentes",
    description: "Necesidad de integrar con ERPs legacy, sistemas de RRHH, contabilidad y otras plataformas corporativas.",
    solution: "API completa, conectores pre-construidos y servicios de integración personalizada."
  }
];

const enterpriseBlocks = [
  {
    icon: Building2,
    title: "Arquitectura multi-empresa avanzada",
    subtitle: "Gestión consolidada con autonomía operativa",
    description: "Plataforma diseñada para grandes corporaciones que necesitan gestionar múltiples empresas, filiales y centros de coste con reportes consolidados.",
    features: [
      "Gestión ilimitada de empresas y filiales.",
      "Reportes consolidados y análisis comparativos entre empresas.",
      "Configuración específica por jurisdicción fiscal.",
      "Transferencias inter-empresa automatizadas.",
      "Control centralizado con autonomía operativa local."
    ],
    image: "multi-empresa-corporate.jpg"
  },
  {
    icon: Users,
    title: "Gestión empresarial de usuarios",
    subtitle: "Control granular para equipos de cualquier tamaño",
    description: "Sistema de gestión de usuarios diseñado para corporaciones con cientos de empleados, roles complejos y estructuras organizacionales avanzadas.",
    features: [
      "Usuarios ilimitados con roles personalizables.",
      "Jerarquías organizacionales complejas.",
      "Delegación de permisos por departamento y proyecto.",
      "Single Sign-On (SSO) con Active Directory.",
      "Auditoría completa de actividades por usuario."
    ],
    image: "user-management-enterprise.jpg"
  },
  {
    icon: Database,
    title: "Integraciones y API empresarial",
    subtitle: "Conectividad total con tu ecosistema tecnológico",
    description: "API completa y conectores pre-construidos para integrar con cualquier sistema empresarial existente o futuro.",
    features: [
      "API REST completa con documentación técnica.",
      "Conectores para SAP, Oracle, Microsoft Dynamics.",
      "Integración con sistemas de RRHH y nóminas.",
      "Webhooks para automatizaciones personalizadas.",
      "Servicios profesionales de integración incluidos."
    ],
    image: "integrations-enterprise.jpg"
  },
  {
    icon: Shield,
    title: "Seguridad y compliance corporativo",
    subtitle: "Máxima seguridad para entornos empresariales",
    description: "Arquitectura de seguridad enterprise con cumplimiento de normativas internacionales y máxima protección de datos corporativos.",
    features: [
      "Certificaciones SOC2, ISO 27001 y GDPR.",
      "Encriptación end-to-end y datos en reposo.",
      "Backup automático con retención personalizable.",
      "Disaster recovery con RTO < 4 horas.",
      "Auditorías de seguridad trimestrales incluidas."
    ],
    image: "security-enterprise.jpg"
  }
];

const benefits = [
  { metric: "500+", description: "Usuarios simultáneos" },
  { metric: "99.99%", description: "SLA de disponibilidad" },
  { metric: "70%", description: "Reducción tiempo reporting" },
  { metric: "24/7", description: "Soporte dedicado" }
];

const testimonial = {
  quote: "Axiomaprint ha transformado completamente la gestión financiera de nuestro grupo empresarial. La capacidad de consolidar información de 15 filiales en tiempo real y mantener autonomía operativa ha mejorado nuestra toma de decisiones estratégicas significativamente.",
  name: "Patricia Jiménez",
  position: "CFO",
  company: "Grupo Industrial Mediterráneo",
  employees: "1.200+ empleados",
  companies: "15 filiales"
};

const enterpriseFeatures = [
  "Arquitectura multi-empresa ilimitada",
  "Usuarios y roles sin límites",
  "API completa y webhooks",
  "Integraciones con ERP/CRM existentes",
  "Single Sign-On (SSO) corporativo",
  "Reportes consolidados multi-empresa",
  "Compliance automático multi-jurisdicción",
  "Disaster recovery < 4h RTO",
  "Soporte 24/7 con SLA garantizado",
  "Account manager dedicado",
  "Servicios profesionales incluidos",
  "Auditorías de seguridad trimestrales"
];

const corporateIndustries = [
  "Grupos industriales y manufactureros",
  "Holdings y conglomerados empresariales",
  "Corporaciones multinacionales",
  "Empresas de servicios financieros",
  "Grupos de distribución y retail",
  "Corporaciones de telecomunicaciones",
  "Empresas de energía y utilities",
  "Grupos farmacéuticos y healthcare"
];

export default function CorporacionesPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-gray-50 to-zinc-50 pt-32 pb-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center bg-slate-100 text-slate-800 px-3 py-1 rounded-full text-sm font-medium mb-6">
                <Building2 className="w-4 h-4 mr-2" />
                Solución Corporativa
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                Plataforma enterprise para
                <span className="text-slate-600"> grandes corporaciones</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Arquitectura multi-empresa, usuarios ilimitados, integraciones avanzadas
                y máxima seguridad para corporaciones que necesitan escalar sin límites.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Button asChild size="lg" className="bg-slate-600 hover:bg-slate-700">
                  <Link href="/contacto">
                    Solicitar demo enterprise <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-slate-600 text-slate-600 hover:bg-slate-50">
                  <Link href="/contacto">
                    Hablar con especialista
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

            {/* Corporate dashboard placeholder */}
            <div className="relative">
              <div className="bg-white rounded-xl shadow-2xl p-6 border">
                <div className="bg-gradient-to-br from-slate-50 to-gray-50 rounded-lg h-96 flex items-center justify-center">
                  <div className="text-center text-slate-400">
                    <Building2 className="w-16 h-16 mx-auto mb-4 opacity-50" />
                    <p className="text-sm">Enterprise Dashboard</p>
                    <p className="text-xs mt-1">600x500px screenshot</p>
                  </div>
                </div>
              </div>

              {/* Floating corporate metrics */}
              <div className="absolute -top-4 -left-4 bg-white rounded-lg shadow-lg p-3 border">
                <div className="text-lg font-bold text-slate-600">15</div>
                <div className="text-xs text-gray-600">Filiales</div>
              </div>
              <div className="absolute top-8 -right-4 bg-white rounded-lg shadow-lg p-3 border">
                <div className="text-lg font-bold text-green-600">€125M</div>
                <div className="text-xs text-gray-600">Facturación total</div>
              </div>
              <div className="absolute -bottom-4 right-8 bg-white rounded-lg shadow-lg p-3 border">
                <div className="text-lg font-bold text-blue-600">1.2K</div>
                <div className="text-xs text-gray-600">Usuarios activos</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Corporate Challenges Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Desafíos únicos de las grandes corporaciones
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Entendemos la complejidad de gestionar grandes organizaciones
              y hemos diseñado soluciones enterprise específicas.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {challenges.map((challenge, index) => {
              const Icon = challenge.icon;
              return (
                <div key={index} className="bg-gray-50 rounded-xl p-8">
                  <div className="flex items-start mb-6">
                    <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                      <Icon className="w-6 h-6 text-red-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        {challenge.title}
                      </h3>
                      <p className="text-gray-600 mb-4">
                        {challenge.description}
                      </p>
                    </div>
                  </div>
                  <div className="bg-green-50 border-l-4 border-green-400 p-4 rounded">
                    <div className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                      <p className="text-green-700 font-medium">
                        <span className="font-semibold">Solución enterprise:</span> {challenge.solution}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Enterprise Solution Blocks */}
      {enterpriseBlocks.map((block, index) => {
        const Icon = block.icon;
        const isEven = index % 2 === 0;

        return (
          <section key={index} className={`py-20 ${isEven ? 'bg-gray-50' : 'bg-white'}`}>
            <div className="container mx-auto px-4">
              <div className={`grid lg:grid-cols-2 gap-16 items-center ${!isEven ? 'lg:grid-flow-col-dense' : ''}`}>
                <div className={!isEven ? 'lg:col-start-2' : ''}>
                  <div className="flex items-center mb-6">
                    <Icon className="w-12 h-12 text-slate-600 mr-4" />
                    <div>
                      <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                        {block.title}
                      </h2>
                      <p className="text-lg text-slate-600 font-medium mt-2">
                        {block.subtitle}
                      </p>
                    </div>
                  </div>

                  <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                    {block.description}
                  </p>

                  <div className="space-y-4 mb-8">
                    {block.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <Button asChild className="bg-slate-600 hover:bg-slate-700">
                    <Link href="/contacto">
                      Solicitar demo <ArrowRight className="ml-2 w-4 h-4" />
                    </Link>
                  </Button>
                </div>

                <div className={!isEven ? 'lg:col-start-1 lg:row-start-1' : ''}>
                  <div className="bg-white rounded-2xl p-8 shadow-lg border">
                    <div className="bg-gray-50 rounded-xl h-80 flex items-center justify-center">
                      <div className="text-center text-gray-400">
                        <Icon className="w-16 h-16 mx-auto mb-4 opacity-50" />
                        <p className="text-sm">{block.image}</p>
                        <p className="text-xs mt-1">600x320px screenshot</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* Corporate Industries */}
      <section className="py-20 bg-slate-600">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Solución enterprise para cualquier industria
            </h2>
            <p className="text-lg text-slate-100 max-w-3xl mx-auto">
              Nuestra plataforma se adapta a las necesidades específicas de grandes corporaciones
              en diferentes sectores industriales.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-6 mb-12">
              {corporateIndustries.map((industry, index) => (
                <div key={index} className="flex items-center bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                  <CheckCircle className="w-6 h-6 text-slate-300 mr-4 flex-shrink-0" />
                  <span className="text-white font-medium">{industry}</span>
                </div>
              ))}
            </div>

            <div className="text-center">
              <h3 className="text-xl font-bold text-white mb-8">
                Funcionalidades enterprise completas
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                {enterpriseFeatures.map((feature, index) => (
                  <div key={index} className="flex items-center bg-white/5 rounded-lg p-3">
                    <CheckCircle className="w-5 h-5 text-slate-300 mr-3 flex-shrink-0" />
                    <span className="text-slate-100 text-sm">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Corporate Testimonial */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl p-12 shadow-lg border">
              <div className="text-center mb-8">
                <div className="w-20 h-20 bg-slate-200 rounded-full mx-auto mb-6 flex items-center justify-center">
                  <Target className="w-10 h-10 text-slate-600" />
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
                    {testimonial.employees} • {testimonial.companies}
                  </div>
                </div>
              </div>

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

      {/* Enterprise CTA */}
      <section className="py-20 bg-gradient-to-r from-slate-700 to-gray-700">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Transforma tu corporación con tecnología enterprise
          </h2>
          <p className="text-lg text-slate-200 mb-8 max-w-2xl mx-auto">
            Únete a las grandes corporaciones que ya han escalado su gestión empresarial
            con nuestra plataforma enterprise de clase mundial.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button asChild size="lg" variant="secondary" className="bg-white text-slate-700 hover:bg-gray-50">
              <Link href="/contacto">
                Solicitar demo enterprise
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-gray-300 text-slate-700 hover:bg-slate-700 hover:text-white hover:border-slate-700 transition-all duration-300 hover:shadow-lg hover:shadow-slate-700/25 hover:scale-105">
              <Link href="/contacto">
                Hablar con especialista
              </Link>
            </Button>
          </div>
          <p className="text-sm text-slate-300">
            Demo personalizada • Análisis de requisitos • Account manager dedicado • SLA garantizado
          </p>
        </div>
      </section>
    </div>
  );
}