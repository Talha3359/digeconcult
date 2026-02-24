'use client';

import { useEffect, useState } from 'react';

export default function TrendsPage() {
    const [counters, setCounters] = useState({
        articles: 0,
        readers: 0,
        insights: 0,
    });

    useEffect(() => {
        // Animate counters
        const targets = { articles: 1247, readers: 89432, insights: 342 };
        const duration = 2000;
        const steps = 60;
        const interval = duration / steps;

        let step = 0;
        const timer = setInterval(() => {
            step++;
            const progress = step / steps;
            setCounters({
                articles: Math.floor(targets.articles * progress),
                readers: Math.floor(targets.readers * progress),
                insights: Math.floor(targets.insights * progress),
            });

            if (step >= steps) {
                clearInterval(timer);
                setCounters(targets);
            }
        }, interval);

        return () => clearInterval(timer);
    }, []);

    const trendingTopics = [
        { topic: 'Quantum Computing', change: '+45%', trend: 'up' },
        { topic: 'DeFi Regulation', change: '+32%', trend: 'up' },
        { topic: 'Neural Interfaces', change: '+28%', trend: 'up' },
        { topic: 'Creator Economy', change: '+18%', trend: 'up' },
        { topic: 'Web3 Gaming', change: '-12%', trend: 'down' },
    ];

    return (
        <div className="container-custom py-12">
            <div className="mb-12">
                <div className="flex items-center mb-4">
                    <h1 className="text-5xl font-bold">Trends & Insights</h1>
                    <span className="ml-4 px-3 py-1 bg-red-500 text-white text-sm font-semibold rounded-full animate-pulse">
                        LIVE
                    </span>
                </div>
                <p className="text-xl text-gray-600 max-w-3xl">
                    Real-time analysis of emerging trends in digital economy, technology, and culture.
                </p>
            </div>

            {/* Live Counters */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                <div className="bg-gradient-to-br from-green-500 to-green-600 text-white p-8 rounded-2xl">
                    <p className="text-sm font-semibold mb-2 opacity-90">Total Articles</p>
                    <p className="text-5xl font-bold">{counters.articles.toLocaleString()}</p>
                </div>
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-8 rounded-2xl">
                    <p className="text-sm font-semibold mb-2 opacity-90">Monthly Readers</p>
                    <p className="text-5xl font-bold">{counters.readers.toLocaleString()}</p>
                </div>
                <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white p-8 rounded-2xl">
                    <p className="text-sm font-semibold mb-2 opacity-90">Expert Insights</p>
                    <p className="text-5xl font-bold">{counters.insights.toLocaleString()}</p>
                </div>
            </div>

            {/* Trending Topics */}
            <div className="bg-white rounded-2xl shadow-sm p-8 mb-16">
                <h2 className="text-3xl font-bold mb-6">Trending Topics</h2>
                <div className="space-y-4">
                    {trendingTopics.map((item, index) => (
                        <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                            <div className="flex items-center space-x-4">
                                <span className="text-2xl font-bold text-gray-400">#{index + 1}</span>
                                <span className="text-lg font-semibold">{item.topic}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <span className={`font-bold ${item.trend === 'up' ? 'text-green-500' : 'text-red-500'}`}>
                                    {item.change}
                                </span>
                                <svg
                                    className={`w-5 h-5 ${item.trend === 'up' ? 'text-green-500' : 'text-red-500 rotate-180'}`}
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                                </svg>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Disclaimer */}
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
                <p className="text-sm text-gray-700 text-center">
                    <strong>Demo Notice:</strong> All metrics, trends, and insights are simulated for demonstration purposes only.
                    This dashboard does not reflect real data.
                </p>
            </div>
        </div>
    );
}
