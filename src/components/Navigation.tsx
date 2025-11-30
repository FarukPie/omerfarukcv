"use client";

import { Home, User, Code, Mail, Github, Linkedin, Twitter, Send, Briefcase, Cpu } from "lucide-react";
import { motion } from "framer-motion";

import Link from "next/link";

const navItems = [
    { icon: Home, label: "Home", href: "/" },
    { icon: User, label: "About", href: "/about" },
    { icon: Code, label: "Projects", href: "/projects" },
    { icon: Briefcase, label: "Experience", href: "/experience" },
    { icon: Cpu, label: "Stack", href: "/stack" },
    { icon: Send, label: "Contact", href: "/contact" },
];

const socialItems = [
    { icon: Github, label: "GitHub", href: "https://github.com/FarukPie" },
    { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/omer-faruk-atak-551025243" },
    { icon: Mail, label: "Email", href: "mailto:farukatak.official@gmail.com" },
];

export default function Navigation() {
    return (
        <motion.div
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 1, duration: 0.8, type: "spring" }}
            className="fixed bottom-0 left-0 w-full md:w-auto md:bottom-auto md:left-8 md:top-1/2 md:-translate-y-1/2 z-50 flex flex-row md:flex-col items-center justify-around md:justify-center gap-2 md:gap-6 px-4 py-4 md:py-6 bg-black/80 md:bg-transparent backdrop-blur-md md:backdrop-blur-none border-t md:border-none border-white/10 md:rounded-2xl md:glass-panel"
        >
            <div className="flex flex-row md:flex-col items-center gap-1 md:gap-2 w-full md:w-auto justify-around md:justify-center">
                {navItems.map((item, index) => (
                    <Link
                        key={index}
                        href={item.href}
                        className="p-2 md:p-3 rounded-xl hover:bg-white/10 transition-all duration-300 group relative flex flex-col items-center"
                    >
                        <item.icon className="w-5 h-5 md:w-5 md:h-5 text-gray-300 group-hover:text-white transition-colors" />
                        <span className="hidden md:block absolute left-14 top-1/2 -translate-y-1/2 px-2 py-1 bg-black/80 text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-white/10 pointer-events-none">
                            {item.label}
                        </span>
                        <span className="text-[10px] text-gray-400 mt-1 md:hidden">
                            {item.label}
                        </span>
                    </Link>
                ))}
            </div>

            <div className="hidden md:block w-8 h-px bg-white/10" />

            <div className="hidden md:flex flex-col items-center gap-2">
                {socialItems.map((item, index) => (
                    <a
                        key={index}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 rounded-xl hover:bg-white/10 transition-all duration-300 group relative"
                    >
                        <item.icon className="w-5 h-5 text-gray-300 group-hover:text-cyan-400 transition-colors" />
                    </a>
                ))}
            </div>
        </motion.div>
    );
}
