import Link from 'next/link';

export default function CancelPage() {
    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center py-16">
            <div className="bg-white rounded-2xl shadow-md p-12 max-w-md w-full text-center">
                {/* X Icon */}
                <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg
                        className="w-10 h-10 text-red-500"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M6 18L18 6M6 6l12 12"
                        />
                    </svg>
                </div>

                <h1 className="text-3xl font-bold mb-3">Payment Cancelled</h1>
                <p className="text-gray-600 mb-8">
                    Your payment was cancelled. No charges were made. You can try again
                    anytime by returning to the pricing page.
                </p>

                <div className="space-y-3">
                    <Link
                        href="/pricing"
                        className="block w-full bg-black text-white py-3 rounded-md font-semibold hover:bg-gray-800 transition-colors"
                    >
                        Back to Pricing
                    </Link>
                    <Link
                        href="/"
                        className="block w-full bg-gray-100 text-black py-3 rounded-md font-semibold hover:bg-gray-200 transition-colors"
                    >
                        Go Home
                    </Link>
                </div>
            </div>
        </div>
    );
}
