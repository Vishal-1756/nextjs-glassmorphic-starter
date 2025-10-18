"use client";
import React from 'react'
import { useLucideIcons } from '../../hooks/useLucideIcons';

const Footer = () => {
    useLucideIcons();
    return (
        <>
            {/* Footer */}
            <footer className="border-t border-white/10">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                        <a href="#" className="flex items-center gap-2">
                            <div className="h-9 w-9 rounded-lg bg-white/5 border border-white/10 grid place-items-center">
                                <span className="text-sm tracking-tight font-semibold">DA</span>
                            </div>
                            <span className="text-sm sm:text-base tracking-tight font-semibold">
                                DevAnalog
                            </span>
                        </a>
                        <nav className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-zinc-300">
                            <a href="#sprint" className="hover:text-white transition-colors">
                                Sprint
                            </a>
                            <a href="#projects" className="hover:text-white transition-colors">
                                Projects
                            </a>
                            <a href="#about" className="hover:text-white transition-colors">
                                About
                            </a>
                            <a href="#blog" className="hover:text-white transition-colors">
                                Blog
                            </a>
                            <a href="#faqs" className="hover:text-white transition-colors">
                                FAQs
                            </a>
                            <a href="#contact" className="hover:text-white transition-colors">
                                Contact
                            </a>
                        </nav>
                    </div>
                    <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                        <div className="text-xs text-zinc-400">
                            © 2025 DevAnalog. All rights reserved.
                        </div>
                        <div className="flex items-center gap-4 text-xs">
                            <a
                                href="#"
                                className="text-zinc-400 hover:text-white transition-colors"
                            >
                                Privacy
                            </a>
                            <span className="text-zinc-600">•</span>
                            <a
                                href="#"
                                className="text-zinc-400 hover:text-white transition-colors"
                            >
                                Terms
                            </a>
                            <span className="text-zinc-600 hidden sm:inline">•</span>
                            <div className="flex items-center gap-3">
                                <a
                                    href="#"
                                    aria-label="Twitter/X"
                                    className="text-zinc-400 hover:text-white transition-colors"
                                >
                                    <i data-lucide="twitter" className="w-4 h-4" />
                                </a>
                                <a
                                    href="#"
                                    aria-label="GitHub"
                                    className="text-zinc-400 hover:text-white transition-colors"
                                >
                                    <i data-lucide="github" className="w-4 h-4" />
                                </a>
                                <a
                                    href="mailto:hello@devanalog.com"
                                    aria-label="Email"
                                    className="text-zinc-400 hover:text-white transition-colors"
                                >
                                    <i data-lucide="mail" className="w-4 h-4" />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
        </>

    )
}

export default Footer