"use client"

import { useState } from "react"
import { Metadata } from "next"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { MapPin, Phone, Mail, MessageSquare, Send, CheckCircle, AlertCircle, Building, Users, Globe } from "lucide-react"

const formSchema = z.object({
  name: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
  email: z.string().email("Email inválido"),
  company: z.string().min(2, "El nombre de la empresa es requerido"),
  phone: z.string().optional(),
  subject: z.string().min(5, "El asunto debe tener al menos 5 caracteres"),
  message: z.string().min(10, "El mensaje debe tener al menos 10 caracteres"),
  type: z.enum(["sales", "support", "demo", "other"])
})

type FormData = z.infer<typeof formSchema>

const contactReasons = [
  {
    icon: MessageSquare,
    title: "Solicitar una demo",
    description: "Ve Axiomaprint en acción con una demostración personalizada",
    type: "demo"
  },
  {
    icon: Building,
    title: "Información comercial",
    description: "Habla con nuestro equipo de ventas sobre planes y precios",
    type: "sales"
  },
  {
    icon: Users,
    title: "Soporte técnico",
    description: "Obtén ayuda con tu cuenta o resuelve problemas técnicos",
    type: "support"
  },
  {
    icon: Globe,
    title: "Partnerships",
    description: "Explora oportunidades de colaboración y alianzas",
    type: "other"
  }
]

export default function ContactoPage() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")
  const [selectedType, setSelectedType] = useState<string>("demo")

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      type: "demo"
    }
  })

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true)
    setSubmitStatus("idle")

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      })

      if (!response.ok) {
        throw new Error("Error al enviar el mensaje")
      }

      setSubmitStatus("success")
      reset()
      setTimeout(() => setSubmitStatus("idle"), 5000)
    } catch (error) {
      setSubmitStatus("error")
      setTimeout(() => setSubmitStatus("idle"), 5000)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="relative overflow-hidden bg-gradient-to-br from-blue-50 to-indigo-100 py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
              Solicita tu demo personalizada
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Descubre cómo Axiomaprint puede transformar la gestión de tu negocio.
              Agenda una demostración gratuita y sin compromiso con nuestro equipo de expertos.
            </p>
          </div>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="bg-gray-50 py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              ¿Qué incluye tu demo personalizada?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Una sesión de 30 minutos adaptada a las necesidades específicas de tu negocio
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageSquare className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Demo en vivo
              </h3>
              <p className="text-gray-600">
                Ve Axiomaprint funcionando con datos reales de tu tipo de negocio y casos de uso específicos.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Consultoría gratuita
              </h3>
              <p className="text-gray-600">
                Nuestros expertos analizarán tus procesos actuales y te mostrarán cómo optimizarlos.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Plan personalizado
              </h3>
              <p className="text-gray-600">
                Recibirás una propuesta detallada con precios y plan de implementación a medida.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-32 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">
              ¿Cómo podemos ayudarte?
            </h2>

            <div className="space-y-6 mb-12">
              {contactReasons.map((reason) => {
                const Icon = reason.icon
                return (
                  <button
                    key={reason.type}
                    onClick={() => {
                      setSelectedType(reason.type)
                      setValue("type", reason.type as any)
                    }}
                    className={`w-full text-left p-4 rounded-lg border transition-all ${
                      selectedType === reason.type
                        ? "border-blue-500 bg-blue-50"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <Icon className={`h-5 w-5 mt-0.5 ${
                        selectedType === reason.type ? "text-blue-600" : "text-gray-400"
                      }`} />
                      <div>
                        <h3 className="font-semibold text-gray-900">{reason.title}</h3>
                        <p className="text-sm text-gray-600 mt-1">{reason.description}</p>
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Información de contacto
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-gray-400 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">Oficina central</p>
                      <p className="text-sm text-gray-600">
                        Calle Innovación 123<br />
                        08001 Barcelona, España
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="h-5 w-5 text-gray-400 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">Teléfono</p>
                      <p className="text-sm text-gray-600">+34 900 123 456</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="h-5 w-5 text-gray-400 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">Email</p>
                      <p className="text-sm text-gray-600">info@axiomaprint.com</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Horario de atención
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Lunes - Viernes</span>
                    <span className="text-gray-900 font-medium">9:00 - 19:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Sábado</span>
                    <span className="text-gray-900 font-medium">10:00 - 14:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Domingo</span>
                    <span className="text-gray-900 font-medium">Cerrado</span>
                  </div>
                </div>
                <p className="text-xs text-gray-500 mt-3">
                  Soporte técnico 24/7 para clientes activos
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="rounded-xl border border-gray-200 bg-white p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Envíanos tu mensaje
              </h2>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <input type="hidden" {...register("type")} />

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                      Nombre completo *
                    </label>
                    <input
                      {...register("name")}
                      type="text"
                      className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                      placeholder="Juan Pérez"
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      Email *
                    </label>
                    <input
                      {...register("email")}
                      type="email"
                      className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                      placeholder="juan@empresa.com"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-2">
                      Empresa *
                    </label>
                    <input
                      {...register("company")}
                      type="text"
                      className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                      placeholder="Imprenta Digital SL"
                    />
                    {errors.company && (
                      <p className="mt-1 text-xs text-red-600">{errors.company.message}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                      Teléfono
                    </label>
                    <input
                      {...register("phone")}
                      type="tel"
                      className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                      placeholder="+34 600 000 000"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                    Asunto *
                  </label>
                  <input
                    {...register("subject")}
                    type="text"
                    className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    placeholder="Solicitud de demo para empresa de 10 empleados"
                  />
                  {errors.subject && (
                    <p className="mt-1 text-xs text-red-600">{errors.subject.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Mensaje *
                  </label>
                  <textarea
                    {...register("message")}
                    rows={6}
                    className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    placeholder="Cuéntanos más sobre tu negocio y cómo podemos ayudarte..."
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-red-600">{errors.message.message}</p>
                  )}
                </div>

                <div className="flex items-start">
                  <input
                    type="checkbox"
                    id="privacy"
                    className="mt-0.5 h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    required
                  />
                  <label htmlFor="privacy" className="ml-2 text-sm text-gray-600">
                    Acepto la política de privacidad y autorizo el tratamiento de mis datos
                    para gestionar esta solicitud.
                  </label>
                </div>

                {submitStatus === "success" && (
                  <div className="flex items-center gap-2 rounded-lg bg-green-50 p-4 text-green-800">
                    <CheckCircle className="h-5 w-5" />
                    <p className="text-sm">¡Mensaje enviado correctamente! Te responderemos pronto.</p>
                  </div>
                )}

                {submitStatus === "error" && (
                  <div className="flex items-center gap-2 rounded-lg bg-red-50 p-4 text-red-800">
                    <AlertCircle className="h-5 w-5" />
                    <p className="text-sm">Error al enviar el mensaje. Por favor, inténtalo de nuevo.</p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full rounded-lg bg-blue-600 px-6 py-3 text-base font-semibold text-white shadow-sm hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>Enviando...</>
                  ) : (
                    <>
                      <Send className="h-5 w-5" />
                      Enviar mensaje
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Social Proof Section */}
        <div className="mt-24 text-center">
          <div className="bg-blue-50 rounded-2xl p-8 mx-auto max-w-4xl">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Más de 5.000 empresas ya confían en nosotros
            </h3>
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div>
                <div className="text-3xl font-bold text-blue-600 mb-2">30 min</div>
                <p className="text-sm text-gray-600">Tiempo medio de respuesta</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-blue-600 mb-2">98%</div>
                <p className="text-sm text-gray-600">Satisfacción del cliente</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-blue-600 mb-2">24/7</div>
                <p className="text-sm text-gray-600">Soporte técnico</p>
              </div>
            </div>

            {/* Testimonial placeholder */}
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <div className="text-center">
                {/* Placeholder para foto de cliente */}
                {/* Tamaño recomendado: 80x80px circular */}
                <div className="w-16 h-16 bg-gray-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Users className="w-8 h-8 text-gray-400" />
                </div>
                <blockquote className="text-gray-700 mb-4 italic">
                  "Axiomaprint ha transformado completamente nuestra gestión. En 6 meses hemos optimizado todos nuestros procesos y aumentado la productividad un 40%."
                </blockquote>
                <div>
                  <div className="font-semibold text-gray-900">María González</div>
                  <div className="text-sm text-gray-600">Directora Financiera, Imprenta Digital Plus</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}