"use client";

import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

export interface TechItem {
    name: string;
    icon: LucideIcon;
    proficiency: string;
}

interface TechStackCardProps {
    tech: TechItem;
    index: number;
}

export default function TechStackCard({ tech, index }: TechStackCardProps) {
    const Icon = tech.icon;

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05, duration: 0.3 }}
            className="h-full"
        >
            <div className="group relative flex flex-col h-full max-w-xs overflow-hidden rounded-xl bg-white/[0.03] border border-white/[0.08] hover:border-cyan-400/40 transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,243,255,0.1)] p-6 text-center items-center">
                {/* Icon */}
                <div className="mb-4 p-4 rounded-xl bg-gradient-to-br from-purple-500/10 to-cyan-500/10 group-hover:from-purple-500/20 group-hover:to-cyan-500/20 transition-all duration-300">
                    <Icon className="w-12 h-12 text-cyan-400 group-hover:scale-110 transition-transform duration-300" />
                </div>

                {/* Name */}
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                    {tech.name}
                </h3>

                {/* Proficiency */}
                <div className="mt-auto">
                    <span className="px-3 py-1 text-xs font-medium rounded-full bg-white/5 border border-white/10 text-gray-400 group-hover:border-cyan-400/30 group-hover:text-cyan-300 transition-colors">
                        {tech.proficiency}
                    </span>
                </div>

                {/* Glow effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -skew-x-12 translate-x-[-100%] group-hover:animate-shine" />
                </div>
            </div>
        </motion.div>
    );
}
