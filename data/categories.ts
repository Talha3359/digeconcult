export interface Category {
    id: string;
    name: string;
    slug: string;
    description: string;
    color: string;
    icon: string;
}

export const categories: Category[] = [
    {
        id: '1',
        name: 'Digital Economy',
        slug: 'digital-economy',
        description: 'Exploring the transformation of commerce, finance, and business in the digital age',
        color: '#10b981',
        icon: '💰',
    },
    {
        id: '2',
        name: 'Technology',
        slug: 'technology',
        description: 'Breaking developments in AI, quantum computing, and emerging technologies',
        color: '#3b82f6',
        icon: '🚀',
    },
    {
        id: '3',
        name: 'Culture',
        slug: 'culture',
        description: 'How digital technology shapes identity, community, and human connection',
        color: '#8b5cf6',
        icon: '🎭',
    },
];

export function getCategoryBySlug(slug: string): Category | undefined {
    return categories.find(cat => cat.slug === slug);
}
