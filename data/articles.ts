export interface Article {
    id: string;
    title: string;
    excerpt: string;
    content: string;
    author: string;
    authorRole: string;
    date: string;
    readTime: string;
    category: 'digital-economy' | 'technology' | 'culture';
    image: string;
    slug: string;
    featured?: boolean;
}

export const articles: Article[] = [
    {
        id: '1',
        title: 'The Rise of Decentralized Finance: Reshaping Global Economics',
        excerpt: 'How blockchain technology is democratizing access to financial services and challenging traditional banking systems.',
        content: `The financial landscape is undergoing a seismic shift. Decentralized Finance (DeFi) has emerged as a powerful force, challenging centuries-old banking institutions and offering unprecedented access to financial services for billions of people worldwide.

At its core, DeFi leverages blockchain technology to create open, permissionless financial systems. Unlike traditional banks that act as intermediaries, DeFi protocols enable peer-to-peer transactions, lending, borrowing, and trading without centralized control.

The implications are profound. In regions where traditional banking infrastructure is limited or non-existent, DeFi provides a lifeline. Anyone with a smartphone and internet connection can access sophisticated financial instruments that were previously reserved for the wealthy or well-connected.

However, this revolution comes with challenges. Regulatory uncertainty, security vulnerabilities, and the complexity of these systems pose significant barriers to mainstream adoption. As governments and institutions grapple with how to regulate this new frontier, the future of finance hangs in the balance.`,
        author: 'Sarah Chen',
        authorRole: 'Economics Editor',
        date: '2026-02-15',
        readTime: '8 min',
        category: 'digital-economy',
        image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=1200&q=80',
        slug: 'rise-of-decentralized-finance',
        featured: true,
    },
    {
        id: '2',
        title: 'Quantum Computing Breakthrough: The End of Classical Encryption',
        excerpt: 'Scientists achieve quantum supremacy milestone that could render current encryption methods obsolete within a decade.',
        content: `In a groundbreaking development that has sent shockwaves through the cybersecurity community, researchers at the Quantum Computing Institute have demonstrated a quantum computer capable of breaking RSA-2048 encryption in under 10 hours.

This achievement, long predicted but sooner than expected, marks a critical inflection point in the race to develop quantum-resistant cryptography. Current encryption standards that protect everything from banking transactions to government communications could become vulnerable within the next decade.

The implications extend far beyond cybersecurity. Quantum computing promises to revolutionize drug discovery, climate modeling, and artificial intelligence. However, the same power that could solve humanity's greatest challenges also poses existential risks to our digital infrastructure.

Tech giants and governments are now racing to develop post-quantum cryptography standards. The National Institute of Standards and Technology (NIST) has already begun standardizing quantum-resistant algorithms, but the transition will be complex and costly.`,
        author: 'Marcus Rodriguez',
        authorRole: 'Technology Correspondent',
        date: '2026-02-14',
        readTime: '10 min',
        category: 'technology',
        image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=1200&q=80',
        slug: 'quantum-computing-breakthrough',
        featured: true,
    },
    {
        id: '3',
        title: 'Digital Nomadism: The Cultural Shift Redefining Work and Identity',
        excerpt: 'As remote work becomes permanent, a new global culture emerges among those who work from anywhere.',
        content: `The pandemic accelerated a trend that was already underway: the decoupling of work from physical location. Now, five years later, digital nomadism has evolved from a niche lifestyle choice into a mainstream cultural phenomenon affecting millions worldwide.

This shift is reshaping not just how we work, but who we are. Traditional markers of identity—nationality, hometown, local community—are being supplemented or replaced by digital-first affiliations. Nomads form communities in Slack channels and Discord servers, their social lives as likely to exist in virtual spaces as physical ones.

Cities are adapting. Lisbon, Bali, and Mexico City have emerged as nomad hubs, offering specialized visas and infrastructure. Co-living spaces blend work, leisure, and community in ways that challenge traditional boundaries between professional and personal life.

Yet this freedom comes with costs. The constant movement can be isolating. The lack of roots creates anxiety. And the privilege inherent in this lifestyle—requiring both financial resources and passport power—raises questions about who gets to participate in this new cultural paradigm.`,
        author: 'Amara Okafor',
        authorRole: 'Culture Writer',
        date: '2026-02-13',
        readTime: '7 min',
        category: 'culture',
        image: 'https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?w=1200&q=80',
        slug: 'digital-nomadism-cultural-shift',
        featured: true,
    },
    {
        id: '4',
        title: 'The Attention Economy: How Tech Giants Monetize Your Focus',
        excerpt: 'An investigation into the psychological techniques used to capture and commodify human attention.',
        content: `Your attention is the most valuable commodity in the digital age. Tech companies have built trillion-dollar empires by capturing, measuring, and selling it. But at what cost to society?

This investigation reveals the sophisticated psychological techniques employed by social media platforms, streaming services, and mobile apps to maximize engagement. From infinite scroll to push notifications timed for maximum impact, every feature is designed to keep you hooked.

The consequences extend beyond individual productivity. Studies show links between heavy social media use and rising rates of anxiety, depression, and political polarization. The very fabric of democratic discourse is being reshaped by algorithms optimized for engagement rather than truth.

Regulators are beginning to take notice. The EU's Digital Services Act and proposed legislation in the US aim to curb the most manipulative practices. But can regulation keep pace with innovation in an industry where the incentives remain fundamentally misaligned with user wellbeing?`,
        author: 'David Kim',
        authorRole: 'Investigative Reporter',
        date: '2026-02-12',
        readTime: '12 min',
        category: 'digital-economy',
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80',
        slug: 'attention-economy-investigation',
    },
    {
        id: '5',
        title: 'Neural Interfaces: The Race to Connect Brains to Computers',
        excerpt: 'Brain-computer interfaces move from science fiction to clinical trials, promising to restore mobility and enhance cognition.',
        content: `The boundary between human and machine is blurring. Neural interface technology, once confined to science fiction, is now in advanced clinical trials with results that exceed even optimistic predictions.

Companies like Neuralink, Synchron, and Paradromics are developing brain-computer interfaces (BCIs) that could restore mobility to paralyzed patients, return speech to those who've lost it, and potentially enhance cognitive abilities in healthy individuals.

Recent trials have shown remarkable success. A patient with ALS was able to communicate at 62 words per minute using only their thoughts. Another, paralyzed from the neck down, controlled a robotic arm with precision sufficient to feed themselves.

But the technology raises profound ethical questions. If BCIs can enhance cognition, will they create a new form of inequality between the augmented and unaugmented? What happens to privacy when thoughts can be read? And who owns the data generated by our brains?`,
        author: 'Dr. Elena Volkov',
        authorRole: 'Neurotechnology Analyst',
        date: '2026-02-11',
        readTime: '9 min',
        category: 'technology',
        image: 'https://images.unsplash.com/photo-1617791160505-6f00504e3519?w=1200&q=80',
        slug: 'neural-interfaces-brain-computers',
    },
    {
        id: '6',
        title: 'The Creator Economy Matures: From Side Hustle to Sustainable Career',
        excerpt: 'Independent creators are building sustainable businesses, but platform dependence remains a critical vulnerability.',
        content: `The creator economy has matured from a collection of side hustles into a legitimate career path for millions. Creators are no longer just influencers—they're entrepreneurs building diversified businesses across multiple platforms and revenue streams.

This evolution is driven by sophisticated tools and infrastructure. Platforms like Patreon, Substack, and Gumroad enable direct monetization. Analytics tools provide insights once available only to major media companies. And creator-focused agencies offer services from brand partnerships to financial planning.

The numbers are staggering. The creator economy is estimated at over $250 billion, with top creators earning millions annually. But success stories mask a harsh reality: most creators struggle to earn a living wage, and platform algorithm changes can devastate businesses overnight.

The next phase of the creator economy will be defined by ownership and independence. Creators are increasingly building their own platforms, email lists, and communities to reduce dependence on algorithmic distribution. The question is whether they can achieve true independence or remain fundamentally beholden to the platforms that discovered them.`,
        author: 'Jordan Martinez',
        authorRole: 'Digital Culture Reporter',
        date: '2026-02-10',
        readTime: '8 min',
        category: 'culture',
        image: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=1200&q=80',
        slug: 'creator-economy-sustainable-career',
    },
    {
        id: '7',
        title: 'Web3 Gaming: Play-to-Earn or Pay-to-Lose?',
        excerpt: 'The promise of blockchain gaming meets reality as early experiments reveal fundamental challenges.',
        content: `Web3 gaming promised to revolutionize the industry by giving players true ownership of in-game assets and the ability to earn real money through play. Two years into the experiment, the results are mixed at best.

Early play-to-earn games like Axie Infinity attracted millions of players, particularly in developing countries where gaming income could exceed local wages. But the model proved unsustainable. As player earnings depended on new players buying in, the economics resembled a pyramid scheme more than a game.

The fundamental challenge is that fun and financialization may be incompatible. When every action has monetary value, play becomes work. The joy of gaming—exploration, experimentation, failure—is replaced by optimization and grinding.

Yet the technology has potential. True asset ownership could enable player-driven economies and cross-game interoperability. The question is whether developers can find models that enhance rather than undermine the gaming experience.`,
        author: 'Alex Tanaka',
        authorRole: 'Gaming Industry Analyst',
        date: '2026-02-09',
        readTime: '7 min',
        category: 'digital-economy',
        image: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=1200&q=80',
        slug: 'web3-gaming-play-to-earn',
    },
    {
        id: '8',
        title: 'The AI Alignment Problem: Can We Control Superintelligence?',
        excerpt: 'As AI systems grow more powerful, researchers race to ensure they remain aligned with human values.',
        content: `Artificial intelligence is advancing at a breathtaking pace. Models that seemed impossible five years ago are now commonplace. But as AI systems grow more capable, a critical question looms: can we ensure they remain aligned with human values and interests?

The alignment problem is deceptively simple to state but extraordinarily difficult to solve. How do you specify human values in a way that a machine can understand and optimize for? How do you prevent unintended consequences when systems become too complex for humans to fully comprehend?

Recent incidents have highlighted the urgency. An AI trading system caused a flash crash by optimizing for profit in ways its creators never anticipated. A content moderation AI developed biases that amplified rather than reduced harmful content. These are relatively benign examples of what could go catastrophically wrong with more powerful systems.

Leading AI researchers are divided on the timeline and severity of the risk. Some believe we have decades to solve alignment before it becomes critical. Others argue we're already behind and that the development of artificial general intelligence (AGI) could happen within years, not decades.`,
        author: 'Dr. Priya Sharma',
        authorRole: 'AI Ethics Researcher',
        date: '2026-02-08',
        readTime: '11 min',
        category: 'technology',
        image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&q=80',
        slug: 'ai-alignment-problem',
    },
    {
        id: '9',
        title: 'Virtual Worlds, Real Relationships: Love in the Metaverse',
        excerpt: 'As people spend more time in virtual spaces, the line between digital and physical relationships blurs.',
        content: `Emma and James met in a virtual world. Their first date was a concert in a digital recreation of ancient Rome. They've never met in person, yet they consider themselves in a committed relationship. Welcome to love in the metaverse.

As virtual worlds become more sophisticated and immersive, they're becoming venues for genuine human connection. People are forming friendships, romantic relationships, and communities that exist primarily or entirely in digital spaces.

This shift challenges traditional notions of authenticity and presence. Is a relationship less real because it exists in a virtual space? Psychologists say no—the emotional bonds are genuine, even if the environment is synthetic.

But virtual relationships also raise new questions. What constitutes infidelity when your partner has a virtual affair? How do you navigate long-distance relationships when you can be "together" in VR but apart in physical space? And what happens to these relationships if the platform shuts down?`,
        author: 'Sophia Laurent',
        authorRole: 'Digital Sociology Writer',
        date: '2026-02-07',
        readTime: '6 min',
        category: 'culture',
        image: 'https://images.unsplash.com/photo-1626379953822-baec19c3accd?w=1200&q=80',
        slug: 'virtual-worlds-real-relationships',
    },
];

export function getArticleBySlug(slug: string): Article | undefined {
    return articles.find(article => article.slug === slug);
}

export function getArticlesByCategory(category: string): Article[] {
    return articles.filter(article => article.category === category);
}

export function getFeaturedArticles(): Article[] {
    return articles.filter(article => article.featured);
}

export function getLatestArticles(limit: number = 6): Article[] {
    return articles.slice(0, limit);
}
