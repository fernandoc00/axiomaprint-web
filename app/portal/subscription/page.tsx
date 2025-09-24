"use client"

import { useState, useEffect } from "react"
import { useSession } from "next-auth/react"
import {
  CreditCard,
  Check,
  X,
  AlertCircle,
  Calendar,
  Download,
  Loader2,
  ChevronRight,
  Zap,
  TrendingUp,
  Shield
} from "lucide-react"

const plans = [
  {
    id: "basic",
    name: "Básico",
    description: "Perfecto para pequeñas imprentas",
    price: 29,
    currency: "€",
    interval: "mes",
    stripePriceId: "price_basic_monthly",
    features: [
      { name: "Hasta 100 facturas/mes", included: true },
      { name: "Hasta 3 usuarios", included: true },
      { name: "Gestión de clientes", included: true },
      { name: "Presupuestos ilimitados", included: true },
      { name: "Soporte por email", included: true },
      { name: "Informes básicos", included: true },
      { name: "API REST", included: false },
      { name: "Integraciones avanzadas", included: false },
      { name: "Soporte prioritario", included: false },
    ],
    popular: false,
  },
  {
    id: "pro",
    name: "Profesional",
    description: "Para imprentas en crecimiento",
    price: 79,
    currency: "€",
    interval: "mes",
    stripePriceId: "price_pro_monthly",
    features: [
      { name: "Hasta 1000 facturas/mes", included: true },
      { name: "Hasta 10 usuarios", included: true },
      { name: "Gestión de clientes", included: true },
      { name: "Presupuestos ilimitados", included: true },
      { name: "Soporte prioritario", included: true },
      { name: "Informes avanzados", included: true },
      { name: "API REST", included: true },
      { name: "Integraciones básicas", included: true },
      { name: "Personalización de marca", included: false },
    ],
    popular: true,
  },
  {
    id: "enterprise",
    name: "Empresa",
    description: "Solución completa sin límites",
    price: 199,
    currency: "€",
    interval: "mes",
    stripePriceId: "price_enterprise_monthly",
    features: [
      { name: "Facturas ilimitadas", included: true },
      { name: "Usuarios ilimitados", included: true },
      { name: "Gestión de clientes", included: true },
      { name: "Presupuestos ilimitados", included: true },
      { name: "Soporte 24/7", included: true },
      { name: "Informes personalizados", included: true },
      { name: "API REST completa", included: true },
      { name: "Todas las integraciones", included: true },
      { name: "Personalización total", included: true },
    ],
    popular: false,
  },
]

type SubscriptionStatus = "trial" | "active" | "canceled" | "past_due"

interface Subscription {
  status: SubscriptionStatus
  plan: string
  currentPeriodEnd: string
  cancelAtPeriodEnd: boolean
  trialEndsAt?: string
}

export default function SubscriptionPage() {
  const { data: session } = useSession()
  const [subscription, setSubscription] = useState<Subscription | null>(null)
  const [loading, setLoading] = useState(true)
  const [changingPlan, setChangingPlan] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null)
  const [billingHistory, setBillingHistory] = useState<any[]>([])

  useEffect(() => {
    fetchSubscription()
    fetchBillingHistory()
  }, [])

  const fetchSubscription = async () => {
    try {
      const response = await fetch("/api/subscription")
      if (response.ok) {
        const data = await response.json()
        setSubscription(data)
      }
    } catch (error) {
      console.error("Error fetching subscription:", error)
    } finally {
      setLoading(false)
    }
  }

  const fetchBillingHistory = async () => {
    try {
      const response = await fetch("/api/billing/history")
      if (response.ok) {
        const data = await response.json()
        setBillingHistory(data.invoices || [])
      }
    } catch (error) {
      console.error("Error fetching billing history:", error)
    }
  }

  const handleUpgrade = async (planId: string) => {
    setChangingPlan(true)
    setSelectedPlan(planId)

    try {
      const response = await fetch("/api/subscription/upgrade", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ planId }),
      })

      if (response.ok) {
        const data = await response.json()
        if (data.sessionUrl) {
          window.location.href = data.sessionUrl
        }
      } else {
        throw new Error("Error al procesar el cambio de plan")
      }
    } catch (error) {
      console.error("Error upgrading plan:", error)
      alert("Error al cambiar el plan. Por favor intenta de nuevo.")
    } finally {
      setChangingPlan(false)
      setSelectedPlan(null)
    }
  }

  const handleCancelSubscription = async () => {
    if (!confirm("¿Estás seguro de que quieres cancelar tu suscripción?")) {
      return
    }

    try {
      const response = await fetch("/api/subscription/cancel", {
        method: "POST",
      })

      if (response.ok) {
        await fetchSubscription()
        alert("Tu suscripción se cancelará al final del período actual.")
      } else {
        throw new Error("Error al cancelar la suscripción")
      }
    } catch (error) {
      console.error("Error canceling subscription:", error)
      alert("Error al cancelar la suscripción. Por favor intenta de nuevo.")
    }
  }

  const handleReactivateSubscription = async () => {
    try {
      const response = await fetch("/api/subscription/reactivate", {
        method: "POST",
      })

      if (response.ok) {
        await fetchSubscription()
        alert("Tu suscripción ha sido reactivada.")
      } else {
        throw new Error("Error al reactivar la suscripción")
      }
    } catch (error) {
      console.error("Error reactivating subscription:", error)
      alert("Error al reactivar la suscripción. Por favor intenta de nuevo.")
    }
  }

  const managePaymentMethods = async () => {
    try {
      const response = await fetch("/api/billing/portal", {
        method: "POST",
      })

      if (response.ok) {
        const data = await response.json()
        if (data.url) {
          window.location.href = data.url
        }
      }
    } catch (error) {
      console.error("Error opening billing portal:", error)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
      </div>
    )
  }

  const currentPlan = plans.find(p => p.id === subscription?.plan) || plans[0]
  const isTrialing = subscription?.status === "trial"
  const daysUntilTrialEnd = isTrialing && subscription.trialEndsAt
    ? Math.ceil((new Date(subscription.trialEndsAt).getTime() - Date.now()) / (1000 * 60 * 60 * 24))
    : 0

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Gestión de Suscripción
          </h1>
          <p className="mt-2 text-gray-600">
            Administra tu plan y métodos de pago
          </p>
        </div>

        {isTrialing && (
          <div className="mb-8 rounded-lg bg-blue-50 border border-blue-200 p-6">
            <div className="flex items-start">
              <AlertCircle className="h-5 w-5 text-blue-600 mt-0.5" />
              <div className="ml-3">
                <h3 className="text-sm font-medium text-blue-800">
                  Período de prueba activo
                </h3>
                <p className="mt-1 text-sm text-blue-700">
                  Tu prueba gratuita termina en {daysUntilTrialEnd} días.
                  Actualiza ahora para no perder acceso a tus datos.
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow p-6 mb-8">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Plan Actual
              </h2>

              <div className="border rounded-lg p-6 bg-gray-50">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">
                      {currentPlan.name}
                    </h3>
                    <p className="text-gray-600 mt-1">
                      {currentPlan.description}
                    </p>
                    <div className="mt-4">
                      <span className="text-3xl font-bold text-gray-900">
                        {currentPlan.currency}{currentPlan.price}
                      </span>
                      <span className="text-gray-600">/{currentPlan.interval}</span>
                    </div>
                  </div>
                  {subscription?.status === "active" && (
                    <span className="inline-flex items-center rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-800">
                      <Check className="h-4 w-4 mr-1" />
                      Activo
                    </span>
                  )}
                </div>

                {subscription?.cancelAtPeriodEnd && (
                  <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded">
                    <p className="text-sm text-yellow-800">
                      Tu suscripción se cancelará el {new Date(subscription.currentPeriodEnd).toLocaleDateString('es-ES')}
                    </p>
                    <button
                      onClick={handleReactivateSubscription}
                      className="mt-2 text-sm font-medium text-yellow-800 hover:text-yellow-900"
                    >
                      Reactivar suscripción
                    </button>
                  </div>
                )}

                <div className="mt-6 flex gap-3">
                  <button
                    onClick={managePaymentMethods}
                    className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                  >
                    <CreditCard className="h-4 w-4 mr-2" />
                    Gestionar pagos
                  </button>
                  {!subscription?.cancelAtPeriodEnd && subscription?.status === "active" && (
                    <button
                      onClick={handleCancelSubscription}
                      className="inline-flex items-center px-4 py-2 border border-red-300 rounded-lg text-sm font-medium text-red-700 bg-white hover:bg-red-50"
                    >
                      Cancelar suscripción
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Cambiar Plan
              </h2>

              <div className="grid gap-6">
                {plans.map((plan) => {
                  const isCurrentPlan = plan.id === currentPlan.id

                  return (
                    <div
                      key={plan.id}
                      className={`rounded-lg border-2 p-6 ${
                        plan.popular
                          ? "border-blue-500 relative"
                          : "border-gray-200"
                      }`}
                    >
                      {plan.popular && (
                        <span className="absolute -top-3 left-4 inline-flex items-center rounded-full bg-blue-500 px-3 py-1 text-xs font-medium text-white">
                          <Zap className="h-3 w-3 mr-1" />
                          Más popular
                        </span>
                      )}

                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-gray-900">
                            {plan.name}
                          </h3>
                          <p className="text-gray-600 text-sm mt-1">
                            {plan.description}
                          </p>

                          <div className="mt-4">
                            <span className="text-3xl font-bold text-gray-900">
                              {plan.currency}{plan.price}
                            </span>
                            <span className="text-gray-600">/{plan.interval}</span>
                          </div>

                          <ul className="mt-6 space-y-3">
                            {plan.features.slice(0, 5).map((feature, idx) => (
                              <li key={idx} className="flex items-start">
                                {feature.included ? (
                                  <Check className="h-5 w-5 text-green-500 mt-0.5" />
                                ) : (
                                  <X className="h-5 w-5 text-gray-300 mt-0.5" />
                                )}
                                <span className={`ml-3 text-sm ${
                                  feature.included ? "text-gray-700" : "text-gray-400"
                                }`}>
                                  {feature.name}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="ml-6">
                          {isCurrentPlan ? (
                            <span className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-500 bg-gray-50">
                              Plan actual
                            </span>
                          ) : (
                            <button
                              onClick={() => handleUpgrade(plan.id)}
                              disabled={changingPlan}
                              className={`inline-flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                                changingPlan
                                  ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                                  : plan.price > currentPlan.price
                                  ? "bg-blue-600 text-white hover:bg-blue-700"
                                  : "bg-gray-600 text-white hover:bg-gray-700"
                              }`}
                            >
                              {changingPlan && selectedPlan === plan.id ? (
                                <>
                                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                                  Procesando...
                                </>
                              ) : plan.price > currentPlan.price ? (
                                <>
                                  <TrendingUp className="h-4 w-4 mr-2" />
                                  Actualizar
                                </>
                              ) : (
                                <>
                                  Cambiar plan
                                </>
                              )}
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Próximo pago
              </h3>
              {subscription?.status === "active" && !subscription.cancelAtPeriodEnd && (
                <>
                  <div className="text-3xl font-bold text-gray-900">
                    {currentPlan.currency}{currentPlan.price}
                  </div>
                  <p className="text-sm text-gray-600 mt-2">
                    Se cobrará el {new Date(subscription.currentPeriodEnd).toLocaleDateString('es-ES')}
                  </p>
                  <div className="mt-4 pt-4 border-t">
                    <div className="flex items-center text-sm text-gray-600">
                      <Calendar className="h-4 w-4 mr-2" />
                      Renovación automática activada
                    </div>
                  </div>
                </>
              )}
              {isTrialing && (
                <div className="text-center py-4">
                  <Shield className="h-12 w-12 text-blue-600 mx-auto mb-3" />
                  <p className="text-sm text-gray-600">
                    En período de prueba
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    {daysUntilTrialEnd} días restantes
                  </p>
                </div>
              )}
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Historial de facturación
              </h3>
              {billingHistory.length > 0 ? (
                <ul className="space-y-3">
                  {billingHistory.slice(0, 5).map((invoice) => (
                    <li key={invoice.id} className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          €{invoice.amount}
                        </p>
                        <p className="text-xs text-gray-500">
                          {new Date(invoice.date).toLocaleDateString('es-ES')}
                        </p>
                      </div>
                      <a
                        href={invoice.invoicePdf}
                        className="text-blue-600 hover:text-blue-700"
                      >
                        <Download className="h-4 w-4" />
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-gray-500 text-center py-4">
                  No hay facturas anteriores
                </p>
              )}
              {billingHistory.length > 5 && (
                <button className="mt-4 text-sm text-blue-600 hover:text-blue-700 font-medium">
                  Ver todo el historial
                </button>
              )}
            </div>

            <div className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg p-6 text-white">
              <h3 className="text-lg font-semibold mb-2">
                ¿Necesitas ayuda?
              </h3>
              <p className="text-sm text-blue-100 mb-4">
                Nuestro equipo está aquí para ayudarte con cualquier pregunta sobre facturación.
              </p>
              <a
                href="/portal/help"
                className="inline-flex items-center text-sm font-medium text-white hover:text-blue-100"
              >
                Contactar soporte
                <ChevronRight className="h-4 w-4 ml-1" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}