import { NextRequest, NextResponse } from "next/server"
import { Resend } from "resend"
import { z } from "zod"

const resend = new Resend(process.env.RESEND_API_KEY)

const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  company: z.string().min(2),
  phone: z.string().optional(),
  subject: z.string().min(5),
  message: z.string().min(10),
  type: z.enum(["sales", "support", "demo", "other"])
})

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()

    const validatedData = contactSchema.parse(body)

    const typeLabels = {
      sales: "Información Comercial",
      support: "Soporte Técnico",
      demo: "Solicitud de Demo",
      other: "Consulta General"
    }

    const emailHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #1e40af;">Nueva solicitud de contacto - Axiomaprint</h2>

        <div style="background-color: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <p><strong>Tipo de consulta:</strong> ${typeLabels[validatedData.type]}</p>
          <p><strong>Nombre:</strong> ${validatedData.name}</p>
          <p><strong>Email:</strong> ${validatedData.email}</p>
          <p><strong>Empresa:</strong> ${validatedData.company}</p>
          ${validatedData.phone ? `<p><strong>Teléfono:</strong> ${validatedData.phone}</p>` : ''}
          <p><strong>Asunto:</strong> ${validatedData.subject}</p>
        </div>

        <div style="background-color: #ffffff; padding: 20px; border: 1px solid #e5e7eb; border-radius: 8px;">
          <h3 style="color: #374151;">Mensaje:</h3>
          <p style="color: #4b5563; line-height: 1.6;">${validatedData.message.replace(/\n/g, '<br>')}</p>
        </div>

        <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #e5e7eb;">
          <p style="color: #6b7280; font-size: 12px;">
            Este mensaje fue enviado desde el formulario de contacto de axiomaprint.com
          </p>
        </div>
      </div>
    `

    const customerEmailHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: linear-gradient(135deg, #1e40af 0%, #4f46e5 100%); padding: 40px 20px; border-radius: 8px 8px 0 0;">
          <h1 style="color: white; margin: 0; text-align: center;">¡Gracias por contactarnos!</h1>
        </div>

        <div style="padding: 30px 20px;">
          <p style="color: #374151; font-size: 16px; line-height: 1.6;">
            Hola ${validatedData.name},
          </p>

          <p style="color: #4b5563; line-height: 1.6;">
            Hemos recibido tu mensaje y te responderemos en un plazo máximo de 24 horas hábiles.
          </p>

          <div style="background-color: #f3f4f6; padding: 20px; border-radius: 8px; margin: 30px 0;">
            <h3 style="color: #1e40af; margin-top: 0;">Resumen de tu consulta:</h3>
            <p><strong>Tipo:</strong> ${typeLabels[validatedData.type]}</p>
            <p><strong>Asunto:</strong> ${validatedData.subject}</p>
            <p style="margin-bottom: 0;"><strong>Mensaje:</strong><br>${validatedData.message}</p>
          </div>

          <p style="color: #4b5563; line-height: 1.6;">
            Mientras tanto, te invitamos a:
          </p>

          <ul style="color: #4b5563; line-height: 1.8;">
            <li>Visitar nuestra <a href="https://axiomaprint.com/marketing/funciones" style="color: #1e40af;">página de funciones</a> para conocer todas las capacidades de Axiomaprint</li>
            <li>Leer nuestros <a href="https://axiomaprint.com/marketing/casos-uso" style="color: #1e40af;">casos de éxito</a> de clientes similares</li>
            <li>Revisar nuestros <a href="https://axiomaprint.com/marketing/precios" style="color: #1e40af;">planes y precios</a></li>
          </ul>

          <div style="margin-top: 40px; padding-top: 20px; border-top: 1px solid #e5e7eb;">
            <p style="color: #6b7280; font-size: 14px; margin-bottom: 5px;">
              <strong>Axiomaprint</strong> - Software de gestión para imprentas
            </p>
            <p style="color: #6b7280; font-size: 12px;">
              📧 info@axiomaprint.com | 📞 +34 900 123 456 | 🌐 axiomaprint.com
            </p>
          </div>
        </div>
      </div>
    `

    const { data: internalEmail, error: internalError } = await resend.emails.send({
      from: 'Axiomaprint Web <contacto@axiomaprint.com>',
      to: process.env.CONTACT_EMAIL || 'info@axiomaprint.com',
      replyTo: validatedData.email,
      subject: `[${typeLabels[validatedData.type]}] ${validatedData.subject}`,
      html: emailHtml,
    })

    if (internalError) {
      console.error("Error sending internal email:", internalError)
      throw new Error("Error al enviar el email interno")
    }

    const { data: customerEmail, error: customerError } = await resend.emails.send({
      from: 'Axiomaprint <no-reply@axiomaprint.com>',
      to: validatedData.email,
      subject: 'Hemos recibido tu mensaje - Axiomaprint',
      html: customerEmailHtml,
    })

    if (customerError) {
      console.error("Error sending customer email:", customerError)
    }

    return NextResponse.json({
      success: true,
      message: "Mensaje enviado correctamente",
      id: internalEmail?.id
    })

  } catch (error) {
    console.error("Contact form error:", error)

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, error: "Datos inválidos", details: error.errors },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { success: false, error: "Error al procesar la solicitud" },
      { status: 500 }
    )
  }
}