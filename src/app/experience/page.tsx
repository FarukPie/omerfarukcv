"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import ExperienceCard, { Experience } from "@/components/ExperienceCard";
import Navigation from "@/components/Navigation";
import Scene from "@/components/Scene";
import ParticleSphere from "@/components/ParticleSphere";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { Briefcase } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const experiencesData: Record<string, Experience[]> = {
    tr: [
        {
            company: "TNC Group Social Office Bilişim Teknolojileri",
            position: "Stajyer",
            period: "Eylül 2025 - Ekim 2025",
            location: "Antalya, Türkiye",
            description: "Bilişim teknolojileri ve yazılım geliştirme süreçleri üzerine staj deneyimi.",
            achievements: [
                "Python, Photoshop, Excel, AutoCad ve temel seviye İspanyolca eğitiminin verildiği stajı tamamladım."
            ],
            technologies: ["Python", "Photoshop", "Excel", "AutoCad"]
        },
        {
            company: "Antalya Mesleki Ve Teknik Anadolu Lisesi",
            position: "Bilişim Öğretmeni",
            period: "Şubat 2025 - Mayıs 2025",
            location: "Antalya, Türkiye",
            description: "Lise düzeyinde bilişim teknolojileri eğitimi ve öğretmenlik stajı.",
            achievements: [
                "Toplamda 3 ay süren bilişim öğretmenliği stajı."
            ],
            technologies: ["Eğitim Teknolojileri", "Öğretmenlik"]
        }
    ],
    en: [
        {
            company: "TNC Group Social Office Information Technologies",
            position: "Intern",
            period: "September 2025 - October 2025",
            location: "Antalya, Turkey",
            description: "Internship experience on information technologies and software development processes.",
            achievements: [
                "Completed internship providing training in Python, Photoshop, Excel, AutoCad, and basic Spanish."
            ],
            technologies: ["Python", "Photoshop", "Excel", "AutoCad"]
        },
        {
            company: "Antalya Vocational and Technical Anatolian High School",
            position: "IT Teacher",
            period: "February 2025 - May 2025",
            location: "Antalya, Turkey",
            description: "IT education and teaching internship at high school level.",
            achievements: [
                "IT teaching internship lasting 3 months in total."
            ],
            technologies: ["Educational Technologies", "Teaching"]
        }
    ],
    es: [
        {
            company: "TNC Group Social Office Tecnologías de la Información",
            position: "Pasante",
            period: "Septiembre 2025 - Octubre 2025",
            location: "Antalya, Turquía",
            description: "Experiencia de prácticas en tecnologías de la información y procesos de desarrollo de software.",
            achievements: [
                "Completé prácticas que brindaron capacitación en Python, Photoshop, Excel, AutoCad y español básico."
            ],
            technologies: ["Python", "Photoshop", "Excel", "AutoCad"]
        },
        {
            company: "Escuela Secundaria Vocacional y Técnica de Antalya",
            position: "Profesor de Informática",
            period: "Febrero 2025 - Mayo 2025",
            location: "Antalya, Turquía",
            description: "Educación en TI y prácticas de enseñanza a nivel de escuela secundaria.",
            achievements: [
                "Prácticas de enseñanza de informática con una duración total de 3 meses."
            ],
            technologies: ["Tecnologías Educativas", "Enseñanza"]
        }
    ],
    de: [
        {
            company: "TNC Group Social Office Informationstechnologien",
            position: "Praktikant",
            period: "September 2025 - Oktober 2025",
            location: "Antalya, Türkei",
            description: "Praktikumserfahrung in Informationstechnologien und Softwareentwicklungsprozessen.",
            achievements: [
                "Absolvierte ein Praktikum mit Schulungen in Python, Photoshop, Excel, AutoCad und Spanisch-Grundkenntnissen."
            ],
            technologies: ["Python", "Photoshop", "Excel", "AutoCad"]
        },
        {
            company: "Berufliche und Technische Anatolische Oberschule Antalya",
            position: "Informatiklehrer",
            period: "Februar 2025 - Mai 2025",
            location: "Antalya, Türkei",
            description: "IT-Ausbildung und Lehrpraktikum auf Gymnasialniveau.",
            achievements: [
                "Informatik-Lehrpraktikum mit einer Gesamtdauer von 3 Monaten."
            ],
            technologies: ["Bildungstechnologien", "Lehren"]
        }
    ]
};

export default function ExperiencePage() {
    const { t, language } = useLanguage();
    const experiences = experiencesData[language] || experiencesData.en;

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
                <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-purple-900/10 rounded-full blur-[120px]" />
                <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-cyan-900/10 rounded-full blur-[120px]" />
            </div>

            {/* Language Switcher */}
            <LanguageSwitcher />

            <div className="relative z-10 w-full flex justify-center px-6 py-24 pb-32">
                <div className="w-full max-w-6xl">
                    {/* Header */}
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="mb-20 text-center"
                    >
                        <div className="flex items-center justify-center gap-4 mb-6">
                            <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ delay: 0.3, type: "spring" }}
                                className="p-4 rounded-2xl bg-gradient-to-br from-purple-500/20 to-cyan-500/20 border border-white/10"
                            >
                                <Briefcase className="w-12 h-12 text-cyan-400" />
                            </motion.div>
                        </div>

                        <h1 className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-500 mb-6">
                            {t('pages.experience.title')}
                        </h1>

                        {/* Stats */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5, duration: 0.6 }}
                            className="mt-12 flex justify-center"
                        >
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl w-full">
                                {[
                                    { value: "3+", label: t('pages.experience.stats.years') },
                                    { value: "10+", label: t('pages.experience.stats.technologies') }
                                ].map((stat, idx) => (
                                    <div
                                        key={idx}
                                        className="p-6 rounded-xl bg-white/[0.03] border border-white/[0.08] backdrop-blur-sm text-center"
                                    >
                                        <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400 mb-2">
                                            {stat.value}
                                        </div>
                                        <div className="text-sm text-gray-400">
                                            {stat.label}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* Timeline */}
                    <div className="w-full flex justify-center">
                        <div className="w-full max-w-5xl">
                            {experiences.map((experience, index) => (
                                <div
                                    key={`${experience.company}-${index}`}
                                    className="min-h-[45vh] flex items-center justify-center py-16"
                                >
                                    <ExperienceCard
                                        experience={experience}
                                        index={index}
                                    />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Bottom CTA */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1, duration: 0.6 }}
                        className="py-20 flex items-center justify-center"
                    >
                        <div className="relative group w-full max-w-4xl mx-auto p-12 rounded-3xl bg-gradient-to-br from-purple-900/40 via-black/50 to-cyan-900/40 border-2 border-white/10 backdrop-blur-xl hover:border-cyan-400/50 transition-all duration-500 flex flex-col items-center text-center shadow-[0_0_50px_-12px_rgba(0,0,0,0.5)] hover:shadow-[0_0_50px_-12px_rgba(6,182,212,0.3)]">
                            {/* Decorative gradient blob */}
                            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-cyan-500/10 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                            <div className="relative z-10">
                                <h3 className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-400 mb-6">
                                    {t('pages.experience.cta.question')}
                                </h3>
                                <Link
                                    href="/contact"
                                    className="inline-flex items-center gap-2 px-8 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-500 text-white font-semibold hover:shadow-[0_0_30px_rgba(0,243,255,0.4)] transition-all duration-300 hover:scale-105"
                                >
                                    {t('pages.experience.cta.button')}
                                    <motion.span
                                        animate={{ x: [0, 5, 0] }}
                                        transition={{ repeat: Infinity, duration: 1.5 }}
                                    >
                                        →
                                    </motion.span>
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>

            <Navigation />
        </main>
    );
}
