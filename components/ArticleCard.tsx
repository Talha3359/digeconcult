import Link from 'next/link';
import Image from 'next/image';
import { Article } from '@/data/articles';

interface ArticleCardProps {
    article: Article;
    featured?: boolean;
}

export default function ArticleCard({ article, featured = false }: ArticleCardProps) {
    const categoryColors: Record<string, string> = {
        'digital-economy': 'bg-green-500',
        'technology': 'bg-blue-500',
        'culture': 'bg-purple-500',
    };

    if (featured) {
        return (
            <Link href={`/article/${article.slug}`} className="article-card group block">
                <div className="relative h-96 md:h-[500px] overflow-hidden rounded-lg">
                    <Image
                        src={article.image}
                        alt={article.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                        <span className={`category-badge ${categoryColors[article.category]} text-white mb-4`}>
                            {article.category.replace('-', ' ')}
                        </span>
                        <h2 className="text-3xl md:text-4xl font-bold mb-3 group-hover:text-gray-200 transition-colors">
                            {article.title}
                        </h2>
                        <p className="text-lg text-gray-200 mb-4 line-clamp-2">
                            {article.excerpt}
                        </p>
                        <div className="flex items-center space-x-4 text-sm">
                            <span>{article.author}</span>
                            <span>•</span>
                            <span>{new Date(article.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                            <span>•</span>
                            <span>{article.readTime}</span>
                        </div>
                    </div>
                </div>
            </Link>
        );
    }

    return (
        <Link href={`/article/${article.slug}`} className="article-card group block card">
            <div className="relative h-48 overflow-hidden">
                <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
            </div>
            <div className="p-6">
                <span className={`category-badge ${categoryColors[article.category]} text-white mb-3`}>
                    {article.category.replace('-', ' ')}
                </span>
                <h3 className="text-xl font-bold mb-2 group-hover:text-gray-600 transition-colors line-clamp-2">
                    {article.title}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-3 text-sm">
                    {article.excerpt}
                </p>
                <div className="flex items-center justify-between text-xs text-gray-500">
                    <span className="font-medium">{article.author}</span>
                    <div className="flex items-center space-x-2">
                        <span>{new Date(article.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                        <span>•</span>
                        <span>{article.readTime}</span>
                    </div>
                </div>
            </div>
        </Link>
    );
}
