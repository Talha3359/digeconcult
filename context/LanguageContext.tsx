'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export type LangCode =
    | 'en' | 'es' | 'fr' | 'de' | 'pt' | 'ar' | 'zh' | 'ja'
    | 'ko' | 'ru' | 'it' | 'nl' | 'hi' | 'tr' | 'pl' | 'vi'
    | 'th' | 'id' | 'sv' | 'uk';

interface LanguageContextType {
    lang: LangCode;
    setLang: (lang: LangCode) => void;
}

const LanguageContext = createContext<LanguageContextType>({
    lang: 'en',
    setLang: () => { },
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
    const [lang, setLangState] = useState<LangCode>('en');

    useEffect(() => {
        const saved = localStorage.getItem('digeconcult-lang') as LangCode | null;
        if (saved) setLangState(saved);
    }, []);

    const setLang = (newLang: LangCode) => {
        setLangState(newLang);
        localStorage.setItem('digeconcult-lang', newLang);
    };

    return (
        <LanguageContext.Provider value={{ lang, setLang }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    return useContext(LanguageContext);
}
