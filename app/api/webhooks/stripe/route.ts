import { headers } from 'next/headers';
import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';
import { prisma } from '@/lib/db/prisma';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2024-11-20.acacia',
});

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!;

async function provisionTenantInLaravel(tenantData: any) {
  try {
    const response = await fetch(`${process.env.LARAVEL_API_URL}/api/tenants/provision`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.LARAVEL_API_KEY}`,
        'X-API-Secret': process.env.LARAVEL_API_SECRET!,
      },
      body: JSON.stringify(tenantData),
    });

    if (!response.ok) {
      throw new Error(`Laravel API error: ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error provisioning tenant in Laravel:', error);
    throw error;
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.text();
    const headersList = headers();
    const signature = headersList.get('stripe-signature');

    if (!signature) {
      return NextResponse.json(
        { error: 'No signature provided' },
        { status: 400 }
      );
    }

    let event: Stripe.Event;

    try {
      event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
    } catch (err: any) {
      console.error('Webhook signature verification failed:', err.message);
      return NextResponse.json(
        { error: 'Invalid signature' },
        { status: 400 }
      );
    }

    // Handle the event
    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object as Stripe.Checkout.Session;

        // Get customer and subscription details
        const customerId = session.customer as string;
        const subscriptionId = session.subscription as string;
        const tenantName = session.metadata?.tenantName || '';
        const planId = session.metadata?.planId || 'basic_monthly';

        // Get plan details from database
        const plan = await prisma.plan.findUnique({
          where: { id: planId },
        });

        if (!plan) {
          throw new Error(`Plan not found: ${planId}`);
        }

        // Create tenant in our database
        const tenant = await prisma.tenant.create({
          data: {
            name: tenantName,
            slug: tenantName.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
            email: session.customer_details?.email || '',
            planId: planId,
            subscription: {
              create: {
                stripeSubscriptionId: subscriptionId,
                stripeCustomerId: customerId,
                planId: planId,
                status: 'TRIALING',
                currentPeriodStart: new Date(),
                currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days trial
                billingCycle: planId.includes('yearly') ? 'YEARLY' : 'MONTHLY',
              },
            },
          },
          include: {
            subscription: true,
          },
        });

        // Provision tenant in Laravel backend
        await provisionTenantInLaravel({
          tenantId: tenant.id,
          name: tenant.name,
          slug: tenant.slug,
          email: tenant.email,
          plan: plan.name,
          features: plan.features,
          limits: plan.limits,
        });

        console.log(`✅ Tenant created: ${tenant.slug}`);
        break;
      }

      case 'customer.subscription.updated': {
        const subscription = event.data.object as Stripe.Subscription;

        await prisma.subscription.update({
          where: { stripeSubscriptionId: subscription.id },
          data: {
            status: subscription.status.toUpperCase() as any,
            currentPeriodStart: new Date(subscription.current_period_start * 1000),
            currentPeriodEnd: new Date(subscription.current_period_end * 1000),
            cancelAtPeriodEnd: subscription.cancel_at_period_end,
          },
        });

        console.log(`✅ Subscription updated: ${subscription.id}`);
        break;
      }

      case 'customer.subscription.deleted': {
        const subscription = event.data.object as Stripe.Subscription;

        await prisma.subscription.update({
          where: { stripeSubscriptionId: subscription.id },
          data: {
            status: 'CANCELED',
            endedAt: new Date(),
          },
        });

        // Update tenant status
        const sub = await prisma.subscription.findUnique({
          where: { stripeSubscriptionId: subscription.id },
        });

        if (sub) {
          await prisma.tenant.update({
            where: { id: sub.tenantId },
            data: { status: 'CANCELED' },
          });
        }

        console.log(`❌ Subscription canceled: ${subscription.id}`);
        break;
      }

      case 'invoice.paid': {
        const invoice = event.data.object as Stripe.Invoice;

        await prisma.stripeInvoice.create({
          data: {
            stripeInvoiceId: invoice.id,
            tenantId: invoice.metadata?.tenantId || '',
            amount: invoice.amount_paid / 100,
            currency: invoice.currency,
            status: 'paid',
            invoicePdf: invoice.invoice_pdf || '',
            paidAt: new Date(),
          },
        });

        console.log(`💰 Invoice paid: ${invoice.id}`);
        break;
      }

      case 'invoice.payment_failed': {
        const invoice = event.data.object as Stripe.Invoice;

        // Update subscription status
        if (invoice.subscription) {
          await prisma.subscription.update({
            where: { stripeSubscriptionId: invoice.subscription as string },
            data: { status: 'PAST_DUE' },
          });
        }

        console.log(`⚠️ Payment failed for invoice: ${invoice.id}`);
        break;
      }

      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    return NextResponse.json({ received: true });

  } catch (error) {
    console.error('Webhook error:', error);
    return NextResponse.json(
      { error: 'Webhook processing failed' },
      { status: 500 }
    );
  }
}

// Stripe webhooks require raw body, so we need to disable bodyParser
export const runtime = 'edge';