"use client";

import { motion } from "framer-motion";
import { Building2, Calendar, MapPin, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export interface Experience {
    company: string;
    position: string;
    period: string;
    location: string;
    description: string;
    achievements: string[];
    technologies: string[];
}

interface ExperienceCardProps {
    experience: Experience;
    index: number;
}

export default function ExperienceCard({ experience, index }: ExperienceCardProps) {
    const { t } = useLanguage();

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.15, duration: 0.5 }}
            className="group relative overflow-hidden rounded-2xl bg-white/[0.03] border border-white/[0.08] hover:border-cyan-400/40 transition-all duration-500 hover:shadow-[0_0_40px_rgba(0,243,255,0.15)]"
        >
            {/* Header */}
            <div className="p-6 md:p-10 border-b border-white/[0.05]">
                <div className="flex flex-col items-center text-center mb-6">
                    <div className="mb-6 p-4 rounded-xl bg-gradient-to-br from-purple-500/10 to-cyan-500/10 group-hover:from-purple-500/20 group-hover:to-cyan-500/20 transition-all duration-300">
                        <ArrowUpRight className="w-8 h-8 text-cyan-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                    </div>

                    <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-cyan-400 transition-colors duration-300">
                        {experience.position}
                    </h3>

                    <div className="flex items-center justify-center gap-2 text-cyan-400 mb-6">
                        <Building2 className="w-4 h-4" />
                        <span className="font-semibold">{experience.company}</span>
                    </div>

                    <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-gray-400">
                        <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-cyan-400" />
                            <span>{experience.period}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4 text-cyan-400" />
                            <span>{experience.location}</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Body */}
            <div className="p-6 md:p-10 flex flex-col items-center">
                <p className="text-gray-300 leading-relaxed mb-8 text-center max-w-2xl">
                    {experience.description}
                </p>

                {/* Achievements */}
                {experience.achievements.length > 0 && (
                    <div className="mb-8 w-full flex flex-col items-center">
                        <h4 className="text-sm font-semibold text-white/80 mb-5 uppercase tracking-wider text-center">
                            {t('pages.experience.achievements')}
                        </h4>
                        <ul className="space-y-4 max-w-xl text-center">
                            {experience.achievements.map((achievement, idx) => (
                                <li key={idx} className="text-gray-300 text-sm leading-relaxed px-4">
                                    {achievement}
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                {/* Technologies */}
                {experience.technologies.length > 0 && (
                    <div className="w-full flex flex-col items-center">
                        <h4 className="text-sm font-semibold text-white/80 mb-5 uppercase tracking-wider text-center">
                            {t('pages.experience.technologies')}
                        </h4>
                        <div className="flex flex-wrap gap-3 justify-center">
                            {experience.technologies.map((tech, idx) => (
                                <span
                                    key={idx}
                                    className="px-4 py-2 text-xs font-medium rounded-lg bg-white/[0.03] border border-white/[0.08] text-gray-300 hover:border-cyan-400/40 hover:text-cyan-400 transition-all duration-300"
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* Holographic effect */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />
            </div>
        </motion.div>
    );
}
