// =====================================================
// QUICK COPY-PASTE TEMPLATE FOR NEW COMPONENTS
// =====================================================

// FILE: components/[component-name]/index.tsx

import React from 'react';

const ComponentName = () => {
  return (
    <section className="relative overflow-hidden py-14 sm:py-20">
      {/* Container with consistent padding */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* ==================== YOUR CONTENT HERE ==================== */}
        
        {/* Example: Section Header */}
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl sm:text-4xl tracking-tight font-semibold text-white">
              Section Title
            </h2>
            <p className="mt-2 text-zinc-300 max-w-2xl">
              Description text goes here
            </p>
          </div>
        </div>

        {/* Example: Content Grid */}
        <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Grid items */}
        </div>
        
        {/* ========================================================== */}
        
      </div>
    </section>
  );
};

export default ComponentName;

// =====================================================
// WITH BACKGROUND EFFECT (OPTIONAL)
// =====================================================

import React from 'react';

const ComponentWithBackground = () => {
  return (
    <section className="relative overflow-hidden py-14 sm:py-20">
      {/* Background Effect */}
      <div className="absolute inset-0 -z-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="h-40 rounded-3xl bg-gradient-to-r from-cyan-500/10 via-fuchsia-500/10 to-violet-500/10 blur-3xl motion-safe:animate-pulse"></div>
        </div>
      </div>

      {/* Container with consistent padding */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* YOUR CONTENT HERE */}
      </div>
    </section>
  );
};

export default ComponentWithBackground;

// =====================================================
// COMMON PATTERNS - COPY AS NEEDED
// =====================================================

// Pattern 1: Glass Card
<div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-4 sm:p-5 transition-all hover:bg-white/[0.08] hover:border-white/20 hover:-translate-y-0.5">
  {/* Card content */}
</div>

// Pattern 2: Button Primary
<a
  href="#"
  className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium bg-white text-black hover:bg-zinc-100 transition-all shadow hover:shadow-lg hover:-translate-y-0.5"
>
  <i data-lucide="icon-name" className="w-4 h-4"></i>
  Button Text
</a>

// Pattern 3: Button Secondary
<a
  href="#"
  className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium border border-white/15 bg-white/5 hover:border-white/30 hover:bg-white/10 transition-all hover:-translate-y-0.5"
>
  <i data-lucide="icon-name" className="w-4 h-4 text-cyan-300"></i>
  Button Text
</a>

// Pattern 4: Button Gradient
<a
  href="#"
  className="relative inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium text-black bg-gradient-to-r from-cyan-400 via-fuchsia-400 to-violet-400 hover:from-cyan-300 hover:via-fuchsia-300 hover:to-violet-300 transition-all shadow-[0_8px_40px_-12px_rgba(168,85,247,0.45)]"
>
  <i data-lucide="icon-name" className="w-4 h-4"></i>
  Button Text
</a>

// Pattern 5: 2-Column Grid (Mobile: 2, Desktop: 4)
<div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
  {/* Items */}
</div>

// Pattern 6: 1-Column Grid (Mobile: 1, Tablet: 2, Desktop: 3)
<div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
  {/* Items */}
</div>

// Pattern 7: Section Divider
<div className="flex items-center gap-2">
  <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent"></div>
  <div className="text-xs text-zinc-400">Section Label</div>
  <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent"></div>
</div>

// =====================================================
// USAGE IN page.tsx
// =====================================================

import ComponentName from '@/components/component-name';

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <ComponentName />
    </div>
  );
}

// =====================================================
// REMEMBER: REQUIRED CLASSES FOR CONSISTENCY
// =====================================================

/*
  Section wrapper:  className="relative overflow-hidden py-14 sm:py-20"
  Container:        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
  
  These two classes are MANDATORY for all section components!
*/
