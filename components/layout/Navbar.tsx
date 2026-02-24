'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useRef, useEffect } from 'react';
import { categories } from '@/data/categories';
import { useLanguage } from '@/context/LanguageContext';
import { languages, translations } from '@/data/translations';

export default function Navbar() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
    const [langOpen, setLangOpen] = useState(false);
    const langRef = useRef<HTMLDivElement>(null);
    const { lang, setLang } = useLanguage();

    const T = translations[lang];
    const currentLang = languages.find((l) => l.code === lang) ?? languages[0];

    // Close lang dropdown when clicking outside
    useEffect(() => {
        function handleClick(e: MouseEvent) {
            if (langRef.current && !langRef.current.contains(e.target as Node)) {
                setLangOpen(false);
            }
        }
        document.addEventListener('mousedown', handleClick);
        return () => document.removeEventListener('mousedown', handleClick);
    }, []);

    return (
        <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
            <div className="container-custom">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link href="/" className="flex items-center">
                        <Image
                            src="/digeconcult.png"
                            alt="DigeConCult"
                            width={160}
                            height={48}
                            className="h-10 w-auto object-contain"
                            priority
                        />
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-6">
                        {/* Category Dropdowns */}
                        {categories.map((category) => (
                            <div
                                key={category.id}
                                className="relative"
                                onMouseEnter={() => setActiveDropdown(category.slug)}
                                onMouseLeave={() => setActiveDropdown(null)}
                            >
                                <Link
                                    href={`/${category.slug}`}
                                    className="text-sm font-semibold text-gray-700 hover:text-black transition-colors"
                                >
                                    {category.name}
                                </Link>
                                {activeDropdown === category.slug && (
                                    <div className="absolute top-full left-0 mt-2 w-64 bg-white border border-gray-200 rounded-lg shadow-lg p-4">
                                        <p className="text-xs text-gray-600 mb-2">{category.description}</p>
                                        <Link
                                            href={`/${category.slug}`}
                                            className="block text-sm font-medium text-black hover:text-gray-600 py-1"
                                        >
                                            View All {category.name} →
                                        </Link>
                                    </div>
                                )}
                            </div>
                        ))}

                        <Link href="/featured" className="text-sm font-semibold text-gray-700 hover:text-black transition-colors">
                            {T.nav_featured}
                        </Link>
                        <Link href="/videos" className="text-sm font-semibold text-gray-700 hover:text-black transition-colors">
                            {T.nav_videos}
                        </Link>
                        <Link href="/trends" className="text-sm font-semibold text-gray-700 hover:text-black transition-colors">
                            {T.nav_trends}
                        </Link>
                        <Link href="/pricing" className="text-sm font-semibold text-gray-700 hover:text-black transition-colors">
                            {T.nav_pricing}
                        </Link>
                    </div>

                    {/* Search, Language Selector & Auth */}
                    <div className="hidden md:flex items-center space-x-3">
                        <button className="p-2 text-gray-600 hover:text-black transition-colors" aria-label={T.nav_search}>
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </button>

                        {/* Language Selector */}
                        <div className="relative" ref={langRef}>
                            <button
                                onClick={() => setLangOpen(!langOpen)}
                                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 hover:border-gray-400 bg-white text-sm font-medium text-gray-700 hover:text-black transition-all"
                                aria-label="Select language"
                            >
                                <span className="text-base leading-none">{currentLang.flag}</span>
                                <span className="hidden lg:inline">{currentLang.label}</span>
                                <svg
                                    className={`w-3.5 h-3.5 text-gray-500 transition-transform ${langOpen ? 'rotate-180' : ''}`}
                                    fill="none" stroke="currentColor" viewBox="0 0 24 24"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>

                            {langOpen && (
                                <div className="absolute right-0 top-full mt-2 w-52 bg-white border border-gray-200 rounded-xl shadow-xl z-50 py-1 max-h-80 overflow-y-auto">
                                    {languages.map((l) => (
                                        <button
                                            key={l.code}
                                            onClick={() => { setLang(l.code); setLangOpen(false); }}
                                            className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm hover:bg-gray-50 transition-colors text-left ${lang === l.code ? 'bg-gray-50 font-semibold text-black' : 'text-gray-700'}`}
                                        >
                                            <span className="text-lg">{l.flag}</span>
                                            <span>{l.label}</span>
                                            {lang === l.code && (
                                                <svg className="w-4 h-4 ml-auto text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                                                </svg>
                                            )}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        <Link href="/login" className="text-sm font-semibold text-gray-700 hover:text-black transition-colors">
                            {T.nav_login}
                        </Link>
                        <Link href="/signup" className="btn-primary text-sm">
                            {T.nav_signup}
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden p-2 text-gray-600 hover:text-black"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            {mobileMenuOpen ? (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            )}
                        </svg>
                    </button>
                </div>

                {/* Mobile Menu */}
                {mobileMenuOpen && (
                    <div className="md:hidden py-4 border-t border-gray-200">
                        <div className="flex flex-col space-y-4">
                            {categories.map((category) => (
                                <Link
                                    key={category.id}
                                    href={`/${category.slug}`}
                                    className="text-base font-semibold text-gray-700 hover:text-black"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    {category.name}
                                </Link>
                            ))}
                            <Link href="/featured" className="text-base font-semibold text-gray-700 hover:text-black" onClick={() => setMobileMenuOpen(false)}>
                                {T.nav_featured}
                            </Link>
                            <Link href="/videos" className="text-base font-semibold text-gray-700 hover:text-black" onClick={() => setMobileMenuOpen(false)}>
                                {T.nav_videos}
                            </Link>
                            <Link href="/trends" className="text-base font-semibold text-gray-700 hover:text-black" onClick={() => setMobileMenuOpen(false)}>
                                {T.nav_trends}
                            </Link>
                            <Link href="/pricing" className="text-base font-semibold text-gray-700 hover:text-black" onClick={() => setMobileMenuOpen(false)}>
                                {T.nav_pricing}
                            </Link>

                            {/* Mobile Language Selector */}
                            <div className="pt-2">
                                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Language</p>
                                <div className="grid grid-cols-2 gap-1">
                                    {languages.map((l) => (
                                        <button
                                            key={l.code}
                                            onClick={() => { setLang(l.code); setMobileMenuOpen(false); }}
                                            className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors text-left ${lang === l.code ? 'bg-gray-900 text-white font-semibold' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                                        >
                                            <span>{l.flag}</span>
                                            <span className="truncate">{l.label}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="pt-4 border-t border-gray-200">
                                <Link href="/login" className="block text-base font-semibold text-gray-700 hover:text-black mb-3" onClick={() => setMobileMenuOpen(false)}>
                                    {T.nav_login}
                                </Link>
                                <Link href="/signup" className="btn-primary block text-center" onClick={() => setMobileMenuOpen(false)}>
                                    {T.nav_signup}
                                </Link>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
}
