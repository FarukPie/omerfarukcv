"use client";

import { motion } from "framer-motion";
import { Layers, Cpu, Briefcase, User } from "lucide-react";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/contexts/LanguageContext";

const cards = [
    {
        id: "stack",
        icon: Cpu,
        position: "md:right-10 md:top-[15%]",
        delay: 1.2,
        href: "/stack",
    },
    {
        id: "projects",
        icon: Layers,
        position: "md:right-10 md:top-[35%]",
        delay: 1.4,
        href: "/projects",
    },
    {
        id: "experience",
        icon: Briefcase,
        position: "md:right-10 md:top-[55%]",
        delay: 1.6,
        href: "/experience",
    },
    {
        id: "about",
        icon: User,
        position: "md:right-10 md:top-[75%]",
        delay: 1.8,
        href: "/about",
    },
];

export default function ContentCards() {
    const router = useRouter();
    const { t } = useLanguage();

    return (
        <div className="w-full md:w-auto flex flex-col items-center gap-6 pb-32 md:pb-0 mt-10 md:mt-0">
            {cards.map((card) => (
                <motion.div
                    key={card.id}
                    initial={{ opacity: 0, x: 100 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: card.delay, duration: 0.8, type: "spring" }}
                    className={`relative md:absolute ${card.position} z-20 block`}
                >
                    <div
                        onClick={() => card.href !== "#" && router.push(card.href)}
                        className="group relative w-64 p-6 glass-panel rounded-2xl cursor-pointer overflow-hidden transition-transform duration-300 hover:scale-105 hover:-rotate-1"
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                        <div className="relative z-10 flex items-start justify-between mb-4">
                            <div className="p-3 rounded-xl bg-white/5 group-hover:bg-cyan-400/20 transition-colors duration-300">
                                <card.icon className="w-6 h-6 text-cyan-400" />
                            </div>
                            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                        </div>

                        <h3 className="text-xl font-bold text-white mb-1 group-hover:text-cyan-300 transition-colors">
                            {t(`cards.${card.id}.title`)}
                        </h3>
                        <p className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors">
                            {t(`cards.${card.id}.subtitle`)}
                        </p>

                        {/* Holographic shine effect */}
                        <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500 pointer-events-none bg-gradient-to-r from-transparent via-white to-transparent -skew-x-12 translate-x-[-100%] group-hover:animate-shine" />
                    </div>
                </motion.div>
            ))}
        </div>
    );
}
