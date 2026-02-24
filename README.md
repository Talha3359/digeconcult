# DigeconCult - Digital Economy, Technology & Culture

A modern editorial platform built with Next.js 14, inspired by WIRED's structure.

## Features

- 📰 **Editorial Content**: 9 original articles across Digital Economy, Technology, and Culture
- 🔐 **Authentication**: SQLite-based login/signup system (demo only)
- 💳 **Pricing Plans**: 3-tier pricing with monthly/yearly toggle
- 🎥 **Video Content**: YouTube embeds with modal playback
- 📊 **Trends Dashboard**: Animated metrics and trending topics
- 📱 **Fully Responsive**: Mobile-first design
- ⚡ **Modern Stack**: Next.js 14, TypeScript, Tailwind CSS

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
npm start
```

## Project Structure

```
├── app/                    # Next.js app router pages
│   ├── [slug]/            # Dynamic category pages
│   ├── article/[slug]/    # Article detail pages
│   ├── api/auth/          # Authentication API routes
│   ├── about/             # About page
│   ├── contact/           # Contact page
│   ├── featured/          # Featured stories
│   ├── login/             # Login page
│   ├── pricing/           # Pricing page
│   ├── signup/            # Sign-up page
│   ├── trends/            # Trends dashboard
│   ├── videos/            # Videos page
│   └── page.tsx           # Homepage
├── components/            # Reusable components
│   ├── layout/           # Navbar, Footer
│   ├── ArticleCard.tsx   # Article card component
│   ├── VideoPlayer.tsx   # Video modal player
│   └── SkeletonLoader.tsx
├── data/                  # Static data
│   ├── articles.ts       # Article content
│   ├── authors.ts        # Author profiles
│   ├── categories.ts     # Category definitions
│   └── videos.ts         # Video metadata
├── lib/                   # Utilities
│   ├── db.ts             # SQLite database
│   └── auth.ts           # Auth utilities
└── database/             # SQLite database file

```

## Pages

1. **Home** - Featured articles and latest stories
2. **Digital Economy** - Articles on blockchain, DeFi, digital business
3. **Technology** - AI, quantum computing, emerging tech
4. **Culture** - Digital culture, creator economy, virtual worlds
5. **Article Detail** - Full article with related content
6. **Featured** - Curated featured stories
7. **Videos** - Video content with modal playback
8. **Trends** - Live metrics and trending topics
9. **Pricing** - 3-tier subscription plans
10. **About** - Mission and team
11. **Contact** - Contact form
12. **Login** - User authentication
13. **Sign Up** - User registration

## Authentication

Demo authentication system using SQLite:
- Password requirements: min 8 chars, 1 uppercase, 1 number
- Sessions stored for 7 days
- **Not production-ready** - for demonstration only

## Pricing Plans

- **Free**: 5 articles/month, ads enabled
- **Premium**: Unlimited articles, ad-free, $12/month
- **Pro Insider**: Everything + reports, $25/month

*Note: No real payment processing - demo only*

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database**: SQLite (better-sqlite3)
- **Auth**: bcryptjs
- **Images**: Unsplash, Pexels
- **Videos**: YouTube embeds

## Disclaimer

This is a demonstration project. All content, pricing, and features are fictional and for illustrative purposes only.

## License

MIT
