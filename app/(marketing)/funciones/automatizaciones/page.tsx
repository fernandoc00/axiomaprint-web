import { Metadata } from "next"
import {
  Zap,
  Workflow,
  Clock,
  Bot,
  Target,
  GitBranch,
  Play,
  Settings,
  ArrowRight,
  CheckCircle,
  Calendar,
  Mail,
  Bell,
  FileText,
  Users,
  Database,
  Filter,
  Repeat,
  Timer,
  Brain,
  AlertTriangle,
  TrendingUp
} from "lucide-react"

export const metadata: Metadata = {
  title: "Automatizaciones | Axiomaprint - Workflows Inteligentes",
  description: "Automatiza procesos empresariales complejos sin código. Workflows inteligentes, triggers automáticos y reglas de negocio que ahorran horas de trabajo manual.",
}

const automationFeatures = [
  {
    icon: Workflow,
    title: "Visual Workflow Builder",
    description: "Diseña flujos complejos con nuestro editor visual drag & drop sin escribir código.",
    capabilities: ["Editor visual", "Drag & drop", "Templates predefinidos", "Validación en vivo"]
  },
  {
    icon: Bot,
    title: "IA Integrada",
    description: "Automatizaciones inteligentes que aprenden y se optimizan automáticamente.",
    capabilities: ["Machine learning", "Optimización auto", "Detección patrones", "Sugerencias IA"]
  },
  {
    icon: Target,
    title: "Triggers Avanzados",
    description: "Activa workflows por tiempo, eventos, condiciones o cambios en datos.",
    capabilities: ["Triggers temporales", "Event-based", "Condicionales", "Webhooks"]
  },
  {
    icon: GitBranch,
    title: "Lógica Compleja",
    description: "Condiciones múltiples, bucles, decisiones y ramificaciones avanzadas.",
    capabilities: ["If/else", "Bucles", "Switch/case", "Parallel processing"]
  },
  {
    icon: Database,
    title: "Manipulación de Datos",
    description: "Transforma, filtra y procesa datos automáticamente entre sistemas.",
    capabilities: ["Data mapping", "Transformaciones", "Validaciones", "Bulk operations"]
  },
  {
    icon: Bell,
    title: "Notificaciones Inteligentes",
    description: "Sistema avanzado de alertas y notificaciones multi-canal.",
    capabilities: ["Multi-canal", "Escalado automático", "Filtros smart", "Templates dinámicos"]
  }
]

const automationTemplates = [
  {
    category: "Facturación Automática",
    description: "Automatiza el ciclo completo de facturación",
    workflows: [
      {
        name: "Facturación Recurrente",
        trigger: "Fecha programada",
        actions: ["Generar factura", "Enviar por email", "Registrar en contabilidad", "Actualizar siguiente fecha"],
        timesSaved: "5 horas/mes"
      },
      {
        name: "Seguimiento de Pagos",
        trigger: "Factura vencida",
        actions: ["Enviar recordatorio", "Escalado automático", "Bloqueo servicios", "Reporte gerencia"],
        timesSaved: "8 horas/mes"
      }
    ]
  },
  {
    category: "Gestión de Clientes",
    description: "Automatiza la relación con clientes",
    workflows: [
      {
        name: "Onboarding Clientes",
        trigger: "Cliente nuevo",
        actions: ["Enviar bienvenida", "Crear carpeta docs", "Asignar account manager", "Programar seguimiento"],
        timesSaved: "2 horas/cliente"
      },
      {
        name: "Detección de Churn",
        trigger: "Baja actividad",
        actions: ["Analizar comportamiento", "Activar retention", "Notificar comercial", "Crear task seguimiento"],
        timesSaved: "3 horas/día"
      }
    ]
  },
  {
    category: "Inventario Inteligente",
    description: "Optimiza la gestión de stock automáticamente",
    workflows: [
      {
        name: "Reposición Automática",
        trigger: "Stock mínimo",
        actions: ["Calcular pedido óptimo", "Enviar a proveedor", "Crear PO", "Notificar almacén"],
        timesSaved: "10 horas/semana"
      },
      {
        name: "Análisis ABC",
        trigger: "Fin de mes",
        actions: ["Clasificar productos", "Ajustar stock mínimo", "Reporte gerencia", "Actualizar precios"],
        timesSaved: "6 horas/mes"
      }
    ]
  },
  {
    category: "Reporting Automático",
    description: "Genera y distribuye reportes automáticamente",
    workflows: [
      {
        name: "Dashboard Ejecutivo",
        trigger: "Lunes 9:00 AM",
        actions: ["Consolidar KPIs", "Generar gráficos", "Enviar a directivos", "Publicar en portal"],
        timesSaved: "4 horas/semana"
      },
      {
        name: "Análisis Rentabilidad",
        trigger: "Fin de trimestre",
        actions: ["Calcular márgenes", "Analizar productos", "Comparar períodos", "Presentación automática"],
        timesSaved: "12 horas/trimestre"
      }
    ]
  }
]

const integrationTriggers = [
  {
    system: "E-commerce",
    triggers: [
      "Nuevo pedido confirmado",
      "Pago recibido",
      "Stock bajo umbral",
      "Producto sin stock"
    ]
  },
  {
    system: "CRM",
    triggers: [
      "Lead calificado",
      "Oportunidad ganada",
      "Cliente inactivo",
      "Renovación próxima"
    ]
  },
  {
    system: "Email Marketing",
    triggers: [
      "Email abierto",
      "Click en enlace",
      "Suscriptor nuevo",
      "Unsubscribe"
    ]
  },
  {
    system: "Contabilidad",
    triggers: [
      "Pago recibido",
      "Factura vencida",
      "Asiento contable",
      "Conciliación bancaria"
    ]
  }
]

const aiAutomations = [
  {
    title: "Clasificación Automática",
    description: "La IA clasifica automáticamente gastos, productos y contactos",
    example: "Facturas escaneadas → Categoría contable automática"
  },
  {
    title: "Predicción de Demanda",
    description: "Predice necesidades futuras y ajusta workflows automáticamente",
    example: "Historial ventas → Pedidos automáticos a proveedores"
  },
  {
    title: "Detección de Anomalías",
    description: "Identifica patrones inusuales y activa workflows de investigación",
    example: "Gastos atípicos → Workflow de aprobación automática"
  },
  {
    title: "Optimización de Procesos",
    description: "La IA mejora continuamente la eficiencia de tus workflows",
    example: "Análisis performance → Sugerencias de optimización"
  }
]

export default function AutomatizacionesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-white">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-orange-900 to-red-900 py-32">
        <div className="absolute inset-0 bg-grid-white/5"></div>
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
              Automatizaciones
            </h1>
            <p className="mt-6 text-lg leading-8 text-orange-200">
              Elimina el trabajo repetitivo para siempre. Workflows inteligentes
              que automatizan procesos complejos y liberan tiempo para lo importante.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <a
                href="/contacto"
                className="rounded-lg bg-white px-6 py-3 text-base font-semibold text-orange-900 shadow-sm hover:bg-orange-50 transition-colors"
              >
                Ver workflows
              </a>
              <a
                href="/precios"
                className="text-base font-semibold leading-6 text-white hover:text-orange-200 transition-colors"
              >
                Precios automatización <ArrowRight className="inline w-4 h-4 ml-1" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="bg-white py-12">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-900">85%</div>
              <div className="text-sm text-orange-600">Reducción tiempo manual</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-900">2000+</div>
              <div className="text-sm text-orange-600">Workflows activos</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-900">24/7</div>
              <div className="text-sm text-orange-600">Funcionamiento automático</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-900">0</div>
              <div className="text-sm text-orange-600">Código requerido</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Features */}
      <div className="py-16 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:text-center mb-16">
            <h2 className="text-base font-semibold leading-7 text-orange-600">
              Automatización inteligente
            </h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-orange-900 sm:text-4xl">
              Workflows que trabajan mientras duermes
            </p>
            <p className="mt-6 text-lg leading-8 text-orange-600">
              Desde tareas simples hasta procesos empresariales complejos,
              nuestro motor de automatización maneja todo sin intervención manual.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {automationFeatures.map((feature, index) => {
              const Icon = feature.icon
              return (
                <div
                  key={index}
                  className="relative rounded-2xl border border-orange-200 bg-white p-8 shadow-sm transition-all duration-300 hover:border-orange-400 hover:shadow-lg"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-orange-100">
                    <Icon className="h-6 w-6 text-orange-600" />
                  </div>
                  <h3 className="mt-6 text-lg font-semibold text-orange-900">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-orange-600 mb-4">
                    {feature.description}
                  </p>
                  <ul className="space-y-1">
                    {feature.capabilities.map((capability, capIndex) => (
                      <li key={capIndex} className="flex items-center text-sm text-orange-700">
                        <CheckCircle className="w-3 h-3 text-green-600 mr-2" />
                        {capability}
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Workflow Builder Demo */}
      <div className="bg-orange-50 py-16 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold text-orange-900 mb-6">
                Crea workflows sin escribir código
              </h3>
              <p className="text-lg text-orange-700 mb-8">
                Nuestro editor visual te permite diseñar automatizaciones complejas
                simplemente arrastrando y conectando elementos. No necesitas ser programador.
              </p>
              <div className="space-y-4">
                <div className="flex items-center">
                  <Play className="w-5 h-5 text-orange-600 mr-3" />
                  <span className="text-orange-800">Triggers automáticos por tiempo, evento o condición</span>
                </div>
                <div className="flex items-center">
                  <GitBranch className="w-5 h-5 text-orange-600 mr-3" />
                  <span className="text-orange-800">Lógica condicional con if/else y bucles</span>
                </div>
                <div className="flex items-center">
                  <Settings className="w-5 h-5 text-orange-600 mr-3" />
                  <span className="text-orange-800">Integración con 100+ servicios externos</span>
                </div>
                <div className="flex items-center">
                  <Timer className="w-5 h-5 text-orange-600 mr-3" />
                  <span className="text-orange-800">Ejecución programada y en tiempo real</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-white rounded-lg shadow-2xl border border-orange-200 p-6">
                <div className="bg-gradient-to-br from-orange-100 to-red-100 rounded-lg h-80 flex items-center justify-center">
                  <div className="text-center text-orange-600">
                    <Workflow className="w-16 h-16 mx-auto mb-4 opacity-60" />
                    <p className="text-sm font-medium">Visual Workflow Builder</p>
                    <p className="text-xs mt-1">Diseño drag & drop sin código</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Automation Templates */}
      <div className="py-16 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-orange-900 sm:text-4xl">
              Templates listos para usar
            </h2>
            <p className="mt-6 text-lg leading-8 text-orange-600">
              Empieza rápidamente con nuestros templates prediseñados
              para los procesos empresariales más comunes.
            </p>
          </div>

          <div className="space-y-12">
            {automationTemplates.map((template, templateIndex) => (
              <div key={templateIndex} className="bg-white rounded-2xl border border-orange-200 p-8 shadow-sm">
                <div className="mb-6">
                  <h3 className="text-xl font-bold text-orange-900 mb-2">{template.category}</h3>
                  <p className="text-orange-600">{template.description}</p>
                </div>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {template.workflows.map((workflow, workflowIndex) => (
                    <div key={workflowIndex} className="border border-orange-100 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-semibold text-orange-900">{workflow.name}</h4>
                        <span className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded-full">
                          Ahorra {workflow.timesSaved}
                        </span>
                      </div>
                      <div className="mb-3">
                        <span className="text-sm font-medium text-orange-700">Trigger: </span>
                        <span className="text-sm text-orange-600">{workflow.trigger}</span>
                      </div>
                      <div className="space-y-1">
                        {workflow.actions.map((action, actionIndex) => (
                          <div key={actionIndex} className="flex items-center text-sm text-orange-700">
                            <CheckCircle className="w-3 h-3 text-green-600 mr-2" />
                            {action}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* AI Automations */}
      <div className="bg-orange-50 py-16 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-orange-900 sm:text-4xl">
              Automatización potenciada por IA
            </h2>
            <p className="mt-6 text-lg leading-8 text-orange-600">
              La inteligencia artificial hace que tus automatizaciones sean más inteligentes,
              aprendiendo y mejorando continuamente.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {aiAutomations.map((automation, index) => (
              <div key={index} className="text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-orange-100 mb-4">
                  <Brain className="h-8 w-8 text-orange-600" />
                </div>
                <h3 className="text-lg font-bold text-orange-900 mb-2">
                  {automation.title}
                </h3>
                <p className="text-orange-600 mb-4">
                  {automation.description}
                </p>
                <p className="text-sm text-orange-500 italic">
                  {automation.example}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Integration Triggers */}
      <div className="py-16 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-orange-900 sm:text-4xl">
              Triggers de sistemas externos
            </h2>
            <p className="mt-6 text-lg leading-8 text-orange-600">
              Activa workflows automáticamente desde cualquier sistema conectado.
              Reacciona en tiempo real a eventos de tu ecosistema empresarial.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {integrationTriggers.map((integration, index) => (
              <div key={index} className="rounded-2xl border border-orange-200 bg-white p-6 shadow-sm">
                <h3 className="font-bold text-orange-900 mb-4">{integration.system}</h3>
                <ul className="space-y-2">
                  {integration.triggers.map((trigger, triggerIndex) => (
                    <li key={triggerIndex} className="flex items-center text-sm text-orange-700">
                      <Zap className="w-3 h-3 text-orange-600 mr-2" />
                      {trigger}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="bg-orange-50 py-16 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8 items-center">
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-orange-100 mb-4">
                <Clock className="h-8 w-8 text-orange-600" />
              </div>
              <h3 className="text-lg font-bold text-orange-900 mb-2">
                20 horas/semana
              </h3>
              <p className="text-orange-600">
                Tiempo promedio ahorrado por empresa
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-orange-100 mb-4">
                <TrendingUp className="h-8 w-8 text-orange-600" />
              </div>
              <h3 className="text-lg font-bold text-orange-900 mb-2">
                300% ROI
              </h3>
              <p className="text-orange-600">
                Retorno promedio en el primer año
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-orange-100 mb-4">
                <AlertTriangle className="h-8 w-8 text-orange-600" />
              </div>
              <h3 className="text-lg font-bold text-orange-900 mb-2">
                95% menos errores
              </h3>
              <p className="text-orange-600">
                Reducción en errores manuales
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Testimonial */}
      <div className="py-16 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <div className="rounded-3xl bg-orange-900 px-8 py-16">
              <blockquote className="text-xl font-medium text-white sm:text-2xl">
                "Las automatizaciones de Axiomaprint han transformado nuestro negocio.
                Procesos que antes nos tomaban días ahora se ejecutan automáticamente
                en minutos. Hemos recuperado 25 horas semanales que dedicamos a crecimiento estratégico."
              </blockquote>
              <div className="mt-8">
                <div className="font-semibold text-white">Roberto Sánchez</div>
                <div className="text-orange-300">COO, LogiTech Solutions</div>
                <div className="text-orange-400 text-sm mt-2">25 hrs/semana ahorradas • 45 workflows activos</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-orange-900 to-red-900 py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              ¿Listo para automatizar tu empresa?
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-orange-200">
              Descubre cómo las automatizaciones inteligentes pueden transformar
              tu productividad. Demo personalizada con tus procesos reales.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contacto"
                className="rounded-lg bg-white px-6 py-3 text-base font-semibold text-orange-900 shadow-sm hover:bg-orange-50 transition-colors"
              >
                Demo automatizaciones
              </a>
              <a
                href="/precios"
                className="rounded-lg border border-white px-6 py-3 text-base font-semibold text-white hover:bg-white hover:text-orange-900 transition-colors"
              >
                Ver precios
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}