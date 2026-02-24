export interface Video {
    id: string;
    title: string;
    description: string;
    youtubeId: string;
    thumbnail: string;
    duration: string;
    category: string;
    date: string;
}

export const videos: Video[] = [
    {
        id: '1',
        title: 'The Future of Quantum Computing Explained',
        description: 'A deep dive into how quantum computers work and their potential impact on cryptography and computing.',
        youtubeId: 'JhHMJCUmq28',
        thumbnail: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&q=80',
        duration: '15:42',
        category: 'Technology',
        date: '2026-02-10',
    },
    {
        id: '2',
        title: 'Understanding Blockchain and Cryptocurrency',
        description: 'An accessible explanation of how blockchain technology powers cryptocurrencies and decentralized applications.',
        youtubeId: 'SSo_EIwHSd4',
        thumbnail: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&q=80',
        duration: '12:18',
        category: 'Digital Economy',
        date: '2026-02-08',
    },
    {
        id: '3',
        title: 'The Psychology of Social Media Addiction',
        description: 'Exploring the neuroscience behind social media engagement and its impact on mental health.',
        youtubeId: 'd6eaed6e1',
        thumbnail: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=800&q=80',
        duration: '18:30',
        category: 'Culture',
        date: '2026-02-05',
    },
    {
        id: '4',
        title: 'AI and the Future of Work',
        description: 'How artificial intelligence is transforming industries and what it means for the workforce.',
        youtubeId: 'Sqa8Zo2XWc4',
        thumbnail: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80',
        duration: '20:15',
        category: 'Technology',
        date: '2026-02-03',
    },
    {
        id: '5',
        title: 'The Creator Economy Revolution',
        description: 'Inside the business models powering independent creators and the platforms that support them.',
        youtubeId: 'example5',
        thumbnail: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=800&q=80',
        duration: '14:22',
        category: 'Digital Economy',
        date: '2026-02-01',
    },
    {
        id: '6',
        title: 'Virtual Reality and Human Connection',
        description: 'Examining how VR technology is creating new forms of social interaction and community.',
        youtubeId: 'example6',
        thumbnail: 'https://images.unsplash.com/photo-1626379953822-baec19c3accd?w=800&q=80',
        duration: '16:45',
        category: 'Culture',
        date: '2026-01-28',
    },
];
