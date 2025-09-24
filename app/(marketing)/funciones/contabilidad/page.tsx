import { Metadata } from "next";
import {
  Calculator,
  BarChart3,
  FileSpreadsheet,
  Calendar,
  Shield,
  CheckCircle,
  ArrowRight,
  BookOpen,
  Euro,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contabilidad Automatizada | Axiomaprint - IA para Gestión Financiera",
  description: "Automatiza tu contabilidad con IA. Conciliación bancaria, libros contables automáticos, informes fiscales y análisis financiero en tiempo real.",
};

const features = [
  {
    icon: Calculator,
    title: "Contabilidad automatizada con IA",
    description: "Automatiza asientos contables, conciliación bancaria y clasificación de gastos usando inteligencia artificial."
  },
  {
    icon: FileSpreadsheet,
    title: "Libros contables automáticos",
    description: "Genera automáticamente libro diario, mayor y balance de situación cumpliendo normativas fiscales."
  },
  {
    icon: BarChart3,
    title: "Informes financieros en tiempo real",
    description: "Accede a P&L, balance, flujo de caja y ratios financieros actualizados automáticamente."
  },
  {
    icon: Euro,
    title: "Conciliación bancaria inteligente",
    description: "Conecta con tu banco y concilia automáticamente movimientos con facturas y gastos existentes."
  },
  {
    icon: Calendar,
    title: "Cierre contable simplificado",
    description: "Realiza cierres mensuales y anuales de forma automática con todas las validaciones necesarias."
  },
  {
    icon: Shield,
    title: "Cumplimiento fiscal garantizado",
    description: "Mantén tu contabilidad siempre al día con las últimas normativas fiscales y contables."
  }
];

const accountingBlocks = [
  {
    icon: Calculator,
    title: "IA que entiende tu contabilidad",
    subtitle: "Automatización inteligente de asientos contables",
    description: "Nuestra IA analiza cada transacción y genera automáticamente los asientos contables correctos, aprendiendo de tus patrones de negocio para mejorar continuamente.",
    features: [
      "Clasificación automática de ingresos y gastos por categorías.",
      "Detección de patrones en transacciones recurrentes.",
      "Sugerencias inteligentes para cuentas contables.",
      "Validación automática de asientos según normativas.",
      "Corrección de errores con retroalimentación del usuario."
    ],
    image: "contabilidad-ia.jpg"
  },
  {
    icon: Euro,
    title: "Conciliación bancaria sin esfuerzo",
    subtitle: "Conecta con todos tus bancos automáticamente",
    description: "Conecta todas tus cuentas bancarias y tarjetas de crédito. La plataforma descarga automáticamente los movimientos y los concilia con facturas y gastos.",
    features: [
      "Conexión segura con más de 2.500 bancos españoles.",
      "Importación automática de movimientos bancarios.",
      "Conciliación inteligente con facturas emitidas y gastos.",
      "Detección de movimientos no conciliados para revisión.",
      "Histórico completo de todas las conciliaciones realizadas."
    ],
    image: "conciliacion-bancaria.jpg"
  },
  {
    icon: BarChart3,
    title: "Informes financieros profesionales",
    subtitle: "Datos actualizados en tiempo real",
    description: "Accede a todos los informes financieros que necesitas: balance de situación, cuenta de pérdidas y ganancias, y análisis de ratios financieros.",
    features: [
      "Balance de situación actualizado automáticamente.",
      "Cuenta de pérdidas y ganancias con comparativas.",
      "Análisis de ratios de liquidez, rentabilidad y solvencia.",
      "Evolución de márgenes y rentabilidad por períodos.",
      "Exportación a Excel, PDF y otros formatos estándar."
    ],
    image: "informes-financieros.jpg"
  },
  {
    icon: FileSpreadsheet,
    title: "Libros oficiales automatizados",
    subtitle: "Cumplimiento fiscal sin complicaciones",
    description: "Genera automáticamente todos los libros contables oficiales requeridos por la normativa fiscal española, siempre actualizados y listos para auditorías.",
    features: [
      "Libro diario con todos los asientos ordenados cronológicamente.",
      "Libro mayor con movimientos por cuenta contable.",
      "Libro de inventarios y cuentas anuales automatizado.",
      "Validaciones automáticas de cuadre contable.",
      "Exportación oficial para presentación en organismos fiscales."
    ],
    image: "libros-contables.jpg"
  }
];

const benefits = [
  { metric: "95%", description: "Reducción tiempo contabilidad" },
  { metric: "100%", description: "Precisión en cálculos" },
  { metric: "80%", description: "Menos errores contables" },
  { metric: "24/7", description: "Informes disponibles" }
];

const testimonial = {
  quote: "Axiomaprint ha revolucionado nuestra contabilidad. Lo que antes nos tomaba días, ahora se hace automáticamente. Los informes siempre están al día y podemos tomar decisiones basadas en datos reales.",
  name: "Isabel Ruiz",
  position: "Directora Financiera",
  company: "Servicios Profesionales Madrid",
  employees: "45 empleados"
};

const complianceFeatures = [
  "Plan General Contable español",
  "Normativas fiscales actualizadas",
  "Verifactu y SII integrado",
  "Auditorías preparadas automáticamente",
  "RGPD y protección de datos",
  "Backup automático en la nube",
  "Trazabilidad completa de cambios",
  "Validaciones de integridad contable"
];

export default function ContabilidadPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50 pt-32 pb-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full text-sm font-medium mb-6">
                <Calculator className="w-4 h-4 mr-2" />
                Contabilidad Inteligente
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                Contabilidad automatizada
                <span className="text-emerald-600"> con Inteligencia Artificial</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Olvídate de introducir asientos manualmente. Nuestra IA se encarga de toda tu
                contabilidad mientras tú te centras en hacer crecer tu negocio.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Button asChild size="lg" className="bg-emerald-600 hover:bg-emerald-700">
                  <Link href="/portal/register">
                    Probar gratis 30 días <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-emerald-600 text-emerald-600 hover:bg-emerald-50">
                  <Link href="/contacto">
                    Ver demo en vivo
                  </Link>
                </Button>
              </div>

              <div className="grid grid-cols-2 gap-6">
                {benefits.slice(0, 2).map((benefit, index) => (
                  <div key={index} className="text-center">
                    <div className="text-2xl font-bold text-emerald-600 mb-1">
                      {benefit.metric}
                    </div>
                    <div className="text-sm text-gray-600">
                      {benefit.description}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Accounting dashboard placeholder */}
            <div className="relative">
              <div className="bg-white rounded-xl shadow-2xl p-6 border">
                <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-lg h-96 flex items-center justify-center">
                  <div className="text-center text-emerald-400">
                    <Calculator className="w-16 h-16 mx-auto mb-4 opacity-50" />
                    <p className="text-sm">Accounting Dashboard</p>
                    <p className="text-xs mt-1">600x500px screenshot</p>
                  </div>
                </div>
              </div>

              {/* Floating accounting metrics */}
              <div className="absolute -top-4 -left-4 bg-white rounded-lg shadow-lg p-3 border">
                <div className="text-lg font-bold text-emerald-600">€45.8K</div>
                <div className="text-xs text-gray-600">Balance actual</div>
              </div>
              <div className="absolute top-8 -right-4 bg-white rounded-lg shadow-lg p-3 border">
                <div className="text-lg font-bold text-blue-600">95%</div>
                <div className="text-xs text-gray-600">Conciliado</div>
              </div>
              <div className="absolute -bottom-4 right-8 bg-white rounded-lg shadow-lg p-3 border">
                <div className="text-lg font-bold text-purple-600">12</div>
                <div className="text-xs text-gray-600">Asientos hoy</div>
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
              Funcionalidades contables avanzadas
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Todo lo que necesitas para mantener tu contabilidad perfecta y cumplir
              con todas las obligaciones fiscales.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="p-6 rounded-xl border border-gray-200 hover:shadow-lg hover:border-emerald-300 transition-all group">
                  <Icon className="w-10 h-10 text-emerald-600 mb-4 group-hover:scale-110 transition-transform" />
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

      {/* Detailed Functionality Blocks */}
      {accountingBlocks.map((block, index) => {
        const Icon = block.icon;
        const isEven = index % 2 === 0;

        return (
          <section key={index} className={`py-20 ${isEven ? 'bg-gray-50' : 'bg-white'}`}>
            <div className="container mx-auto px-4">
              <div className={`grid lg:grid-cols-2 gap-16 items-center ${!isEven ? 'lg:grid-flow-col-dense' : ''}`}>
                <div className={!isEven ? 'lg:col-start-2' : ''}>
                  <div className="flex items-center mb-6">
                    <Icon className="w-12 h-12 text-emerald-600 mr-4" />
                    <div>
                      <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                        {block.title}
                      </h2>
                      <p className="text-lg text-emerald-600 font-medium mt-2">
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

                  <Button asChild className="bg-emerald-600 hover:bg-emerald-700">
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

      {/* Compliance Section */}
      <section className="py-20 bg-emerald-600">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Cumplimiento fiscal garantizado
            </h2>
            <p className="text-lg text-emerald-100 max-w-3xl mx-auto">
              Mantén tu contabilidad siempre al día con las normativas españolas y europeas.
              Sin sorpresas en inspecciones o auditorías.
            </p>
          </div>

          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
            {complianceFeatures.map((feature, index) => (
              <div key={index} className="flex items-center bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                <CheckCircle className="w-6 h-6 text-emerald-300 mr-4 flex-shrink-0" />
                <span className="text-white font-medium">{feature}</span>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg" variant="secondary" className="bg-white text-emerald-600 hover:bg-gray-50 text-lg px-8 py-4">
              <Link href="/funciones">
                Ver todas las funciones <ArrowRight className="ml-2 w-5 h-5" />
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
                {/* Testimonial photo placeholder */}
                <div className="w-20 h-20 bg-emerald-200 rounded-full mx-auto mb-6 flex items-center justify-center">
                  <BookOpen className="w-10 h-10 text-emerald-600" />
                </div>

                <blockquote className="text-xl text-gray-700 mb-6 italic leading-relaxed">
                  "{testimonial.quote}"
                </blockquote>

                <div>
                  <div className="font-semibold text-gray-900 text-lg">
                    {testimonial.name}
                  </div>
                  <div className="text-emerald-600 font-medium">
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
                    <div className="text-2xl font-bold text-emerald-600 mb-1">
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
      <section className="py-20 bg-gradient-to-r from-emerald-600 to-teal-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Automatiza tu contabilidad hoy mismo
          </h2>
          <p className="text-lg text-emerald-100 mb-8 max-w-2xl mx-auto">
            Únete a miles de empresas que ya han automatizado su contabilidad
            y se han liberado de tareas repetitivas.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button asChild size="lg" variant="secondary" className="bg-white text-emerald-600 hover:bg-gray-50">
              <Link href="/portal/register">
                Empezar gratis ahora
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-gray-300 text-emerald-600 hover:bg-emerald-600 hover:text-white hover:border-emerald-600 transition-all duration-300 hover:shadow-lg hover:shadow-emerald-600/25 hover:scale-105">
              <Link href="/contacto">
                Hablar con un experto
              </Link>
            </Button>
          </div>
          <p className="text-sm text-emerald-200">
            30 días gratis • IA incluida • Soporte especializado
          </p>
        </div>
      </section>
    </div>
  );
}