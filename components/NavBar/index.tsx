'use client';

import React from 'react';
import { ScrollProgress } from '../ScrollProgress';

const NavBar = () => {
  return (
    <header className="sticky top-0 z-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mt-4 backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl flex items-center justify-between px-4 sm:px-6 py-3 shadow-[0_0_0_1px_rgba(255,255,255,0.05)] transition-all duration-300 hover:bg-white/[0.07] relative">
          <a href="#" className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-white/5 border border-white/10 grid place-items-center">
              <span className="text-sm tracking-tight font-semibold">DA</span>
            </div>
            <span className="text-sm sm:text-base tracking-tight font-semibold">
              DevAnalog
            </span>
          </a>
          
          <nav className="hidden md:flex items-center gap-6 text-sm text-zinc-300">
            <a href="#sprint" className="hover:text-white transition-colors">
              Sprint Package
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
          </nav>
          
          <div className="flex items-center gap-3">
            <a
              href="#sprint"
              className="hidden sm:inline-flex rounded-xl px-3.5 py-2 text-sm font-medium bg-white/5 border border-white/10 hover:border-white/20 hover:bg-white/10 transition-all"
            >
              View Sprint
            </a>
            <a
              href="#contact"
              className="relative inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-medium text-black bg-gradient-to-r from-cyan-400 via-fuchsia-400 to-violet-400 hover:from-cyan-300 hover:via-fuchsia-300 hover:to-violet-300 transition-all shadow-[0_8px_40px_-12px_rgba(168,85,247,0.45)]"
            >
              <i data-lucide="calendar" className="w-4 h-4"></i>
              Book a Call
              <span className="absolute inset-0 rounded-xl ring-2 ring-transparent hover:ring-white/40 transition-all"></span>
            </a>
          </div>
          
          <ScrollProgress />
        </div>
      </div>
    </header>
  );
};

export default NavBar;