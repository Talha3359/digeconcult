import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { LanguageProvider } from "@/context/LanguageContext";

export const metadata: Metadata = {
    title: "DigeconCult - Digital Economy, Technology & Culture",
    description: "Exploring the intersection of digital economy, technology, and culture. In-depth analysis, features, and insights on the forces shaping our digital future.",
    keywords: ["digital economy", "technology", "culture", "innovation", "blockchain", "AI", "digital transformation"],
    openGraph: {
        title: "DigeconCult - Digital Economy, Technology & Culture",
        description: "Exploring the intersection of digital economy, technology, and culture.",
        type: "website",
    },
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <body>
                <LanguageProvider>
                    <Navbar />
                    <main className="min-h-screen">
                        {children}
                    </main>
                    <Footer />
                </LanguageProvider>
            </body>
        </html>
    );
}

