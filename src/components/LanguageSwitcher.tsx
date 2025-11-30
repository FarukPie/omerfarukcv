"use client";

import { useLanguage } from '@/contexts/LanguageContext';
import { motion } from 'framer-motion';

const flags = {
    tr: '🇹🇷',
    en: '🇬🇧',
    es: '🇪🇸',
    de: '🇩🇪'
};

const languageNames = {
    tr: 'Türkçe',
    en: 'English',
    es: 'Español',
    de: 'Deutsch'
};

export default function LanguageSwitcher() {
    const { language, setLanguage } = useLanguage();

    return (
        <div className="fixed top-6 right-6 z-50">
            <div className="flex gap-2 p-2 rounded-xl bg-black/40 backdrop-blur-md border border-white/10">
                {(Object.keys(flags) as Array<keyof typeof flags>).map((lang) => (
                    <motion.button
                        key={lang}
                        onClick={() => setLanguage(lang)}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        className={`relative w-12 h-12 rounded-lg flex items-center justify-center text-2xl transition-all duration-300 ${language === lang
                                ? 'bg-cyan-400/20 ring-2 ring-cyan-400/50'
                                : 'hover:bg-white/10'
                            }`}
                        title={languageNames[lang]}
                    >
                        {flags[lang]}
                        {language === lang && (
                            <motion.div
                                layoutId="activeLanguage"
                                className="absolute inset-0 bg-cyan-400/10 rounded-lg"
                                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                            />
                        )}
                    </motion.button>
                ))}
            </div>
        </div>
    );
}
