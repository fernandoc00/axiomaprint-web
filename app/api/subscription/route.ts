import { NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth/next"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/db"

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session || !session.user) {
      return NextResponse.json(
        { error: "No autorizado" },
        { status: 401 }
      )
    }

    const tenant = await prisma.tenant.findUnique({
      where: { id: session.user.tenantId },
      include: {
        subscription: true,
      },
    })

    if (!tenant) {
      return NextResponse.json(
        { error: "Tenant no encontrado" },
        { status: 404 }
      )
    }

    // Si hay una suscripción activa en Stripe
    if (tenant.subscription) {
      return NextResponse.json({
        status: tenant.subscription.status.toLowerCase(),
        plan: tenant.plan,
        currentPeriodEnd: tenant.subscription.currentPeriodEnd,
        cancelAtPeriodEnd: tenant.subscription.cancelAtPeriodEnd,
        trialEndsAt: tenant.subscription.trialEnd,
      })
    }

    // Si está en período de prueba
    if (tenant.status === "trial" && tenant.trialEndsAt) {
      return NextResponse.json({
        status: "trial",
        plan: "trial",
        currentPeriodEnd: tenant.trialEndsAt,
        cancelAtPeriodEnd: false,
        trialEndsAt: tenant.trialEndsAt,
      })
    }

    // Estado por defecto
    return NextResponse.json({
      status: "inactive",
      plan: "none",
      currentPeriodEnd: null,
      cancelAtPeriodEnd: false,
      trialEndsAt: null,
    })

  } catch (error) {
    console.error("Error fetching subscription:", error)
    return NextResponse.json(
      { error: "Error al obtener la suscripción" },
      { status: 500 }
    )
  }
}