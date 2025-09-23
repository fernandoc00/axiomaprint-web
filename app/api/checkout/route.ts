import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2024-11-20.acacia',
});

const PLANS = {
  basic_monthly: {
    priceId: process.env.STRIPE_PRICE_BASIC_MONTHLY,
    name: 'Plan Básico Mensual',
  },
  basic_yearly: {
    priceId: process.env.STRIPE_PRICE_BASIC_YEARLY,
    name: 'Plan Básico Anual',
  },
  pro_monthly: {
    priceId: process.env.STRIPE_PRICE_PRO_MONTHLY,
    name: 'Plan Profesional Mensual',
  },
  pro_yearly: {
    priceId: process.env.STRIPE_PRICE_PRO_YEARLY,
    name: 'Plan Profesional Anual',
  },
  enterprise_monthly: {
    priceId: process.env.STRIPE_PRICE_ENTERPRISE_MONTHLY,
    name: 'Plan Enterprise Mensual',
  },
  enterprise_yearly: {
    priceId: process.env.STRIPE_PRICE_ENTERPRISE_YEARLY,
    name: 'Plan Enterprise Anual',
  },
};

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { planId, email, tenantName } = body;

    if (!planId || !email || !tenantName) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const plan = PLANS[planId as keyof typeof PLANS];
    if (!plan || !plan.priceId) {
      return NextResponse.json(
        { error: 'Invalid plan selected' },
        { status: 400 }
      );
    }

    // Create or retrieve customer
    let customer;
    const existingCustomers = await stripe.customers.list({
      email: email,
      limit: 1,
    });

    if (existingCustomers.data.length > 0) {
      customer = existingCustomers.data[0];
    } else {
      customer = await stripe.customers.create({
        email: email,
        metadata: {
          tenantName: tenantName,
        },
      });
    }

    // Create checkout session
    const session = await stripe.checkout.sessions.create({
      customer: customer.id,
      payment_method_types: ['card'],
      billing_address_collection: 'required',
      line_items: [
        {
          price: plan.priceId,
          quantity: 1,
        },
      ],
      mode: 'subscription',
      allow_promotion_codes: true,
      subscription_data: {
        trial_period_days: 30,
        metadata: {
          tenantName: tenantName,
        },
      },
      success_url: `${process.env.NEXT_PUBLIC_APP_URL}/portal/welcome?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/precios`,
      metadata: {
        tenantName: tenantName,
        planId: planId,
      },
    });

    return NextResponse.json({
      sessionId: session.id,
      url: session.url
    });

  } catch (error) {
    console.error('Checkout error:', error);
    return NextResponse.json(
      { error: 'Error creating checkout session' },
      { status: 500 }
    );
  }
}