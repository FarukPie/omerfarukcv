"use client";

import { motion } from "framer-motion";
import Navigation from "@/components/Navigation";
import Scene from "@/components/Scene";
import ParticleSphere from "@/components/ParticleSphere";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { useLanguage } from "@/contexts/LanguageContext";
import { Mail, MapPin, Github, Linkedin, Instagram, Phone, Clock } from "lucide-react";

export default function ContactPage() {
    const { t } = useLanguage();

    const contactInfo = [
        {
            icon: Mail,
            title: t('pages.contact.info.email'),
            value: "farukatak.official@gmail.com",
            href: "mailto:farukatak.official@gmail.com",
            color: "text-cyan-400",
            bg: "bg-cyan-400/10",
            border: "border-cyan-400/20"
        },
        {
            icon: Phone,
            title: t('pages.contact.info.phone'),
            value: "+90 531 247 09 31",
            href: "tel:+905312470931",
            color: "text-green-400",
            bg: "bg-green-400/10",
            border: "border-green-400/20"
        },
        {
            icon: MapPin,
            title: t('pages.contact.info.location'),
            value: "İzmir, Türkiye",
            href: null,
            color: "text-purple-400",
            bg: "bg-purple-400/10",
            border: "border-purple-400/20"
        },
        {
            icon: Clock,
            title: t('pages.contact.info.availability'),
            value: t('pages.contact.info.status'),
            href: null,
            color: "text-yellow-400",
            bg: "bg-yellow-400/10",
            border: "border-yellow-400/20"
        }
    ];

    const socialLinks = [
        { icon: Github, href: "https://github.com/FarukPie", color: "hover:text-white" },
        { icon: Linkedin, href: "https://www.linkedin.com/in/omer-faruk-atak-551025243", color: "hover:text-blue-400" },
        { icon: Instagram, href: "https://www.instagram.com/farukboomin/", color: "hover:text-pink-500" }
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
            </div>

            {/* Language Switcher */}
            <LanguageSwitcher />

            <div className="relative z-10 w-full min-h-screen flex flex-col items-center justify-center px-6">
                <div className="w-full max-w-3xl">
                    {/* Header */}
                    <motion.div
                        initial={{ opacity: 0, y: -30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-center mb-20"
                    >
                        <h1 className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 mb-6">
                            {t('pages.contact.title')}
                        </h1>
                        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                            {t('pages.contact.subtitle')}
                        </p>
                    </motion.div>

                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                        className="space-y-12"
                    >
                        <div className="space-y-10">
                            {contactInfo.map((info, idx) => (
                                <motion.a
                                    key={idx}
                                    href={info.href || undefined}
                                    whileHover={{ scale: 1.02 }}
                                    className={`flex items-center gap-6 p-8 rounded-2xl bg-white/[0.03] border border-white/[0.1] backdrop-blur-sm transition-all duration-300 hover:border-white/20 group ${info.href ? 'cursor-pointer' : ''}`}
                                >
                                    <div className={`p-4 rounded-xl ${info.bg} ${info.border} border`}>
                                        <info.icon className={`w-8 h-8 ${info.color}`} />
                                    </div>
                                    <div>
                                        <h3 className="text-sm font-medium text-gray-400 mb-1">{info.title}</h3>
                                        <p className="text-xl md:text-2xl font-semibold text-white group-hover:text-cyan-400 transition-colors">
                                            {info.value}
                                        </p>
                                    </div>
                                </motion.a>
                            ))}
                        </div>

                        <div className="p-10 rounded-3xl bg-gradient-to-br from-white/[0.05] to-white/[0.02] border border-white/[0.1] text-center">
                            <h3 className="text-2xl font-bold text-white mb-8 flex items-center justify-center gap-3">
                                {t('pages.contact.info.social')}
                            </h3>
                            <div className="flex justify-center gap-6">
                                {socialLinks.map((social, idx) => (
                                    <motion.a
                                        key={idx}
                                        href={social.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        whileHover={{ scale: 1.1, rotate: 5 }}
                                        whileTap={{ scale: 0.9 }}
                                        className={`p-6 rounded-2xl bg-white/5 border border-white/10 text-gray-400 transition-all duration-300 ${social.color} hover:bg-white/10 hover:border-white/20`}
                                    >
                                        <social.icon className="w-8 h-8" />
                                    </motion.a>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>

            <Navigation />
        </main>
    );
}
