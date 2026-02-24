import ArticleCard from '@/components/ArticleCard';
import { getFeaturedArticles } from '@/data/articles';

export default function FeaturedPage() {
    const featured = getFeaturedArticles();

    return (
        <div className="py-12">
            {/* Hero */}
            <div className="bg-gradient-to-r from-purple-900 to-blue-900 text-white py-20">
                <div className="container-custom">
                    <h1 className="text-5xl md:text-6xl font-bold mb-6">Featured Stories</h1>
                    <p className="text-xl md:text-2xl max-w-3xl opacity-90 leading-relaxed">
                        Our most impactful and in-depth coverage of the forces shaping digital economy, technology, and culture.
                    </p>
                </div>
            </div>

            {/* Editor's Note */}
            <div className="container-custom py-12">
                <div className="bg-gradient-to-br from-gray-50 to-white border-l-4 border-black p-8 rounded-r-xl max-w-4xl">
                    <div className="flex items-start gap-4">
                        <div className="text-4xl">✍️</div>
                        <div>
                            <h2 className="text-xl font-bold mb-2">Editor&apos;s Note</h2>
                            <p className="text-gray-700 leading-relaxed">
                                These stories represent our deepest investigations into the trends reshaping our world. Each piece combines rigorous research, expert interviews, and data-driven analysis to bring you insights you won&apos;t find anywhere else.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Featured Articles */}
            <div className="container-custom pb-16">
                <div className="space-y-12">
                    {featured.map((article, index) => (
                        <div key={article.id}>
                            {index === 0 ? (
                                <div>
                                    <div className="inline-block bg-black text-white px-4 py-1 text-sm font-semibold mb-4 rounded-full">
                                        🌟 Top Story
                                    </div>
                                    <ArticleCard article={article} featured />
                                </div>
                            ) : (
                                <div>
                                    <div className="inline-block bg-gray-200 text-gray-800 px-4 py-1 text-sm font-semibold mb-4 rounded-full">
                                        Featured #{index + 1}
                                    </div>
                                    <ArticleCard article={article} />
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            {/* CTA Section */}
            <div className="bg-black text-white py-16">
                <div className="container-custom text-center">
                    <h2 className="text-3xl font-bold mb-4">Want More In-Depth Analysis?</h2>
                    <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                        Premium members get access to exclusive long-form stories, industry reports, and trend analysis.
                    </p>
                    <a href="/pricing" className="inline-block bg-white text-black px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                        View Pricing Plans
                    </a>
                </div>
            </div>
        </div>
    );
}
