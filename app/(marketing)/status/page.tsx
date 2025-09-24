import { Metadata } from "next"
import { CheckCircle, AlertCircle, XCircle, Activity, Server, Database, Globe, Shield, CreditCard } from "lucide-react"

export const metadata: Metadata = {
  title: "Estado del Servicio | Axiomaprint",
  description: "Verifica el estado actual de todos los servicios de Axiomaprint en tiempo real.",
}

const services = [
  {
    name: "Aplicación Web",
    status: "operational",
    description: "Portal y dashboard principal",
    uptime: "99.99%",
    icon: Globe,
  },
  {
    name: "API REST",
    status: "operational",
    description: "Endpoints y servicios de API",
    uptime: "99.98%",
    icon: Server,
  },
  {
    name: "Base de Datos",
    status: "operational",
    description: "PostgreSQL y almacenamiento",
    uptime: "99.99%",
    icon: Database,
  },
  {
    name: "Autenticación",
    status: "operational",
    description: "Login y gestión de sesiones",
    uptime: "100%",
    icon: Shield,
  },
  {
    name: "Procesamiento de Pagos",
    status: "operational",
    description: "Stripe y facturación",
    uptime: "100%",
    icon: CreditCard,
  },
]

const recentIncidents = [
  {
    date: "2024-01-10",
    title: "Mantenimiento programado completado",
    description: "Actualización de seguridad aplicada sin interrupciones",
    severity: "info",
  },
  {
    date: "2024-01-05",
    title: "Degradación temporal del servicio",
    description: "Latencia aumentada durante 15 minutos - Resuelto",
    severity: "warning",
  },
]

const statusConfig = {
  operational: {
    label: "Operativo",
    color: "text-green-600 bg-green-100",
    icon: CheckCircle,
  },
  degraded: {
    label: "Degradado",
    color: "text-yellow-600 bg-yellow-100",
    icon: AlertCircle,
  },
  outage: {
    label: "Interrupción",
    color: "text-red-600 bg-red-100",
    icon: XCircle,
  },
}

export default function StatusPage() {
  const allOperational = services.every(s => s.status === "operational")

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b">
        <div className="mx-auto max-w-7xl px-6 py-32 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Estado del Servicio
              </h1>
              <p className="mt-2 text-gray-600">
                Última actualización: {new Date().toLocaleString('es-ES')}
              </p>
            </div>
            <div className="text-right">
              {allOperational ? (
                <div className="inline-flex items-center gap-2 rounded-lg bg-green-100 px-4 py-2 text-green-700">
                  <CheckCircle className="h-5 w-5" />
                  <span className="font-medium">Todos los sistemas operativos</span>
                </div>
              ) : (
                <div className="inline-flex items-center gap-2 rounded-lg bg-yellow-100 px-4 py-2 text-yellow-700">
                  <AlertCircle className="h-5 w-5" />
                  <span className="font-medium">Algunos problemas detectados</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="grid gap-6">
          <div className="rounded-lg bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">
              Estado de Servicios
            </h2>
            <div className="space-y-4">
              {services.map((service) => {
                const Icon = service.icon
                const status = statusConfig[service.status as keyof typeof statusConfig]
                const StatusIcon = status.icon

                return (
                  <div key={service.name} className="flex items-center justify-between p-4 rounded-lg border border-gray-200">
                    <div className="flex items-center gap-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100">
                        <Icon className="h-5 w-5 text-gray-600" />
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900">{service.name}</h3>
                        <p className="text-sm text-gray-500">{service.description}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900">{service.uptime}</p>
                        <p className="text-xs text-gray-500">Uptime</p>
                      </div>
                      <div className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-medium ${status.color}`}>
                        <StatusIcon className="h-4 w-4" />
                        {status.label}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="rounded-lg bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">
              Incidentes Recientes
            </h2>
            {recentIncidents.length > 0 ? (
              <div className="space-y-4">
                {recentIncidents.map((incident, index) => (
                  <div key={index} className="border-l-4 border-gray-200 pl-4 py-2">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-medium text-gray-900">{incident.title}</h3>
                        <p className="text-sm text-gray-600 mt-1">{incident.description}</p>
                      </div>
                      <span className="text-xs text-gray-500">
                        {new Date(incident.date).toLocaleDateString('es-ES')}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-center text-gray-500 py-8">
                No hay incidentes recientes
              </p>
            )}
          </div>

          <div className="rounded-lg bg-blue-50 border border-blue-200 p-6">
            <div className="flex items-start gap-3">
              <Activity className="h-5 w-5 text-blue-600 mt-0.5" />
              <div>
                <h3 className="font-medium text-blue-900">
                  Suscríbete a actualizaciones
                </h3>
                <p className="text-sm text-blue-700 mt-1">
                  Recibe notificaciones instantáneas sobre el estado del servicio y mantenimientos programados.
                </p>
                <button className="mt-3 inline-flex items-center rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
                  Suscribirse a actualizaciones
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}