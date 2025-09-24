import { Metadata } from "next";
import {
  Package,
  BarChart3,
  AlertTriangle,
  Truck,
  QrCode,
  TrendingUp,
  CheckCircle,
  ArrowRight,
  Warehouse,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Gestión de Inventario Inteligente | Axiomaprint - Control total de stock",
  description: "Sistema de inventario integrado con IA. Control de stock, alertas automáticas, análisis de rotación y optimización de compras en tiempo real.",
};

const features = [
  {
    icon: Package,
    title: "Control de stock en tiempo real",
    description: "Seguimiento automático de entradas y salidas con actualización instantánea de niveles de inventario."
  },
  {
    icon: AlertTriangle,
    title: "Alertas inteligentes",
    description: "Notificaciones automáticas de stock mínimo, productos sin movimiento y oportunidades de reposición."
  },
  {
    icon: BarChart3,
    title: "Análisis de rotación",
    description: "Identifica productos de alta y baja rotación para optimizar compras y liberar capital inmovilizado."
  },
  {
    icon: QrCode,
    title: "Códigos QR y códigos de barras",
    description: "Genera automáticamente códigos únicos para facilitar el control y trazabilidad de productos."
  },
  {
    icon: TrendingUp,
    title: "Predicción de demanda con IA",
    description: "Algoritmos que predicen la demanda futura basándose en históricos y tendencias estacionales."
  },
  {
    icon: Truck,
    title: "Gestión de proveedores",
    description: "Control de pedidos, plazos de entrega y evaluación de rendimiento de proveedores."
  }
];

const inventoryBlocks = [
  {
    icon: Package,
    title: "Control de stock inteligente",
    subtitle: "Visibilidad total de tu inventario en tiempo real",
    description: "Sistema avanzado que rastrea automáticamente cada movimiento de inventario, desde compras hasta ventas, manteniendo siempre actualizado el stock disponible.",
    features: [
      "Actualización automática con cada venta y compra.",
      "Múltiples ubicaciones y almacenes de forma centralizada.",
      "Trazabilidad completa de lotes y números de serie.",
      "Valoración de stock por FIFO, LIFO o precio medio.",
      "Integración automática con facturación y contabilidad."
    ],
    image: "control-stock.jpg"
  },
  {
    icon: AlertTriangle,
    title: "Alertas y automatización inteligente",
    subtitle: "Nunca te quedes sin stock ni tengas exceso",
    description: "Sistema de alertas que te notifica proactivamente cuando necesitas actuar: reposiciones, productos sin movimiento, o excesos de inventario.",
    features: [
      "Alertas personalizables de stock mínimo y máximo.",
      "Identificación automática de productos obsoletos.",
      "Sugerencias de compra basadas en análisis predictivo.",
      "Notificaciones de productos próximos a caducar.",
      "Alertas de variaciones de precio de proveedores."
    ],
    image: "alertas-inventario.jpg"
  },
  {
    icon: BarChart3,
    title: "Análisis avanzado de rotación",
    subtitle: "Optimiza tu inventario con datos reales",
    description: "Análisis profundo del comportamiento de tus productos para tomar decisiones inteligentes sobre qué comprar, cuándo y en qué cantidad.",
    features: [
      "Análisis ABC de productos por valor y rotación.",
      "Identificación de productos estrella y de baja rotación.",
      "Cálculo automático de punto de reposición óptimo.",
      "Análisis de estacionalidad y tendencias de demanda.",
      "ROI por producto y categoría de inventario."
    ],
    image: "analisis-rotacion.jpg"
  },
  {
    icon: TrendingUp,
    title: "Predicción de demanda con IA",
    subtitle: "Compra lo justo en el momento perfecto",
    description: "Inteligencia artificial que aprende de tus patrones de venta para predecir con precisión qué productos necesitarás y cuándo.",
    features: [
      "Predicción de demanda basada en históricos de venta.",
      "Análisis de tendencias estacionales y promocionales.",
      "Optimización automática de niveles de inventario.",
      "Planificación de compras con lead times de proveedores.",
      "Simulación de escenarios de demanda futura."
    ],
    image: "prediccion-demanda.jpg"
  }
];

const benefits = [
  { metric: "40%", description: "Reducción costes inventario" },
  { metric: "95%", description: "Precisión control stock" },
  { metric: "60%", description: "Menos roturas stock" },
  { metric: "30%", description: "Mejora rotación productos" }
];

const testimonial = {
  quote: "Desde que implementamos el sistema de inventario de Axiomaprint, hemos reducido nuestro stock muerto en un 45% y nunca más hemos perdido una venta por falta de producto. Las predicciones de la IA son increíblemente precisas.",
  name: "Carmen López",
  position: "Directora de Operaciones",
  company: "Distribuidora Central",
  employees: "85 empleados"
};

const inventoryFeatures = [
  "Control de stock en tiempo real",
  "Gestión multi-almacén centralizada",
  "Códigos QR y códigos de barras",
  "Alertas de stock mínimo/máximo",
  "Análisis de rotación de productos",
  "Predicción de demanda con IA",
  "Gestión de lotes y caducidades",
  "Valoración de inventario automática",
  "Integración con proveedores",
  "Trazabilidad completa de productos",
  "Reportes de obsolescencia",
  "Optimización de punto de reposición"
];

export default function InventarioPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 pt-32 pb-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-medium mb-6">
                <Package className="w-4 h-4 mr-2" />
                Inventario Inteligente
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                Control total de inventario
                <span className="text-orange-600"> con Inteligencia Artificial</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Optimiza tu inventario con IA predictiva. Control en tiempo real, alertas inteligentes
                y análisis que te ayudan a tomar las mejores decisiones de compra.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Button asChild size="lg" className="bg-orange-600 hover:bg-orange-700">
                  <Link href="/portal/register">
                    Probar gratis 30 días <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-orange-600 text-orange-600 hover:bg-orange-50">
                  <Link href="/contacto">
                    Ver demo en vivo
                  </Link>
                </Button>
              </div>

              <div className="grid grid-cols-2 gap-6">
                {benefits.slice(0, 2).map((benefit, index) => (
                  <div key={index} className="text-center">
                    <div className="text-2xl font-bold text-orange-600 mb-1">
                      {benefit.metric}
                    </div>
                    <div className="text-sm text-gray-600">
                      {benefit.description}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Inventory dashboard placeholder */}
            <div className="relative">
              <div className="bg-white rounded-xl shadow-2xl p-6 border">
                <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-lg h-96 flex items-center justify-center">
                  <div className="text-center text-orange-400">
                    <Package className="w-16 h-16 mx-auto mb-4 opacity-50" />
                    <p className="text-sm">Inventory Dashboard</p>
                    <p className="text-xs mt-1">600x500px screenshot</p>
                  </div>
                </div>
              </div>

              {/* Floating inventory metrics */}
              <div className="absolute -top-4 -left-4 bg-white rounded-lg shadow-lg p-3 border">
                <div className="text-lg font-bold text-orange-600">2.4K</div>
                <div className="text-xs text-gray-600">Productos stock</div>
              </div>
              <div className="absolute top-8 -right-4 bg-white rounded-lg shadow-lg p-3 border">
                <div className="text-lg font-bold text-green-600">€185K</div>
                <div className="text-xs text-gray-600">Valor inventario</div>
              </div>
              <div className="absolute -bottom-4 right-8 bg-white rounded-lg shadow-lg p-3 border">
                <div className="text-lg font-bold text-red-600">12</div>
                <div className="text-xs text-gray-600">Alertas stock</div>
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
              Funcionalidades avanzadas de inventario
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Todo lo que necesitas para mantener el control perfecto de tu stock
              y optimizar tus decisiones de compra.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="p-6 rounded-xl border border-gray-200 hover:shadow-lg hover:border-orange-300 transition-all group">
                  <Icon className="w-10 h-10 text-orange-600 mb-4 group-hover:scale-110 transition-transform" />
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

      {/* Detailed Inventory Blocks */}
      {inventoryBlocks.map((block, index) => {
        const Icon = block.icon;
        const isEven = index % 2 === 0;

        return (
          <section key={index} className={`py-20 ${isEven ? 'bg-gray-50' : 'bg-white'}`}>
            <div className="container mx-auto px-4">
              <div className={`grid lg:grid-cols-2 gap-16 items-center ${!isEven ? 'lg:grid-flow-col-dense' : ''}`}>
                <div className={!isEven ? 'lg:col-start-2' : ''}>
                  <div className="flex items-center mb-6">
                    <Icon className="w-12 h-12 text-orange-600 mr-4" />
                    <div>
                      <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                        {block.title}
                      </h2>
                      <p className="text-lg text-orange-600 font-medium mt-2">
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

                  <Button asChild className="bg-orange-600 hover:bg-orange-700">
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

      {/* Inventory Features List */}
      <section className="py-20 bg-orange-600">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Sistema completo de gestión de inventario
            </h2>
            <p className="text-lg text-orange-100 max-w-3xl mx-auto">
              Funcionalidades diseñadas para darte control total sobre tu inventario
              y optimizar cada decisión de compra.
            </p>
          </div>

          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
            {inventoryFeatures.map((feature, index) => (
              <div key={index} className="flex items-center bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                <CheckCircle className="w-6 h-6 text-orange-300 mr-4 flex-shrink-0" />
                <span className="text-white font-medium">{feature}</span>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg" variant="secondary" className="bg-white text-orange-600 hover:bg-gray-50 text-lg px-8 py-4">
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
                <div className="w-20 h-20 bg-orange-200 rounded-full mx-auto mb-6 flex items-center justify-center">
                  <Warehouse className="w-10 h-10 text-orange-600" />
                </div>

                <blockquote className="text-xl text-gray-700 mb-6 italic leading-relaxed">
                  "{testimonial.quote}"
                </blockquote>

                <div>
                  <div className="font-semibold text-gray-900 text-lg">
                    {testimonial.name}
                  </div>
                  <div className="text-orange-600 font-medium">
                    {testimonial.position} • {testimonial.company}
                  </div>
                  <div className="text-gray-600 text-sm">
                    {testimonial.employees}
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-4 gap-6">
                {benefits.map((benefit, index) => (
                  <div key={index} className="text-center">
                    <div className="text-2xl font-bold text-orange-600 mb-1">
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
      <section className="py-20 bg-gradient-to-r from-orange-600 to-amber-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Optimiza tu inventario con IA hoy mismo
          </h2>
          <p className="text-lg text-orange-100 mb-8 max-w-2xl mx-auto">
            Únete a empresas que ya han optimizado su inventario y han reducido
            significativamente sus costes de almacenamiento.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button asChild size="lg" variant="secondary" className="bg-white text-orange-600 hover:bg-gray-50">
              <Link href="/portal/register">
                Empezar gratis ahora
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-gray-300 text-orange-600 hover:bg-orange-600 hover:text-white hover:border-orange-600 transition-all duration-300 hover:shadow-lg hover:shadow-orange-600/25 hover:scale-105">
              <Link href="/contacto">
                Ver demo personalizada
              </Link>
            </Button>
          </div>
          <p className="text-sm text-orange-200">
            30 días gratis • IA predictiva • Alertas inteligentes
          </p>
        </div>
      </section>
    </div>
  );
}