"use client";

import { motion } from "framer-motion";
import Navigation from "@/components/Navigation";
import Scene from "@/components/Scene";
import ParticleSphere from "@/components/ParticleSphere";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { useLanguage } from "@/contexts/LanguageContext";
import { User, Code, GraduationCap, Heart, Mail, Download, Sparkles, Zap, Database, Server, Rocket, Users, Smartphone, Layout } from "lucide-react";

export default function AboutPage() {
    const { t } = useLanguage();

    const skillsData = [
        { key: "frontend", icon: Code, color: "from-cyan-400 via-blue-500 to-purple-600", glow: "group-hover:shadow-[0_0_40px_rgba(6,182,212,0.5)]" },
        { key: "backend", icon: Server, color: "from-purple-400 via-pink-500 to-red-600", glow: "group-hover:shadow-[0_0_40px_rgba(168,85,247,0.5)]" },
        { key: "database", icon: Database, color: "from-green-400 via-emerald-500 to-teal-600", glow: "group-hover:shadow-[0_0_40px_rgba(34,197,94,0.5)]" },
        { key: "devops", icon: Zap, color: "from-orange-400 via-red-500 to-pink-600", glow: "group-hover:shadow-[0_0_40px_rgba(251,146,60,0.5)]" },
        { key: "architecture", icon: Sparkles, color: "from-yellow-400 via-amber-500 to-orange-600", glow: "group-hover:shadow-[0_0_40px_rgba(251,191,36,0.5)]" },
        { key: "leadership", icon: Users, color: "from-indigo-400 via-purple-500 to-pink-600", glow: "group-hover:shadow-[0_0_40px_rgba(129,140,248,0.5)]" },
        { key: "mobile", icon: Smartphone, color: "from-blue-400 via-cyan-500 to-teal-600", glow: "group-hover:shadow-[0_0_40px_rgba(56,189,248,0.5)]" },
    ];

    const interestsData = [
        { key: "coding", icon: "💻", gradient: "from-blue-500/10 to-cyan-500/10" },
        { key: "design", icon: "🎨", gradient: "from-pink-500/10 to-rose-500/10" },
        { key: "learning", icon: "📚", gradient: "from-purple-500/10 to-indigo-500/10" },
        { key: "gaming", icon: "🎮", gradient: "from-green-500/10 to-emerald-500/10" },
        { key: "chess", icon: "♟️", gradient: "from-yellow-500/10 to-amber-500/10" },
        { key: "gym", icon: "🏋️", gradient: "from-orange-500/10 to-red-500/10" },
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
                <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-purple-900/20 rounded-full blur-[150px] animate-pulse" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-cyan-900/20 rounded-full blur-[150px] animate-pulse" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40%] h-[40%] bg-pink-900/10 rounded-full blur-[120px]" />
            </div>

            {/* Language Switcher */}
            <LanguageSwitcher />

            <div className="relative z-10 w-full flex justify-center px-6 py-32 pb-32 pl-0 md:pl-64">
                <div className="w-full max-w-7xl">
                    {/* Header with MASSIVE spacing after */}
                    <motion.div
                        initial={{ opacity: 0, y: -30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="text-center"
                    >
                        <h1 className="text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 tracking-tight">
                            {t('pages.about.title')}
                        </h1>
                    </motion.div>

                    {/* FORCED SPACER */}
                    <div className="h-12 md:h-24" />

                    {/* Intro Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                        className="flex justify-center"
                    >
                        <div className="max-w-5xl p-12 md:p-16 rounded-3xl bg-gradient-to-br from-white/[0.05] to-white/[0.02] border border-white/[0.1] backdrop-blur-xl shadow-[0_0_80px_rgba(0,243,255,0.1)] text-center relative overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-purple-500/5" />
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />

                            <div className="relative z-10">
                                <h2 className="text-3xl md:text-4xl font-bold text-white mb-16 leading-relaxed">
                                    {t('pages.about.intro.greeting')}{" "}
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 inline-block animate-pulse">
                                        {t('pages.about.intro.name')}
                                    </span>
                                </h2>
                                <p className="text-gray-300 leading-loose text-xl md:text-2xl font-light">
                                    {t('pages.about.intro.description')}
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    {/* FORCED SPACER */}
                    <div className="h-12 md:h-24" />

                    {/* Skills Section with MASSIVE spacing */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5, duration: 0.8 }}
                    >
                        <div className="text-center mb-20">
                            <div className="inline-flex items-center gap-3 mb-6 px-6 py-3 rounded-full bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-400/30">
                                <Rocket className="w-6 h-6 text-cyan-400" />
                                <h3 className="text-2xl font-bold text-white">
                                    {t('pages.about.sections.skills')}
                                </h3>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                            {skillsData.map((skill, idx) => (
                                <motion.div
                                    key={skill.key}
                                    initial={{ opacity: 0, scale: 0.8, y: 20 }}
                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                    transition={{ delay: 0.6 + idx * 0.1, duration: 0.5, type: "spring" }}
                                    className={`group p-10 rounded-2xl bg-gradient-to-br from-white/[0.05] to-white/[0.02] border border-white/[0.1] hover:border-cyan-400/50 transition-all duration-500 cursor-pointer relative overflow-hidden ${skill.glow}`}
                                >
                                    <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity duration-500" />

                                    <div className={`mb-8 p-4 rounded-xl bg-gradient-to-br ${skill.color} w-fit group-hover:scale-110 transition-transform duration-500`}>
                                        <skill.icon className="w-8 h-8 text-white" />
                                    </div>
                                    <h4 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors duration-300 mb-3">
                                        {t(`pages.about.skills.${skill.key}`)}
                                    </h4>
                                    <div className="h-1 w-0 group-hover:w-full bg-gradient-to-r from-cyan-400 to-purple-400 transition-all duration-500 rounded-full" />
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* FORCED SPACER */}
                    <div className="h-12 md:h-24" />

                    {/* FORCED SPACER */}
                    <div className="h-12 md:h-24" />

                    {/* Education Section with MASSIVE spacing */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.7, duration: 0.8 }}
                    >
                        <div className="text-center mb-20">
                            <div className="inline-flex items-center gap-3 mb-6 px-6 py-3 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-400/30">
                                <GraduationCap className="w-6 h-6 text-purple-400" />
                                <h3 className="text-2xl font-bold text-white">
                                    {t('pages.about.sections.education')}
                                </h3>
                            </div>
                        </div>
                        <div className="max-w-4xl mx-auto p-14 rounded-3xl bg-gradient-to-br from-white/[0.05] to-white/[0.02] border border-white/[0.1] relative overflow-hidden shadow-[0_0_60px_rgba(168,85,247,0.1)]">
                            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-pink-500/5" />
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-purple-400 to-transparent" />

                            <div className="relative z-10 text-center">
                                <div className="mb-10 inline-block p-6 rounded-full bg-gradient-to-br from-purple-500/30 to-pink-500/30">
                                    <GraduationCap className="w-16 h-16 text-purple-400" />
                                </div>
                                <h4 className="text-3xl font-bold text-white mb-12">
                                    {t('pages.about.education.degree')}
                                </h4>
                                <p className="text-2xl text-cyan-400 font-semibold mb-6">{t('pages.about.education.university')}</p>
                                <p className="text-lg text-gray-400 mb-4">{t('pages.about.education.period')}</p>
                                <p className="text-lg text-gray-300 font-medium">{t('pages.about.education.gpa')}</p>
                            </div>
                        </div>
                    </motion.div>

                    {/* FORCED SPACER */}
                    <div className="h-12 md:h-24" />

                    {/* Certificates Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8, duration: 0.8 }}
                    >
                        <div className="text-center mb-20">
                            <div className="inline-flex items-center gap-3 mb-6 px-6 py-3 rounded-full bg-gradient-to-r from-yellow-500/20 to-amber-500/20 border border-yellow-400/30">
                                <Sparkles className="w-6 h-6 text-yellow-400" />
                                <h3 className="text-2xl font-bold text-white">
                                    {t('pages.about.sections.certificates')}
                                </h3>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {(() => {
                                const certs = t('pages.about.certificates');
                                return Array.isArray(certs) ? certs.map((cert: any, idx: number) => (
                                    <div key={idx} className="p-8 rounded-2xl bg-gradient-to-br from-white/[0.05] to-white/[0.02] border border-white/[0.1] hover:border-yellow-400/50 transition-all duration-300 group">
                                        <div className="mb-6 p-3 rounded-lg bg-yellow-500/10 w-fit group-hover:bg-yellow-500/20 transition-colors">
                                            <Sparkles className="w-8 h-8 text-yellow-400" />
                                        </div>
                                        <h4 className="text-xl font-bold text-white mb-2">{cert.title}</h4>
                                        <p className="text-cyan-400 font-medium mb-4">{cert.issuer}</p>
                                        <p className="text-sm text-gray-400 mb-4">{cert.date}</p>
                                        <p className="text-gray-300 text-sm leading-relaxed">{cert.desc}</p>
                                    </div>
                                )) : null;
                            })()}
                        </div>
                    </motion.div>

                    {/* FORCED SPACER */}
                    <div className="h-12 md:h-24" />


                    {/* Interests Section with MASSIVE spacing */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.9, duration: 0.8 }}
                    >
                        <div className="text-center mb-20">
                            <div className="inline-flex items-center gap-3 mb-6 px-6 py-3 rounded-full bg-gradient-to-r from-pink-500/20 to-rose-500/20 border border-pink-400/30">
                                <Heart className="w-6 h-6 text-pink-400" />
                                <h3 className="text-2xl font-bold text-white">
                                    {t('pages.about.sections.interests')}
                                </h3>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
                            {interestsData.map((interest, idx) => (
                                <motion.div
                                    key={interest.key}
                                    initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
                                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                                    transition={{ delay: 1 + idx * 0.08, type: "spring", stiffness: 200 }}
                                    className={`group p-10 rounded-2xl bg-gradient-to-br ${interest.gradient} border border-white/[0.1] hover:border-white/[0.3] transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,255,255,0.1)] cursor-pointer text-center relative overflow-hidden`}
                                >
                                    <div className="absolute inset-0 bg-white/0 group-hover:bg-white/5 transition-all duration-300" />
                                    <div className="relative z-10">
                                        <div className="text-5xl mb-6 group-hover:scale-125 transition-transform duration-300 inline-block">
                                            {interest.icon}
                                        </div>
                                        <p className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors">
                                            {t(`pages.about.interests.${interest.key}`)}
                                        </p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* FORCED SPACER */}
                    <div className="h-12 md:h-24" />

                </div>
            </div>

            <Navigation />
        </main>
    );
}
