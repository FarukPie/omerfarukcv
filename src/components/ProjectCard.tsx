"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github, ArrowUpRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/contexts/LanguageContext";

export interface Project {
    id: string;
    title: string;
    description: string;
    tags: string[];
    image?: string;
    demoUrl?: string;
    repoUrl?: string;
    href?: string;
}

interface ProjectCardProps {
    project: Project;
    index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
    const router = useRouter();
    const { t } = useLanguage();

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.4, ease: "easeOut" }}
            className="h-full"
        >
            <div
                onClick={() => {
                    if (project.href) {
                        if (project.href.startsWith('http')) {
                            window.open(project.href, '_blank');
                        } else {
                            router.push(project.href);
                        }
                    }
                }}
                className="group relative flex flex-col h-full max-w-sm overflow-hidden rounded-xl bg-white/[0.03] border border-white/[0.08] hover:border-cyan-400/40 transition-all duration-300 hover:shadow-[0_0_40px_rgba(0,243,255,0.1)] cursor-pointer"
            >
                {/* Image Section - Fixed Aspect Ratio */}
                <div className="relative w-full h-56 shrink-0 overflow-hidden bg-gradient-to-br from-gray-900 to-black border-b border-white/5">
                    {project.image ? (
                        <img
                            src={project.image}
                            alt={project.title}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                    ) : (
                        <>
                            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(176,38,255,0.15),transparent_70%)]" />
                            <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
                        </>
                    )}

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-cyan-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                {/* Content Section - Flex Grow to fill height */}
                <div className="flex flex-col flex-grow p-6 text-center items-center">
                    {/* Header */}
                    <div className="mb-4 w-full flex flex-col items-center">
                        <h3 className="text-xl font-bold text-white tracking-tight group-hover:text-cyan-400 transition-colors duration-300 mb-2 text-center">
                            {project.title}
                        </h3>
                        <div className="flex gap-3 justify-center">
                            {project.repoUrl && (
                                <div className="text-gray-500 hover:text-white transition-colors">
                                    <Github size={18} />
                                </div>
                            )}
                            {project.demoUrl && (
                                <div className="text-gray-500 hover:text-cyan-400 transition-colors">
                                    <ExternalLink size={18} />
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Description - Line Clamp for uniformity */}
                    <p className="text-gray-400 text-sm leading-relaxed line-clamp-3 mb-6 text-center mx-auto max-w-[90%]">
                        {project.description}
                    </p>

                    {/* Footer - Pushed to bottom */}
                    <div className="mt-auto space-y-5 w-full">
                        {/* Tags */}
                        <div className="flex flex-wrap gap-2 justify-center">
                            {project.tags.map((tag) => (
                                <span
                                    key={tag}
                                    className="px-2.5 py-1 text-[10px] uppercase tracking-wider font-semibold rounded bg-white/5 text-gray-300 border border-white/5 group-hover:border-cyan-400/20 group-hover:text-cyan-200 transition-colors"
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>

                        {/* Action Button */}
                        <div className="pt-4 border-t border-white/10 flex items-center justify-center group/btn">
                            <span className="text-xs font-bold uppercase tracking-widest text-gray-500 group-hover:text-cyan-400 transition-colors mr-2">
                                {t('pages.projects.viewDetails')}
                            </span>
                            <div className="p-1.5 rounded-full bg-white/5 group-hover:bg-cyan-400/20 transition-colors">
                                <ArrowUpRight className="w-4 h-4 text-gray-400 group-hover:text-cyan-400 transition-colors" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
