"use client";

import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

import Link from "next/link";

export default function Hero() {
    const { t } = useLanguage();

    return (
        <section className="relative z-10 flex flex-col items-center justify-center h-screen w-full pointer-events-none">
            <div className="text-center space-y-4 mix-blend-difference px-4">
                <h2 className="text-sm md:text-2xl font-light tracking-[0.5em] text-cyan-400 uppercase opacity-80 animate-pulse">
                    {t('hero.subtitle')}
                </h2>
                <h1 className="text-4xl md:text-9xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-500 drop-shadow-2xl">
                    {t('hero.title')}
                </h1>
                <p className="max-w-md mx-auto text-xs md:text-base text-gray-400 font-light tracking-wide">
                    {t('hero.description')}
                </p>
            </div>

            <div className="absolute bottom-32 pointer-events-auto">
                <Link href="/projects" className="group relative px-8 py-3 bg-transparent overflow-hidden rounded-full border border-white/20 hover:border-white/50 transition-all duration-300 inline-block">
                    <div className="absolute inset-0 w-0 bg-white/10 transition-all duration-[250ms] ease-out group-hover:w-full"></div>
                    <span className="relative flex items-center gap-2 text-sm font-medium tracking-widest uppercase">
                        {t('hero.cta')} <ArrowRight className="w-4 h-4" />
                    </span>
                </Link>
            </div>
        </section>
    );
}
