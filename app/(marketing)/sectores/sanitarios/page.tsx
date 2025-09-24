import { Metadata } from "next";
import {
  Heart,
  UserCheck,
  Calendar,
  FileText,
  Shield,
  Stethoscope,
  CheckCircle,
  ArrowRight,
  TrendingUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Software para Centros Sanitarios | Axiomaprint - Gestión Médica Integral",
  description: "Solución completa para clínicas, consultas y centros médicos. Gestión de pacientes, citas, historiales médicos y facturación sanitaria.",
};

const features = [
  {
    icon: UserCheck,
    title: "Gestión integral de pacientes",
    description: "Base de datos completa con historiales médicos, tratamientos y seguimiento personalizado de cada paciente."
  },
  {
    icon: Calendar,
    title: "Sistema de citas avanzado",
    description: "Agenda médica inteligente con recordatorios automáticos, gestión de salas y optimización de horarios."
  },
  {
    icon: FileText,
    title: "Facturación sanitaria especializada",
    description: "Facturación adaptada al sector sanitario con códigos CIE-10, seguros médicos y mutuas."
  },
  {
    icon: Shield,
    title: "Protección de datos sanitarios",
    description: "Cumplimiento RGPD y normativa sanitaria con máxima seguridad en el tratamiento de datos médicos."
  },
  {
    icon: Stethoscope,
    title: "Historiales médicos digitales",
    description: "Digitalización completa de historiales con acceso rápido y compartición segura entre profesionales."
  },
  {
    icon: TrendingUp,
    title: "Análisis de rendimiento clínico",
    description: "Métricas de ocupación, rentabilidad por servicio y análisis de eficiencia operativa."
  }
];

const healthcareBlocks = [
  {
    icon: UserCheck,
    title: "Gestión completa de pacientes",
    subtitle: "Expedientes digitales seguros y accesibles",
    description: "Sistema integral para gestionar toda la información de tus pacientes: datos personales, historial médico, tratamientos y seguimientos de forma segura y organizada.",
    features: [
      "Ficha completa del paciente con datos médicos y administrativos.",
      "Historial médico digital con acceso desde cualquier dispositivo.",
      "Gestión de alergias, medicaciones y antecedentes médicos.",
      "Seguimiento de tratamientos y evolución del paciente.",
      "Compartición segura de información entre profesionales."
    ],
    image: "gestion-pacientes.jpg"
  },
  {
    icon: Calendar,
    title: "Agenda médica inteligente",
    subtitle: "Optimización completa de tu tiempo y recursos",
    description: "Sistema avanzado de gestión de citas que optimiza tu agenda, reduce las ausencias y mejora la experiencia del paciente.",
    features: [
      "Agenda personalizable por profesional y especialidad.",
      "Recordatorios automáticos por SMS, email y WhatsApp.",
      "Gestión de listas de espera y cancelaciones de última hora.",
      "Bloqueo de horarios por procedimientos especiales.",
      "Estadísticas de puntualidad y ocupación de la agenda."
    ],
    image: "agenda-medica.jpg"
  },
  {
    icon: FileText,
    title: "Facturación sanitaria especializada",
    subtitle: "Facturación precisa para el sector sanitario",
    description: "Sistema de facturación diseñado específicamente para el sector sanitario con códigos médicos, seguros y mutuas integradas.",
    features: [
      "Códigos CIE-10 y procedimientos médicos predefinidos.",
      "Integración con seguros médicos y mutuas laborales.",
      "Facturación por acto médico o por tratamientos completos.",
      "Gestión de copagos y franquicias de seguros.",
      "Informes financieros específicos del sector sanitario."
    ],
    image: "facturacion-sanitaria.jpg"
  },
  {
    icon: Shield,
    title: "Seguridad y privacidad médica",
    subtitle: "Máxima protección de datos sanitarios",
    description: "Cumplimiento total de la normativa de protección de datos sanitarios con medidas de seguridad específicas para el sector médico.",
    features: [
      "Cumplimiento total del RGPD y normativa sanitaria.",
      "Cifrado avanzado de datos médicos sensibles.",
      "Control de acceso por roles y especialidades médicas.",
      "Auditoría completa de accesos a historiales médicos.",
      "Backup automático y recuperación de desastres."
    ],
    image: "seguridad-medica.jpg"
  }
];

const benefits = [
  { metric: "50%", description: "Reducción tiempo administrativo" },
  { metric: "30%", description: "Menos ausencias a citas" },
  { metric: "40%", description: "Mejora eficiencia consultas" },
  { metric: "98%", description: "Satisfacción pacientes" }
];

const testimonial = {
  quote: "Axiomaprint ha revolucionado la gestión de nuestra clínica. La agenda inteligente ha reducido las ausencias en un 30% y el sistema de historiales digitales nos permite ofrecer un servicio mucho más personalizado. Es imprescindible para cualquier centro sanitario moderno.",
  name: "Dra. Carmen Vázquez",
  position: "Directora Médica",
  company: "Clínica Santa Ana",
  employees: "25 profesionales",
  patients: "5.000+ pacientes"
};

const healthcareFeatures = [
  "Gestión completa de pacientes y expedientes",
  "Agenda médica con recordatorios automáticos",
  "Historiales médicos digitales seguros",
  "Facturación sanitaria especializada",
  "Integración con seguros médicos y mutuas",
  "Códigos CIE-10 y procedimientos médicos",
  "Gestión de salas y recursos médicos",
  "Cumplimiento RGPD y normativa sanitaria",
  "Análisis de ocupación y rentabilidad",
  "Comunicación automática con pacientes",
  "Gestión de recetas y prescripciones",
  "Reportes médicos y estadísticas clínicas"
];

export default function SanitariosPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-cyan-50 to-teal-50 pt-32 pb-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium mb-6">
                <Heart className="w-4 h-4 mr-2" />
                Sector Sanitario
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                Gestión integral para
                <span className="text-blue-600"> centros sanitarios</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Optimiza tu clínica o consultorio con gestión completa de pacientes, agenda médica inteligente,
                historiales digitales y facturación sanitaria especializada.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700">
                  <Link href="/portal/register">
                    Probar gratis 30 días <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50">
                  <Link href="/contacto">
                    Demo para clínicas
                  </Link>
                </Button>
              </div>

              <div className="grid grid-cols-2 gap-6">
                {benefits.slice(0, 2).map((benefit, index) => (
                  <div key={index} className="text-center">
                    <div className="text-2xl font-bold text-blue-600 mb-1">
                      {benefit.metric}
                    </div>
                    <div className="text-sm text-gray-600">
                      {benefit.description}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Healthcare dashboard placeholder */}
            <div className="relative">
              <div className="bg-white rounded-xl shadow-2xl p-6 border">
                <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg h-96 flex items-center justify-center">
                  <div className="text-center text-blue-400">
                    <Heart className="w-16 h-16 mx-auto mb-4 opacity-50" />
                    <p className="text-sm">Healthcare Dashboard</p>
                    <p className="text-xs mt-1">600x500px screenshot</p>
                  </div>
                </div>
              </div>

              {/* Floating healthcare metrics */}
              <div className="absolute -top-4 -left-4 bg-white rounded-lg shadow-lg p-3 border">
                <div className="text-lg font-bold text-blue-600">3.2K</div>
                <div className="text-xs text-gray-600">Pacientes activos</div>
              </div>
              <div className="absolute top-8 -right-4 bg-white rounded-lg shadow-lg p-3 border">
                <div className="text-lg font-bold text-green-600">245</div>
                <div className="text-xs text-gray-600">Citas semana</div>
              </div>
              <div className="absolute -bottom-4 right-8 bg-white rounded-lg shadow-lg p-3 border">
                <div className="text-lg font-bold text-purple-600">95%</div>
                <div className="text-xs text-gray-600">Ocupación agenda</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Tecnología médica para centros modernos
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Herramientas diseñadas específicamente para mejorar la gestión de clínicas,
              consultorios y centros médicos especializados.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="p-6 rounded-xl border border-gray-200 hover:shadow-lg hover:border-blue-300 transition-all group">
                  <Icon className="w-10 h-10 text-blue-600 mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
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
      </section>

      {/* Detailed Healthcare Blocks */}
      {healthcareBlocks.map((block, index) => {
        const Icon = block.icon;
        const isEven = index % 2 === 0;

        return (
          <section key={index} className={`py-20 ${isEven ? 'bg-gray-50' : 'bg-white'}`}>
            <div className="container mx-auto px-4">
              <div className={`grid lg:grid-cols-2 gap-16 items-center ${!isEven ? 'lg:grid-flow-col-dense' : ''}`}>
                <div className={!isEven ? 'lg:col-start-2' : ''}>
                  <div className="flex items-center mb-6">
                    <Icon className="w-12 h-12 text-blue-600 mr-4" />
                    <div>
                      <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                        {block.title}
                      </h2>
                      <p className="text-lg text-blue-600 font-medium mt-2">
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

                  <Button asChild className="bg-blue-600 hover:bg-blue-700">
                    <Link href="/portal/register">
                      Empezar gratis <ArrowRight className="ml-2 w-4 h-4" />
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

      {/* Healthcare Features List */}
      <section className="py-20 bg-blue-600">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Plataforma completa para centros sanitarios
            </h2>
            <p className="text-lg text-blue-100 max-w-3xl mx-auto">
              Funcionalidades diseñadas específicamente para las necesidades
              del sector sanitario con máxima seguridad y cumplimiento normativo.
            </p>
          </div>

          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
            {healthcareFeatures.map((feature, index) => (
              <div key={index} className="flex items-center bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                <CheckCircle className="w-6 h-6 text-blue-300 mr-4 flex-shrink-0" />
                <span className="text-white font-medium">{feature}</span>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg" variant="secondary" className="bg-white text-blue-600 hover:bg-gray-50 text-lg px-8 py-4">
              <Link href="/sectores">
                Ver todos los sectores <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl p-12 shadow-lg border">
              <div className="text-center mb-8">
                <div className="w-20 h-20 bg-blue-200 rounded-full mx-auto mb-6 flex items-center justify-center">
                  <Stethoscope className="w-10 h-10 text-blue-600" />
                </div>

                <blockquote className="text-xl text-gray-700 mb-6 italic leading-relaxed">
                  "{testimonial.quote}"
                </blockquote>

                <div>
                  <div className="font-semibold text-gray-900 text-lg">
                    {testimonial.name}
                  </div>
                  <div className="text-blue-600 font-medium">
                    {testimonial.position} • {testimonial.company}
                  </div>
                  <div className="text-gray-600 text-sm">
                    {testimonial.employees} • {testimonial.patients}
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-4 gap-6">
                {benefits.map((benefit, index) => (
                  <div key={index} className="text-center">
                    <div className="text-2xl font-bold text-blue-600 mb-1">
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
      <section className="py-20 bg-gradient-to-r from-blue-600 to-cyan-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Moderniza tu centro sanitario hoy mismo
          </h2>
          <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto">
            Únete a clínicas y consultorios que ya han digitalizado su gestión
            y han mejorado significativamente la atención al paciente.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button asChild size="lg" variant="secondary" className="bg-white text-blue-600 hover:bg-gray-50">
              <Link href="/portal/register">
                Empezar gratis ahora
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-gray-300 text-blue-600 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all duration-300 hover:shadow-lg hover:shadow-blue-600/25 hover:scale-105">
              <Link href="/contacto">
                Demo para clínicas
              </Link>
            </Button>
          </div>
          <p className="text-sm text-blue-200">
            30 días gratis • Cumplimiento RGPD • Soporte especializado
          </p>
        </div>
      </section>
    </div>
  );
}