'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function PricingPage() {
    const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
    const [loadingPlan, setLoadingPlan] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    const plans = [
        {
            name: 'Free',
            description: 'Perfect for casual readers',
            monthlyPrice: 0,
            yearlyPrice: 0,
            features: [
                '5 articles per month',
                'Standard newsletters',
                'Ads enabled',
                'Basic access to content',
                'Community access',
            ],
            cta: 'Start Free',
            ctaLink: '/signup',
            popular: false,
            isPaid: false,
        },
        {
            name: 'Premium',
            description: 'For dedicated readers',
            monthlyPrice: 12,
            yearlyPrice: 120,
            features: [
                'Unlimited articles',
                'Exclusive long-form stories',
                'Ad-free experience',
                'Early access to features',
                'Premium newsletters',
                'Offline reading',
            ],
            cta: 'Upgrade to Premium',
            popular: true,
            isPaid: true,
        },
        {
            name: 'Pro Insider',
            description: 'For professionals and enthusiasts',
            monthlyPrice: 25,
            yearlyPrice: 250,
            features: [
                'Everything in Premium',
                'Industry reports & analysis',
                'Trend analysis dashboards',
                'Priority newsletters',
                'Exclusive community access',
                'Direct analyst access',
                'Custom alerts',
            ],
            cta: 'Go Pro',
            popular: false,
            isPaid: true,
        },
    ];

    const handleCheckout = async (planName: string) => {
        setError(null);
        setLoadingPlan(planName);
        try {
            const response = await fetch('/api/create-checkout-session', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ planName, billingCycle }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Failed to create checkout session');
            }

            if (data.url) {
                window.location.href = data.url;
            }
        } catch (err: unknown) {
            const message = err instanceof Error ? err.message : 'Something went wrong';
            setError(message);
        } finally {
            setLoadingPlan(null);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 py-16">
            <div className="container-custom">
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-5xl font-bold mb-4">Choose Your Plan</h1>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
                        Get unlimited access to in-depth analysis, exclusive stories, and expert insights.
                    </p>

                    {/* Billing Toggle */}
                    <div className="inline-flex items-center bg-white rounded-full p-1 shadow-sm">
                        <button
                            onClick={() => setBillingCycle('monthly')}
                            className={`px-6 py-2 rounded-full font-semibold transition-colors ${billingCycle === 'monthly'
                                ? 'bg-black text-white'
                                : 'text-gray-600 hover:text-black'
                                }`}
                        >
                            Monthly
                        </button>
                        <button
                            onClick={() => setBillingCycle('yearly')}
                            className={`px-6 py-2 rounded-full font-semibold transition-colors ${billingCycle === 'yearly'
                                ? 'bg-black text-white'
                                : 'text-gray-600 hover:text-black'
                                }`}
                        >
                            Yearly
                            <span className="ml-2 text-xs bg-green-500 text-white px-2 py-1 rounded-full">
                                Save 17%
                            </span>
                        </button>
                    </div>
                </div>

                {/* Error Banner */}
                {error && (
                    <div className="max-w-4xl mx-auto mb-8 bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3">
                        <svg className="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <div>
                            <p className="font-semibold text-red-700">Payment Error</p>
                            <p className="text-sm text-red-600">{error}</p>
                        </div>
                        <button onClick={() => setError(null)} className="ml-auto text-red-400 hover:text-red-600">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                )}

                {/* Pricing Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-12">
                    {plans.map((plan) => (
                        <div
                            key={plan.name}
                            className={`bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow relative ${plan.popular ? 'ring-2 ring-black' : ''
                                }`}
                        >
                            {plan.popular && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-black text-white px-4 py-1 rounded-full text-sm font-semibold">
                                    Most Popular
                                </div>
                            )}

                            <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                            <p className="text-gray-600 mb-6">{plan.description}</p>

                            <div className="mb-6">
                                <span className="text-5xl font-bold">
                                    ${billingCycle === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice}
                                </span>
                                <span className="text-gray-600">
                                    /{billingCycle === 'monthly' ? 'month' : 'year'}
                                </span>
                            </div>

                            {/* CTA Button */}
                            {plan.isPaid ? (
                                <button
                                    onClick={() => handleCheckout(plan.name)}
                                    disabled={loadingPlan === plan.name}
                                    className={`block w-full text-center py-3 rounded-md font-semibold mb-6 transition-colors ${plan.popular
                                        ? 'bg-black text-white hover:bg-gray-800 disabled:bg-gray-400'
                                        : 'bg-gray-100 text-black hover:bg-gray-200 disabled:bg-gray-100 disabled:text-gray-400'
                                        } disabled:cursor-not-allowed`}
                                >
                                    {loadingPlan === plan.name ? (
                                        <span className="flex items-center justify-center gap-2">
                                            <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                                            </svg>
                                            Redirecting...
                                        </span>
                                    ) : (
                                        plan.cta
                                    )}
                                </button>
                            ) : (
                                <Link
                                    href="/signup"
                                    className="block w-full text-center py-3 rounded-md font-semibold mb-6 bg-gray-100 text-black hover:bg-gray-200 transition-colors"
                                >
                                    {plan.cta}
                                </Link>
                            )}

                            <ul className="space-y-3">
                                {plan.features.map((feature, index) => (
                                    <li key={index} className="flex items-start">
                                        <svg
                                            className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M5 13l4 4L19 7"
                                            />
                                        </svg>
                                        <span className="text-sm text-gray-700">{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Secure Payment Badge */}
                <div className="flex items-center justify-center gap-2 text-sm text-gray-500 mb-12">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                    <span>Secure payments powered by Stripe. Cancel anytime.</span>
                </div>

                {/* FAQ Section */}
                <div className="mt-8 max-w-3xl mx-auto">
                    <h2 className="text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
                    <div className="space-y-6">
                        <div className="bg-white p-6 rounded-lg">
                            <h3 className="font-bold mb-2">Can I cancel anytime?</h3>
                            <p className="text-gray-600">Yes, you can cancel your subscription at any time with no penalties or cancellation fees.</p>
                        </div>
                        <div className="bg-white p-6 rounded-lg">
                            <h3 className="font-bold mb-2">What payment methods do you accept?</h3>
                            <p className="text-gray-600">We accept all major credit and debit cards (Visa, Mastercard, American Express) through our secure Stripe payment gateway.</p>
                        </div>
                        <div className="bg-white p-6 rounded-lg">
                            <h3 className="font-bold mb-2">Is there a free trial?</h3>
                            <p className="text-gray-600">The Free plan is available permanently with limited access. Upgrade to Premium or Pro Insider anytime for full access.</p>
                        </div>
                        <div className="bg-white p-6 rounded-lg">
                            <h3 className="font-bold mb-2">Is my payment information secure?</h3>
                            <p className="text-gray-600">Absolutely. All payments are processed by Stripe, a PCI-DSS Level 1 certified payment provider. We never store your card details.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
