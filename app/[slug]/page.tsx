import ArticleCard from '@/components/ArticleCard';
import { getArticlesByCategory } from '@/data/articles';
import { getCategoryBySlug } from '@/data/categories';
import { notFound } from 'next/navigation';

export default function CategoryPage({ params }: { params: { slug: string } }) {
    const category = getCategoryBySlug(params.slug);

    if (!category) {
        notFound();
    }

    const articles = getArticlesByCategory(params.slug);

    return (
        <div className="container-custom py-12">
            {/* Category Header */}
            <div className="mb-12">
                <div className="flex items-center mb-4">
                    <span className="text-5xl mr-4">{category.icon}</span>
                    <h1 className="text-5xl font-bold">{category.name}</h1>
                </div>
                <p className="text-xl text-gray-600 max-w-3xl">{category.description}</p>
            </div>

            {/* Articles Grid */}
            {articles.length > 0 ? (
                <div className="editorial-grid">
                    {articles.map((article) => (
                        <ArticleCard key={article.id} article={article} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-16">
                    <p className="text-gray-600 text-lg">No articles found in this category yet.</p>
                </div>
            )}
        </div>
    );
}

export async function generateStaticParams() {
    return [
        { slug: 'digital-economy' },
        { slug: 'technology' },
        { slug: 'culture' },
    ];
}
