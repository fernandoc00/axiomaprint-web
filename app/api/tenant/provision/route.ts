import { NextRequest, NextResponse } from "next/server"
import { z } from "zod"

const provisionSchema = z.object({
  tenantId: z.string(),
  name: z.string(),
  slug: z.string(),
  email: z.string().email(),
  plan: z.string(),
  features: z.object({
    maxUsers: z.number(),
    maxInvoices: z.number(),
    maxQuotes: z.number(),
    maxClients: z.number(),
    hasInventory: z.boolean(),
    hasAnalytics: z.boolean(),
    hasAPI: z.boolean(),
  }),
  limits: z.object({
    users: z.number(),
    invoices: z.number(),
    quotes: z.number(),
    clients: z.number(),
  }).optional(),
  adminUser: z.object({
    name: z.string(),
    email: z.string().email(),
    password: z.string().optional(),
  }),
})

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const validatedData = provisionSchema.parse(body)

    // Llamar al API de Laravel para crear el tenant
    const laravelResponse = await fetch(`${process.env.LARAVEL_API_URL}/api/tenants/provision`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-API-Key": process.env.LARAVEL_API_KEY!,
        "X-API-Secret": process.env.LARAVEL_API_SECRET!,
      },
      body: JSON.stringify({
        tenant_id: validatedData.tenantId,
        company_name: validatedData.name,
        slug: validatedData.slug,
        email: validatedData.email,
        plan: validatedData.plan,
        features: validatedData.features,
        limits: validatedData.limits,
        admin_user: {
          name: validatedData.adminUser.name,
          email: validatedData.adminUser.email,
          password: validatedData.adminUser.password || generateRandomPassword(),
        },
      }),
    })

    if (!laravelResponse.ok) {
      const error = await laravelResponse.json()
      console.error("Laravel provision error:", error)
      throw new Error(error.message || "Error al provisionar tenant en Laravel")
    }

    const laravelData = await laravelResponse.json()

    // Crear URL de acceso al sistema Laravel
    const accessUrl = `${process.env.LARAVEL_APP_URL || 'http://localhost:8000'}/login?tenant=${validatedData.slug}`

    return NextResponse.json({
      success: true,
      message: "Tenant provisionado exitosamente",
      data: {
        tenantId: validatedData.tenantId,
        slug: validatedData.slug,
        accessUrl,
        laravelTenantId: laravelData.tenant_id,
        credentials: {
          email: validatedData.adminUser.email,
          temporaryPassword: laravelData.temporary_password,
        },
      },
    })

  } catch (error) {
    console.error("Provision error:", error)

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Datos inválidos", details: error.errors },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: "Error al provisionar tenant" },
      { status: 500 }
    )
  }
}

function generateRandomPassword(length: number = 12): string {
  const charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*"
  let password = ""
  for (let i = 0; i < length; i++) {
    password += charset.charAt(Math.floor(Math.random() * charset.length))
  }
  return password
}