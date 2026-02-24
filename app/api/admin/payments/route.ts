import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';

const ADMIN_SESSION_VALUE = 'admin-authenticated-digeconcult';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string, {
    apiVersion: '2026-01-28.clover',
});

export async function GET(request: NextRequest) {
    const adminSession = request.cookies.get('admin_session')?.value;

    if (adminSession !== ADMIN_SESSION_VALUE) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    try {
        // Fetch charges (one-time & subscriptions)
        const [chargesResult, subscriptionsResult] = await Promise.all([
            stripe.charges.list({ limit: 100, expand: ['data.customer'] }),
            stripe.subscriptions.list({ limit: 100, expand: ['data.customer'] }),
        ]);

        const charges = chargesResult.data.map((charge) => ({
            id: charge.id,
            type: 'charge',
            amount: charge.amount / 100,
            currency: charge.currency.toUpperCase(),
            status: charge.status,
            email:
                typeof charge.customer === 'object' && charge.customer !== null
                    ? (charge.customer as Stripe.Customer).email ?? 'N/A'
                    : 'N/A',
            description: charge.description ?? 'Payment',
            date: new Date(charge.created * 1000).toISOString(),
        }));

        const subscriptions = subscriptionsResult.data.map((sub) => ({
            id: sub.id,
            type: 'subscription',
            amount: (sub.items.data[0]?.price?.unit_amount ?? 0) / 100,
            currency: (sub.currency ?? 'usd').toUpperCase(),
            status: sub.status,
            email:
                typeof sub.customer === 'object' && sub.customer !== null
                    ? (sub.customer as Stripe.Customer).email ?? 'N/A'
                    : 'N/A',
            description: sub.items.data[0]?.price?.product
                ? `Subscription – ${sub.items.data[0].price.product}`
                : 'Subscription',
            date: new Date(sub.created * 1000).toISOString(),
        }));

        const all = [...charges, ...subscriptions].sort(
            (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
        );

        return NextResponse.json({ payments: all });
    } catch (error) {
        console.error('Stripe fetch error:', error);
        return NextResponse.json(
            { error: 'Failed to fetch payment records' },
            { status: 500 }
        );
    }
}
