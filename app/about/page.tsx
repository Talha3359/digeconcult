import { authors } from '@/data/authors';
import Image from 'next/image';

export default function AboutPage() {
    return (
        <div className="py-12">
            {/* Hero */}
            <div className="bg-gradient-to-r from-black to-gray-900 text-white py-20">
                <div className="container-custom">
                    <h1 className="text-5xl md:text-6xl font-bold mb-6">About DigeconCult</h1>
                    <p className="text-xl md:text-2xl max-w-3xl opacity-90 leading-relaxed">
                        We explore the intersection of digital economy, technology, and culture to help you understand the forces shaping our digital future.
                    </p>
                </div>
            </div>

            {/* Mission */}
            <div className="container-custom py-16">
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-4xl font-bold mb-8">Our Mission</h2>
                    <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
                        <p>
                            DigeconCult was founded on the belief that understanding technology requires understanding its economic and cultural context. We don&apos;t just report on new gadgets or startups—we analyze how digital transformation is reshaping society, business, and human connection.
                        </p>
                        <p>
                            Our team of expert journalists, analysts, and researchers brings you in-depth coverage of the trends that matter: from blockchain and AI to the creator economy and digital nomadism.
                        </p>
                        <p>
                            We believe in rigorous reporting, diverse perspectives, and accessible explanations of complex topics. Whether you&apos;re a tech professional, business leader, or curious reader, we&apos;re here to help you navigate the digital age.
                        </p>
                    </div>
                </div>
            </div>

            {/* Mission Pillars */}
            <div className="bg-gray-50 py-16">
                <div className="container-custom">
                    <h2 className="text-3xl font-bold mb-12 text-center">What Drives Us</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        <div className="bg-white p-8 rounded-xl shadow-sm">
                            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
                                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold mb-3">Rigorous Research</h3>
                            <p className="text-gray-600 leading-relaxed">
                                Every story is backed by thorough investigation, expert interviews, and data-driven analysis. We fact-check relentlessly and cite our sources.
                            </p>
                        </div>
                        <div className="bg-white p-8 rounded-xl shadow-sm">
                            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold mb-3">Global Perspective</h3>
                            <p className="text-gray-600 leading-relaxed">
                                We cover technology&apos;s impact across cultures, economies, and communities worldwide, bringing you stories from every continent.
                            </p>
                        </div>
                        <div className="bg-white p-8 rounded-xl shadow-sm">
                            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-6">
                                <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold mb-3">Accessible Insights</h3>
                            <p className="text-gray-600 leading-relaxed">
                                Complex topics explained clearly, without sacrificing depth or nuance. We make the cutting edge understandable.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Timeline */}
            <div className="container-custom py-16">
                <h2 className="text-3xl font-bold mb-12 text-center">Our Journey</h2>
                <div className="max-w-3xl mx-auto">
                    <div className="space-y-8">
                        <div className="flex gap-6">
                            <div className="flex-shrink-0 w-24 text-right">
                                <div className="text-2xl font-bold text-gray-400">2024</div>
                            </div>
                            <div className="flex-grow border-l-4 border-black pl-6 pb-8">
                                <h3 className="text-xl font-bold mb-2">DigeconCult Founded</h3>
                                <p className="text-gray-600">Launched with a mission to bridge technology, economics, and culture in digital media coverage.</p>
                            </div>
                        </div>
                        <div className="flex gap-6">
                            <div className="flex-shrink-0 w-24 text-right">
                                <div className="text-2xl font-bold text-gray-400">2025</div>
                            </div>
                            <div className="flex-grow border-l-4 border-gray-300 pl-6 pb-8">
                                <h3 className="text-xl font-bold mb-2">Reached 50K Readers</h3>
                                <p className="text-gray-600">Our community grew to 50,000 monthly readers across 120 countries.</p>
                            </div>
                        </div>
                        <div className="flex gap-6">
                            <div className="flex-shrink-0 w-24 text-right">
                                <div className="text-2xl font-bold text-gray-400">2026</div>
                            </div>
                            <div className="flex-grow border-l-4 border-gray-300 pl-6">
                                <h3 className="text-xl font-bold mb-2">Premium Launch</h3>
                                <p className="text-gray-600">Introduced premium membership with exclusive long-form content and industry reports.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Team */}
            <div className="bg-gray-50 py-16">
                <div className="container-custom">
                    <h2 className="text-3xl font-bold mb-4 text-center">Meet Our Team</h2>
                    <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
                        Our diverse team of journalists, analysts, and researchers brings decades of combined experience covering technology and its impact on society.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        {authors.map((author) => (
                            <div key={author.id} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                                <Image
                                    src={author.avatar}
                                    alt={author.name}
                                    width={128}
                                    height={128}
                                    className="w-32 h-32 rounded-full mx-auto mb-4 object-cover ring-4 ring-gray-100"
                                />
                                <h3 className="text-xl font-bold text-center mb-1">{author.name}</h3>
                                <p className="text-sm text-gray-600 text-center mb-3 font-medium">{author.role}</p>
                                <p className="text-sm text-gray-700 text-center leading-relaxed">{author.bio}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Values */}
            <div className="container-custom py-16">
                <h2 className="text-3xl font-bold mb-12 text-center">Our Editorial Standards</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    <div className="flex gap-4">
                        <div className="text-3xl">✓</div>
                        <div>
                            <h3 className="font-bold mb-2">Independence</h3>
                            <p className="text-gray-600 text-sm">We maintain editorial independence and disclose all potential conflicts of interest.</p>
                        </div>
                    </div>
                    <div className="flex gap-4">
                        <div className="text-3xl">✓</div>
                        <div>
                            <h3 className="font-bold mb-2">Accuracy</h3>
                            <p className="text-gray-600 text-sm">We verify facts, cite sources, and issue corrections promptly when needed.</p>
                        </div>
                    </div>
                    <div className="flex gap-4">
                        <div className="text-3xl">✓</div>
                        <div>
                            <h3 className="font-bold mb-2">Transparency</h3>
                            <p className="text-gray-600 text-sm">We explain our methodology and make our reporting process clear to readers.</p>
                        </div>
                    </div>
                    <div className="flex gap-4">
                        <div className="text-3xl">✓</div>
                        <div>
                            <h3 className="font-bold mb-2">Diversity</h3>
                            <p className="text-gray-600 text-sm">We seek diverse voices and perspectives in our coverage and our team.</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Disclaimer */}
            <div className="container-custom pb-16">
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 max-w-4xl mx-auto">
                    <p className="text-sm text-gray-700 text-center">
                        <strong>Demo Notice:</strong> DigeconCult is a demonstration project. All content, team members, and organizational details are fictional and created for illustrative purposes only.
                    </p>
                </div>
            </div>
        </div>
    );
}
