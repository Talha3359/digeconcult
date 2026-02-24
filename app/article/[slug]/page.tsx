import Image from 'next/image';
import { getArticleBySlug, articles } from '@/data/articles';
import { notFound } from 'next/navigation';
import ArticleCard from '@/components/ArticleCard';

export default function ArticlePage({ params }: { params: { slug: string } }) {
    const article = getArticleBySlug(params.slug);

    if (!article) {
        notFound();
    }

    // Get related articles from same category
    const relatedArticles = articles
        .filter((a) => a.category === article.category && a.id !== article.id)
        .slice(0, 3);

    const categoryColors: Record<string, string> = {
        'digital-economy': 'bg-green-500',
        'technology': 'bg-blue-500',
        'culture': 'bg-purple-500',
    };

    return (
        <article className="py-12">
            {/* Hero Image */}
            <div className="container-custom mb-8">
                <div className="relative h-96 md:h-[500px] rounded-2xl overflow-hidden">
                    <Image
                        src={article.image}
                        alt={article.title}
                        fill
                        className="object-cover"
                        priority
                    />
                </div>
            </div>

            {/* Article Content */}
            <div className="container-custom max-w-4xl">
                {/* Category Badge */}
                <span className={`category-badge ${categoryColors[article.category]} text-white mb-4`}>
                    {article.category.replace('-', ' ')}
                </span>

                {/* Title */}
                <h1 className="text-4xl md:text-5xl font-bold mb-6 mt-4">{article.title}</h1>

                {/* Excerpt */}
                <p className="text-xl text-gray-600 mb-8">{article.excerpt}</p>

                {/* Meta */}
                <div className="flex items-center space-x-4 pb-8 mb-8 border-b border-gray-200">
                    <div className="flex items-center space-x-3">
                        <div>
                            <p className="font-semibold">{article.author}</p>
                            <p className="text-sm text-gray-600">{article.authorRole}</p>
                        </div>
                    </div>
                    <span className="text-gray-400">•</span>
                    <span className="text-sm text-gray-600">
                        {new Date(article.date).toLocaleDateString('en-US', {
                            month: 'long',
                            day: 'numeric',
                            year: 'numeric'
                        })}
                    </span>
                    <span className="text-gray-400">•</span>
                    <span className="text-sm text-gray-600">{article.readTime} read</span>
                </div>

                {/* Article Body */}
                <div className="prose prose-lg max-w-none">
                    {article.content.split('\n\n').map((paragraph, index) => (
                        <p key={index} className="mb-6 leading-relaxed">
                            {paragraph}
                        </p>
                    ))}
                </div>

                {/* Share Buttons (UI Only) */}
                <div className="mt-12 pt-8 border-t border-gray-200">
                    <p className="text-sm font-semibold mb-4">Share this article</p>
                    <div className="flex space-x-4">
                        <button className="px-4 py-2 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors text-sm font-medium">
                            Twitter
                        </button>
                        <button className="px-4 py-2 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors text-sm font-medium">
                            LinkedIn
                        </button>
                        <button className="px-4 py-2 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors text-sm font-medium">
                            Facebook
                        </button>
                        <button className="px-4 py-2 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors text-sm font-medium">
                            Copy Link
                        </button>
                    </div>
                </div>
            </div>

            {/* Related Articles */}
            {relatedArticles.length > 0 && (
                <div className="container-custom mt-16">
                    <h2 className="text-3xl font-bold mb-8">Related Articles</h2>
                    <div className="editorial-grid">
                        {relatedArticles.map((relatedArticle) => (
                            <ArticleCard key={relatedArticle.id} article={relatedArticle} />
                        ))}
                    </div>
                </div>
            )}
        </article>
    );
}

export async function generateStaticParams() {
    return articles.map((article) => ({
        slug: article.slug,
    }));
}
