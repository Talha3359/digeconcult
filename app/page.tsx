'use client';

import ArticleCard from '@/components/ArticleCard';
import { getFeaturedArticles, getLatestArticles } from '@/data/articles';
import { categories } from '@/data/categories';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { translations } from '@/data/translations';

export default function HomePage() {
    const { lang } = useLanguage();
    const T = translations[lang];

    const featured = getFeaturedArticles();
    const latest = getLatestArticles(6);

    return (
        <div>
            {/* Hero Section – Featured Article */}
            {featured[0] && (
                <section className="container-custom py-8">
                    <ArticleCard article={featured[0]} featured />
                </section>
            )}

            {/* Stats Section */}
            <section className="bg-gradient-to-r from-gray-900 to-black text-white py-16">
                <div className="container-custom">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        <div>
                            <div className="text-4xl md:text-5xl font-bold mb-2">1,247</div>
                            <div className="text-gray-400 text-sm uppercase tracking-wider">{T.home_articles_published}</div>
                        </div>
                        <div>
                            <div className="text-4xl md:text-5xl font-bold mb-2">89K+</div>
                            <div className="text-gray-400 text-sm uppercase tracking-wider">{T.home_monthly_readers}</div>
                        </div>
                        <div>
                            <div className="text-4xl md:text-5xl font-bold mb-2">342</div>
                            <div className="text-gray-400 text-sm uppercase tracking-wider">{T.home_expert_insights}</div>
                        </div>
                        <div>
                            <div className="text-4xl md:text-5xl font-bold mb-2">50+</div>
                            <div className="text-gray-400 text-sm uppercase tracking-wider">{T.home_industry_partners}</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Latest Articles */}
            <section className="container-custom py-16">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h2 className="text-4xl font-bold mb-2">{T.home_latest_title}</h2>
                        <p className="text-gray-600 text-lg">{T.home_latest_subtitle}</p>
                    </div>
                    <Link href="/featured" className="hidden md:block text-sm font-semibold hover:underline">
                        {T.home_view_all}
                    </Link>
                </div>
                <div className="editorial-grid">
                    {latest.map((article) => (
                        <ArticleCard key={article.id} article={article} />
                    ))}
                </div>
            </section>

            {/* Trending Topics */}
            <section className="bg-gray-50 py-16">
                <div className="container-custom">
                    <h2 className="text-3xl font-bold mb-8 text-center">{T.home_trending_title}</h2>
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                        {['Quantum Computing', 'DeFi', 'Neural Interfaces', 'Creator Economy', 'Web3'].map((topic, index) => (
                            <div key={index} className="bg-white p-4 rounded-lg text-center hover:shadow-md transition-shadow cursor-pointer">
                                <div className="text-2xl font-bold text-gray-400 mb-1">#{index + 1}</div>
                                <div className="font-semibold text-sm">{topic}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Category Highlights */}
            <section className="container-custom py-16">
                <h2 className="text-4xl font-bold mb-4 text-center">{T.home_explore_title}</h2>
                <p className="text-xl text-gray-600 mb-12 text-center max-w-3xl mx-auto">
                    {T.home_explore_subtitle}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {categories.map((category) => (
                        <Link
                            key={category.id}
                            href={`/${category.slug}`}
                            className="group bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-black"
                        >
                            <div className="text-5xl mb-4">{category.icon}</div>
                            <h3 className="text-2xl font-bold mb-3 group-hover:text-gray-600 transition-colors">
                                {category.name}
                            </h3>
                            <p className="text-gray-600 mb-6 leading-relaxed">{category.description}</p>
                            <span className="inline-flex items-center text-sm font-semibold text-black group-hover:underline">
                                {T.home_explore_cta} {category.name}
                                <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                </svg>
                            </span>
                        </Link>
                    ))}
                </div>
            </section>

            {/* Testimonials */}
            <section className="bg-gradient-to-br from-purple-50 to-blue-50 py-16">
                <div className="container-custom">
                    <h2 className="text-3xl font-bold mb-12 text-center">{T.home_testimonials_title}</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="bg-white p-8 rounded-xl shadow-sm">
                            <div className="flex mb-4">
                                {[...Array(5)].map((_, i) => (
                                    <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                    </svg>
                                ))}
                            </div>
                            <p className="text-gray-700 mb-4 italic">&quot;DigeconCult provides the most insightful analysis on digital trends. Essential reading for anyone in tech.&quot;</p>
                            <div className="font-semibold">Sarah Johnson</div>
                            <div className="text-sm text-gray-600">Tech Entrepreneur</div>
                        </div>
                        <div className="bg-white p-8 rounded-xl shadow-sm">
                            <div className="flex mb-4">
                                {[...Array(5)].map((_, i) => (
                                    <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                    </svg>
                                ))}
                            </div>
                            <p className="text-gray-700 mb-4 italic">&quot;The depth of research and quality of writing is unmatched. I&apos;ve learned so much about the creator economy.&quot;</p>
                            <div className="font-semibold">Michael Chen</div>
                            <div className="text-sm text-gray-600">Content Creator</div>
                        </div>
                        <div className="bg-white p-8 rounded-xl shadow-sm">
                            <div className="flex mb-4">
                                {[...Array(5)].map((_, i) => (
                                    <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                    </svg>
                                ))}
                            </div>
                            <p className="text-gray-700 mb-4 italic">&quot;Finally, a publication that explains complex tech topics without dumbing them down. Brilliant work.&quot;</p>
                            <div className="font-semibold">Dr. Amara Okonkwo</div>
                            <div className="text-sm text-gray-600">AI Researcher</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Newsletter CTA */}
            <section className="container-custom py-16">
                <div className="bg-gradient-to-r from-black to-gray-900 text-white rounded-2xl p-12 text-center relative overflow-hidden">
                    <div className="absolute inset-0 opacity-10">
                        <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full -translate-x-1/2 -translate-y-1/2"></div>
                        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full translate-x-1/2 translate-y-1/2"></div>
                    </div>
                    <div className="relative z-10">
                        <h2 className="text-4xl font-bold mb-4">{T.home_newsletter_title}</h2>
                        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                            {T.home_newsletter_subtitle}
                        </p>
                        <form className="max-w-md mx-auto flex gap-4">
                            <input
                                type="email"
                                placeholder={T.home_newsletter_placeholder}
                                className="flex-1 px-6 py-4 rounded-lg text-black focus:outline-none focus:ring-2 focus:ring-white"
                            />
                            <button type="submit" className="px-8 py-4 bg-white text-black font-semibold rounded-lg hover:bg-gray-100 transition-colors">
                                {T.home_newsletter_btn}
                            </button>
                        </form>
                        <p className="text-xs text-gray-400 mt-4">{T.home_newsletter_note}</p>
                    </div>
                </div>
            </section>
        </div>
    );
}
