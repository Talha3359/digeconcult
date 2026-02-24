import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string, {
    apiVersion: '2026-01-28.clover',
});

// Price map: plan + billing cycle -> amount in cents
const PRICE_MAP: Record<string, Record<string, number>> = {
    Premium: {
        monthly: 1200,  // $12.00
        yearly: 12000,  // $120.00
    },
    'Pro Insider': {
        monthly: 2500,  // $25.00
        yearly: 25000,  // $250.00
    },
};

export async function POST(req: NextRequest) {
    try {
        const { planName, billingCycle } = await req.json();

        if (!planName || !billingCycle) {
            return NextResponse.json(
                { error: 'Missing planName or billingCycle' },
                { status: 400 }
            );
        }

        const planPrices = PRICE_MAP[planName];
        if (!planPrices) {
            return NextResponse.json(
                { error: `Plan "${planName}" is not a paid plan` },
                { status: 400 }
            );
        }

        const unitAmount = planPrices[billingCycle];
        if (!unitAmount) {
            return NextResponse.json(
                { error: `Invalid billing cycle: ${billingCycle}` },
                { status: 400 }
            );
        }

        const interval = billingCycle === 'yearly' ? 'year' : 'month';
        const baseUrl = req.headers.get('origin') || 'http://localhost:3000';

        const session = await stripe.checkout.sessions.create({
            payment_method_types: ['card'],
            mode: 'subscription',
            line_items: [
                {
                    price_data: {
                        currency: 'usd',
                        product_data: {
                            name: `DigeConsult ${planName} Plan`,
                            description: `${planName} – billed ${billingCycle}`,
                        },
                        unit_amount: unitAmount,
                        recurring: {
                            interval,
                        },
                    },
                    quantity: 1,
                },
            ],
            success_url: `${baseUrl}/success?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${baseUrl}/cancel`,
        });

        return NextResponse.json({ url: session.url });
    } catch (error: unknown) {
        console.error('Stripe error:', error);
        const message =
            error instanceof Error ? error.message : 'Internal server error';
        return NextResponse.json({ error: message }, { status: 500 });
    }
}
