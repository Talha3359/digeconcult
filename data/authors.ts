export interface Author {
    id: string;
    name: string;
    role: string;
    bio: string;
    avatar: string;
}

export const authors: Author[] = [
    {
        id: '1',
        name: 'Sarah Chen',
        role: 'Economics Editor',
        bio: 'Sarah covers the intersection of technology and economics, with a focus on emerging financial systems and digital currencies.',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80',
    },
    {
        id: '2',
        name: 'Marcus Rodriguez',
        role: 'Technology Correspondent',
        bio: 'Marcus reports on cutting-edge technology, from quantum computing to artificial intelligence.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
    },
    {
        id: '3',
        name: 'Amara Okafor',
        role: 'Culture Writer',
        bio: 'Amara explores how technology shapes culture, identity, and human connection in the digital age.',
        avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80',
    },
    {
        id: '4',
        name: 'David Kim',
        role: 'Investigative Reporter',
        bio: 'David investigates the societal impact of technology platforms and digital business models.',
        avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&q=80',
    },
    {
        id: '5',
        name: 'Dr. Elena Volkov',
        role: 'Neurotechnology Analyst',
        bio: 'Elena analyzes developments in brain-computer interfaces and cognitive enhancement technologies.',
        avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80',
    },
    {
        id: '6',
        name: 'Jordan Martinez',
        role: 'Digital Culture Reporter',
        bio: 'Jordan covers the creator economy, digital communities, and online cultural movements.',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80',
    },
];
