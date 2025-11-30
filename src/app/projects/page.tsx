"use client";

import { motion } from "framer-motion";
import ProjectCard, { Project } from "@/components/ProjectCard";
import Navigation from "@/components/Navigation";
import Scene from "@/components/Scene";
import ParticleSphere from "@/components/ParticleSphere";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/locales";

export default function ProjectsPage() {
    const { t, language } = useLanguage();

    // Get projects from locales and map to Project interface
    // We use the 'any' type for the raw project data from locales as it doesn't have a strict type definition exported
    const rawProjects = translations[language]?.pages.about.projects || [];

    const projects: Project[] = rawProjects.map((p: any, index: number) => ({
        id: index.toString(),
        title: p.title,
        description: p.desc,
        // Split the tech string into an array of tags
        tags: p.tech ? p.tech.split(',').map((tag: string) => tag.trim()) : [],
        repoUrl: p.url || "https://github.com/omerfaruk", // Use URL from locale or default
        demoUrl: "https://omerfaruk.dev", // Default placeholder
        href: p.url, // Add href for card click
        image: p.image // Add image path
    }));

    return (
        <main className="relative min-h-screen w-full bg-black overflow-x-hidden">
            {/* Background */}
            <div className="fixed inset-0 z-0 opacity-50">
                <Scene>
                    <ParticleSphere />
                </Scene>
            </div>

            {/* Ambient Gradients */}
            <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0">
                <div className="absolute top-[-20%] right-[-10%] w-[60%] h-[60%] bg-purple-900/10 rounded-full blur-[120px]" />
                <div className="absolute bottom-[-20%] left-[-10%] w-[60%] h-[60%] bg-cyan-900/10 rounded-full blur-[120px]" />
            </div>

            {/* Language Switcher */}
            <LanguageSwitcher />

            <div className="relative z-10 w-full flex justify-center px-6 py-24 pb-32">
                <div className="w-full max-w-7xl">
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="mb-24 text-center"
                    >
                        <h1 className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-500 mb-8">
                            {t('pages.projects.title')}
                        </h1>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 auto-rows-fr justify-items-center">
                        {projects.map((project, index) => (
                            <ProjectCard key={project.id} project={project} index={index} />
                        ))}
                    </div>
                </div>
            </div>

            <Navigation />
        </main>
    );
}
