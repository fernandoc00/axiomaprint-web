import { Metadata } from "next"
import { getServerSession } from "next-auth/next"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import {
  FileText,
  Users,
  ShoppingCart,
  TrendingUp,
  Calendar,
  Clock,
  CreditCard,
  Package,
  BarChart3,
  ArrowUp,
  ArrowDown,
  AlertCircle
} from "lucide-react"

export const metadata: Metadata = {
  title: "Dashboard | Portal Axiomaprint",
  description: "Panel de control de tu cuenta Axiomaprint",
}

async function getStats() {
  return {
    invoices: {
      total: 142,
      current: 12,
      growth: 8.2,
    },
    quotes: {
      total: 89,
      pending: 5,
      conversion: 67.4,
    },
    clients: {
      total: 234,
      active: 198,
      growth: 12.5,
    },
    revenue: {
      current: 24567,
      previous: 22340,
      growth: 9.96,
    }
  }
}

async function getRecentActivity() {
  return [
    {
      id: 1,
      type: "invoice",
      description: "Nueva factura #2024-0142 creada",
      client: "Imprenta Digital SL",
      amount: 1245.60,
      time: "Hace 2 horas",
    },
    {
      id: 2,
      type: "quote",
      description: "Presupuesto #P-2024-089 aprobado",
      client: "Copy Center Express",
      amount: 890.00,
      time: "Hace 5 horas",
    },
    {
      id: 3,
      type: "payment",
      description: "Pago recibido para factura #2024-0138",
      client: "PrintMaster Barcelona",
      amount: 2340.00,
      time: "Hace 1 día",
    },
    {
      id: 4,
      type: "client",
      description: "Nuevo cliente registrado",
      client: "Gráficas del Norte",
      time: "Hace 2 días",
    },
  ]
}

async function getUpcomingTasks() {
  return [
    {
      id: 1,
      title: "Revisar presupuesto pendiente",
      description: "3 presupuestos esperando aprobación",
      priority: "high",
      dueDate: "Hoy",
    },
    {
      id: 2,
      title: "Facturas por cobrar",
      description: "5 facturas vencen esta semana",
      priority: "medium",
      dueDate: "Esta semana",
    },
    {
      id: 3,
      title: "Actualizar inventario",
      description: "Stock bajo en 2 productos",
      priority: "low",
      dueDate: "Próxima semana",
    },
  ]
}

export default async function DashboardPage() {
  const session = await getServerSession(authOptions)

  if (!session) {
    redirect("/auth/login")
  }

  const stats = await getStats()
  const recentActivity = await getRecentActivity()
  const upcomingTasks = await getUpcomingTasks()

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Bienvenido de vuelta, {session.user?.name || "Usuario"}
          </h1>
          <p className="mt-2 text-gray-600">
            Aquí está el resumen de tu negocio hoy {new Date().toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-8">
          <div className="overflow-hidden rounded-lg bg-white shadow">
            <div className="p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <FileText className="h-6 w-6 text-blue-600" />
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">
                      Facturas este mes
                    </dt>
                    <dd className="flex items-baseline">
                      <div className="text-2xl font-semibold text-gray-900">
                        {stats.invoices.current}
                      </div>
                      <div className="ml-2 flex items-baseline text-sm font-semibold text-green-600">
                        <ArrowUp className="h-4 w-4 flex-shrink-0 self-center" />
                        <span className="sr-only">Increased by</span>
                        {stats.invoices.growth}%
                      </div>
                    </dd>
                  </dl>
                </div>
              </div>
            </div>
            <div className="bg-gray-50 px-5 py-3">
              <div className="text-sm">
                <a href="/portal/invoices" className="font-medium text-blue-600 hover:text-blue-500">
                  Ver todas las facturas
                </a>
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-lg bg-white shadow">
            <div className="p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <ShoppingCart className="h-6 w-6 text-green-600" />
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">
                      Presupuestos pendientes
                    </dt>
                    <dd className="flex items-baseline">
                      <div className="text-2xl font-semibold text-gray-900">
                        {stats.quotes.pending}
                      </div>
                      <div className="ml-2 text-sm text-gray-600">
                        de {stats.quotes.total}
                      </div>
                    </dd>
                  </dl>
                </div>
              </div>
            </div>
            <div className="bg-gray-50 px-5 py-3">
              <div className="text-sm">
                <a href="/portal/quotes" className="font-medium text-green-600 hover:text-green-500">
                  Ver presupuestos
                </a>
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-lg bg-white shadow">
            <div className="p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <Users className="h-6 w-6 text-indigo-600" />
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">
                      Clientes activos
                    </dt>
                    <dd className="flex items-baseline">
                      <div className="text-2xl font-semibold text-gray-900">
                        {stats.clients.active}
                      </div>
                      <div className="ml-2 flex items-baseline text-sm font-semibold text-green-600">
                        <ArrowUp className="h-4 w-4 flex-shrink-0 self-center" />
                        {stats.clients.growth}%
                      </div>
                    </dd>
                  </dl>
                </div>
              </div>
            </div>
            <div className="bg-gray-50 px-5 py-3">
              <div className="text-sm">
                <a href="/portal/clients" className="font-medium text-indigo-600 hover:text-indigo-500">
                  Ver clientes
                </a>
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-lg bg-white shadow">
            <div className="p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <CreditCard className="h-6 w-6 text-purple-600" />
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">
                      Ingresos del mes
                    </dt>
                    <dd className="flex items-baseline">
                      <div className="text-2xl font-semibold text-gray-900">
                        €{stats.revenue.current.toLocaleString('es-ES')}
                      </div>
                      <div className="ml-2 flex items-baseline text-sm font-semibold text-green-600">
                        <ArrowUp className="h-4 w-4 flex-shrink-0 self-center" />
                        {stats.revenue.growth}%
                      </div>
                    </dd>
                  </dl>
                </div>
              </div>
            </div>
            <div className="bg-gray-50 px-5 py-3">
              <div className="text-sm">
                <a href="/portal/analytics" className="font-medium text-purple-600 hover:text-purple-500">
                  Ver analytics
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="overflow-hidden rounded-lg bg-white shadow">
              <div className="p-6">
                <h2 className="text-lg font-medium text-gray-900 mb-4">
                  Actividad reciente
                </h2>
                <div className="flow-root">
                  <ul className="-mb-8">
                    {recentActivity.map((activity, activityIdx) => (
                      <li key={activity.id}>
                        <div className="relative pb-8">
                          {activityIdx !== recentActivity.length - 1 ? (
                            <span
                              className="absolute left-5 top-5 -ml-px h-full w-0.5 bg-gray-200"
                              aria-hidden="true"
                            />
                          ) : null}
                          <div className="relative flex items-start space-x-3">
                            <div className="relative">
                              <div className={`h-10 w-10 rounded-full flex items-center justify-center ring-8 ring-white ${
                                activity.type === 'invoice' ? 'bg-blue-100' :
                                activity.type === 'quote' ? 'bg-green-100' :
                                activity.type === 'payment' ? 'bg-purple-100' :
                                'bg-gray-100'
                              }`}>
                                {activity.type === 'invoice' ? (
                                  <FileText className="h-5 w-5 text-blue-600" />
                                ) : activity.type === 'quote' ? (
                                  <ShoppingCart className="h-5 w-5 text-green-600" />
                                ) : activity.type === 'payment' ? (
                                  <CreditCard className="h-5 w-5 text-purple-600" />
                                ) : (
                                  <Users className="h-5 w-5 text-gray-600" />
                                )}
                              </div>
                            </div>
                            <div className="min-w-0 flex-1">
                              <div>
                                <div className="text-sm">
                                  <p className="font-medium text-gray-900">
                                    {activity.description}
                                  </p>
                                </div>
                                <p className="mt-1 text-sm text-gray-500">
                                  {activity.client}
                                  {activity.amount && (
                                    <span className="font-medium text-gray-900">
                                      {' - €'}{activity.amount.toLocaleString('es-ES')}
                                    </span>
                                  )}
                                </p>
                              </div>
                              <div className="mt-2 text-sm text-gray-500">
                                <span>{activity.time}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="overflow-hidden rounded-lg bg-white shadow">
              <div className="p-6">
                <h2 className="text-lg font-medium text-gray-900 mb-4">
                  Tareas pendientes
                </h2>
                <ul className="space-y-3">
                  {upcomingTasks.map((task) => (
                    <li key={task.id} className="rounded-lg border border-gray-200 p-4">
                      <div className="flex items-start">
                        <div className={`flex-shrink-0 h-2 w-2 rounded-full mt-1.5 ${
                          task.priority === 'high' ? 'bg-red-500' :
                          task.priority === 'medium' ? 'bg-yellow-500' :
                          'bg-green-500'
                        }`} />
                        <div className="ml-3 flex-1">
                          <p className="text-sm font-medium text-gray-900">
                            {task.title}
                          </p>
                          <p className="mt-1 text-sm text-gray-500">
                            {task.description}
                          </p>
                          <p className="mt-2 text-xs text-gray-400">
                            {task.dueDate}
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="overflow-hidden rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 shadow">
              <div className="p-6 text-white">
                <div className="flex items-center mb-4">
                  <AlertCircle className="h-6 w-6" />
                  <h3 className="ml-2 text-lg font-medium">
                    Período de prueba
                  </h3>
                </div>
                <p className="text-sm text-blue-100 mb-4">
                  Tu prueba gratuita termina en <strong>7 días</strong>.
                  Actualiza ahora para no perder acceso a tus datos.
                </p>
                <a
                  href="/portal/subscription"
                  className="inline-flex items-center rounded-lg bg-white px-4 py-2 text-sm font-medium text-blue-600 hover:bg-gray-50"
                >
                  Actualizar plan
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}