import { NextRequest, NextResponse } from "next/server"
import { hash } from "bcryptjs"
import { z } from "zod"
import { prisma } from "@/lib/db"
import { randomUUID } from "crypto"

const registerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(8),
  company: z.string().min(2),
  phone: z.string().optional(),
})

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()

    const validatedData = registerSchema.parse(body)

    const existingUser = await prisma.user.findUnique({
      where: { email: validatedData.email },
    })

    if (existingUser) {
      return NextResponse.json(
        { error: "El email ya está registrado" },
        { status: 400 }
      )
    }

    const existingTenant = await prisma.tenant.findFirst({
      where: {
        OR: [
          { name: validatedData.company },
          { slug: validatedData.company.toLowerCase().replace(/ /g, '-') }
        ]
      }
    })

    if (existingTenant) {
      return NextResponse.json(
        { error: "Ya existe una empresa con ese nombre" },
        { status: 400 }
      )
    }

    const hashedPassword = await hash(validatedData.password, 12)

    const tenant = await prisma.tenant.create({
      data: {
        name: validatedData.company,
        slug: validatedData.company.toLowerCase().replace(/ /g, '-'),
        plan: "trial",
        status: "trial",
        trialEndsAt: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 14 días
        features: {
          maxUsers: 3,
          maxInvoices: 100,
          maxQuotes: 100,
          maxClients: 50,
          hasInventory: true,
          hasAnalytics: false,
          hasAPI: false,
        },
      },
    })

    const user = await prisma.user.create({
      data: {
        name: validatedData.name,
        email: validatedData.email,
        hashedPassword,
        phone: validatedData.phone,
        role: "admin",
        tenantId: tenant.id,
        emailVerificationToken: randomUUID(),
      },
    })

    // TODO: Enviar email de verificación con Resend
    // await sendVerificationEmail(user.email, user.emailVerificationToken)

    return NextResponse.json({
      success: true,
      message: "Cuenta creada exitosamente. Por favor verifica tu email.",
      userId: user.id,
      tenantId: tenant.id,
    })

  } catch (error) {
    console.error("Registration error:", error)

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Datos inválidos", details: error.errors },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: "Error al crear la cuenta" },
      { status: 500 }
    )
  }
}