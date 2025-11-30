"use client";

import { motion } from "framer-motion";
import TechStackCard, { TechItem } from "@/components/TechStackCard";
import Navigation from "@/components/Navigation";
import Scene from "@/components/Scene";
import ParticleSphere from "@/components/ParticleSphere";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { useLanguage } from "@/contexts/LanguageContext";
import {
    Code2,
    Database,
    Server,
    Box,
    FileJson,
    Boxes,
    GitBranch,
    Cloud,
    Terminal,
    Puzzle,
    Smartphone,
    Layout,
    PenTool,
    Layers,
    Globe
} from "lucide-react";

interface TechCategory {
    title: string;
    technologies: TechItem[];
}

export default function TechStackPage() {
    const { t, language } = useLanguage();

    const getProficiency = (level: string) => {
        const map: Record<string, string> = {
            'expert': t('pages.stack.proficiency.expert'),
            'advanced': t('pages.stack.proficiency.advanced'),
            'intermediate': t('pages.stack.proficiency.intermediate')
        };
        return map[level] || level;
    };

    const techStack: TechCategory[] = [
        {
            title: t('pages.stack.categories.frontend'),
            technologies: [
                { name: "React", icon: Code2, proficiency: getProficiency('expert') },
                { name: "Next.js", icon: Box, proficiency: getProficiency('expert') },
                { name: "TypeScript", icon: FileJson, proficiency: getProficiency('expert') },
                { name: "JavaScript", icon: FileJson, proficiency: getProficiency('expert') },
                { name: "HTML5", icon: Layout, proficiency: getProficiency('expert') },
                { name: "CSS3 / SCSS", icon: Puzzle, proficiency: getProficiency('expert') },
                { name: "Tailwind CSS", icon: Puzzle, proficiency: getProficiency('advanced') },
                { name: "Three.js", icon: Boxes, proficiency: getProficiency('advanced') },
            ],
        },
        {
            title: t('pages.stack.categories.backend'),
            technologies: [
                { name: ".NET Core", icon: Server, proficiency: getProficiency('expert') },
                { name: "C#", icon: Code2, proficiency: getProficiency('expert') },
                { name: "ASP.NET MVC", icon: Globe, proficiency: getProficiency('expert') },
                { name: "EF Core", icon: Database, proficiency: getProficiency('expert') },
                { name: "Python", icon: Code2, proficiency: getProficiency('advanced') },
                { name: "FastAPI", icon: Server, proficiency: getProficiency('advanced') },
                { name: "Node.js", icon: Server, proficiency: getProficiency('advanced') },
                { name: "REST APIs", icon: Cloud, proficiency: getProficiency('expert') },
            ],
        },
        {
            title: t('pages.stack.categories.mobile'),
            technologies: [
                { name: "Flutter", icon: Smartphone, proficiency: getProficiency('advanced') },
                { name: "Dart", icon: Code2, proficiency: getProficiency('advanced') },
            ],
        },
        {
            title: t('pages.stack.categories.database'),
            technologies: [
                { name: "PostgreSQL", icon: Database, proficiency: getProficiency('advanced') },
                { name: "MS SQL Server", icon: Database, proficiency: getProficiency('advanced') },
                { name: "Firebase", icon: Database, proficiency: getProficiency('intermediate') },
                { name: "MongoDB", icon: Database, proficiency: getProficiency('advanced') },
                { name: "Redis", icon: Database, proficiency: getProficiency('intermediate') },
            ],
        },
        {
            title: t('pages.stack.categories.devops'),
            technologies: [
                { name: "Git / GitHub", icon: GitBranch, proficiency: getProficiency('expert') },
                { name: "Docker", icon: Box, proficiency: getProficiency('advanced') },
                { name: "CI/CD", icon: Terminal, proficiency: getProficiency('advanced') },
                { name: "AWS", icon: Cloud, proficiency: getProficiency('intermediate') },
                { name: "N-Layer Arch.", icon: Layers, proficiency: getProficiency('expert') },
                { name: "Microservices", icon: Boxes, proficiency: getProficiency('advanced') },
            ],
        },
    ];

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
                <div className="w-full max-w-6xl">
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="mb-32 text-center"
                    >
                        <h1 className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-500 mb-8">
                            {t('pages.stack.title')}
                        </h1>
                    </motion.div>

                    {/* Categories */}
                    <div className="space-y-20">
                        {techStack.map((category, categoryIndex) => (
                            <motion.div
                                key={category.title}
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: categoryIndex * 0.2, duration: 0.6 }}
                            >
                                <h2 className="text-3xl font-bold text-white mb-8 text-center">
                                    {category.title}
                                </h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center">
                                    {category.technologies.map((tech, index) => (
                                        <TechStackCard
                                            key={tech.name}
                                            tech={tech}
                                            index={index}
                                        />
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>

            <Navigation />
        </main>
    );
}
