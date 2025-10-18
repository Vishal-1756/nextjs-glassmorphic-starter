'use client';

import React from 'react';
import { useLucideIcons } from '../../hooks/useLucideIcons';
import { MagicCard } from '../ui/magic-card';
import { NumberTicker } from '../ui/number-ticker';
import { TypingAnimation } from '../ui/typing-animation';

export const HeroSection = () => {
  useLucideIcons();

  const typingTexts = ['Actually Scale', 'Actually Deliver', 'Actually Matter'];

  // DRY data for stat cards
  const stats = [
    { label: 'MVPs launched', value: 120, unit: ' +'},
    { label: 'Countries served', value: 24, unit: '' },
    { label: 'Avg. build time', value: 6, unit: ' weeks' },
    { label: 'Avg. uptime', value: 99, unit: ' %' },
  ];

  // DRY data for service cycle steps
  const serviceSteps = [
    {
      icon: 'lightbulb',
      iconClass: 'w-4.5 h-4.5 text-cyan-300',
      title: 'Ideate',
      desc: 'Sprint planning, scope slicing, and validation loops.',
      chevron: true,
    },
    {
      icon: 'pen-tool',
      iconClass: 'w-4.5 h-4.5 text-fuchsia-300',
      title: 'Design',
      desc: 'Systemized UX, edge-case flows, and UI kits.',
      chevron: true,
    },
    {
      icon: 'code-2',
      iconClass: 'w-4.5 h-4.5 text-violet-300',
      title: 'Develop',
      desc: 'API-first builds with CI/CD, telemetry, and tests.',
      chevron: true,
    },
    {
      icon: 'rocket',
      iconClass: 'w-4.5 h-4.5 text-cyan-300',
      title: 'Deploy',
      desc: 'Production hardening, observability, and handoff.',
      chevron: false,
    },
  ];

  return (
    <section className="relative overflow-hidden">
      {/* Animated SVG Gradient Background with slight parallax */}
      <div
        id="hero-bg"
        className="absolute inset-0 -z-10 pointer-events-none transition-transform duration-300"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 900"
          className="w-full h-full"
        >
          <defs>
            <radialGradient id="radialGlow" cx="50%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.35">
                <animate
                  attributeName="stop-color"
                  values="#22d3ee;#a78bfa;#f472b6;#22d3ee"
                  dur="12s"
                  repeatCount="indefinite"
                />
              </stop>
              <stop offset="60%" stopColor="#0ea5e9" stopOpacity="0.12">
                <animate
                  attributeName="stop-color"
                  values="#0ea5e9;#8b5cf6;#db2777;#0ea5e9"
                  dur="12s"
                  repeatCount="indefinite"
                />
              </stop>
              <stop offset="100%" stopColor="#0b0f1a" stopOpacity={0.0} />
            </radialGradient>
            <linearGradient id="gridStroke" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#a78bfa" stopOpacity="0.2" />
            </linearGradient>
            <filter id="blur">
              <feGaussianBlur stdDeviation={60} />
            </filter>
          </defs>
          {/* Soft radial glow */}
          <rect width={1440} height={900} fill="url(#radialGlow)" />
          {/* Morphing blob */}
          <g filter="url(#blur)" opacity="0.35">
            <path
              fill="#a78bfa"
              d="M622,160 Q760,80 900,160 T1180,240 Q1040,360 900,310 T622,160 Z"
            >
              <animate
                attributeName="d"
                dur="16s"
                repeatCount="indefinite"
                values="
                  M622,160 Q760,80 900,160 T1180,240 Q1040,360 900,310 T622,160 Z;
                  M600,180 Q740,120 920,140 T1180,300 Q1060,340 880,320 T600,180 Z;
                  M640,140 Q780,60 880,160 T1140,280 Q1020,380 900,300 T640,140 Z;
                  M622,160 Q760,80 900,160 T1180,240 Q1040,360 900,310 T622,160 Z"
              />
            </path>
          </g>
          {/* Subtle grid */}
          <g opacity="0.18">
            <path
              d="M0 100 H1440 M0 200 H1440 M0 300 H1440 M0 400 H1440 M0 500 H1440 M0 600 H1440 M0 700 H1440 M0 800 H1440"
              stroke="url(#gridStroke)"
              strokeWidth={1}
            />
            <path
              d="M160 0 V900 M320 0 V900 M480 0 V900 M640 0 V900 M800 0 V900 M960 0 V900 M1120 0 V900 M1280 0 V900"
              stroke="url(#gridStroke)"
              strokeWidth={1}
            />
          </g>
        </svg>
      </div>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20 pb-16 sm:pt-28 sm:pb-24">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl px-3 py-1 text-xs text-zinc-300 transition-colors hover:border-white/20">
            <i data-lucide="zap" className="w-3.5 h-3.5 text-cyan-300" />
            6-week MVP sprints engineered to scale
          </div>
          <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl tracking-tight font-semibold text-white">
            Launch MVPs That
            <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 via-fuchsia-300 to-violet-300 block">
              <TypingAnimation words={typingTexts} loop />
            </span>
          </h1>
          <p className="mt-5 text-zinc-300 max-w-2xl">
            From idea to product in 6 weeks—DevAnalog builds what matters. Premium execution, zero fluff, measurable outcomes.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#sprint"
              className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium bg-white text-black hover:bg-zinc-100 transition-all shadow hover:shadow-lg hover:-translate-y-0.5"
            >
              <i data-lucide="flag" className="w-4 h-4" />
              View Sprint Package
            </a>
            <a
              href="#contact"
              className="relative inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium border border-white/15 bg-white/5 hover:border-white/30 hover:bg-white/10 transition-all hover:-translate-y-0.5"
            >
              <i data-lucide="phone-call" className="w-4 h-4 text-cyan-300" />
              Book a Call
              <span className="absolute -inset-px rounded-xl ring-1 ring-white/5" />
            </a>
          </div>
        </div>
        {/* Stat Cards (DRY) */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          {stats.map((stat) => (
            <MagicCard key={stat.label}>
              <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-4 sm:p-5 transition-all hover:bg-white/[0.08] hover:border-white/20 hover:-translate-y-0.5">
              <div className="text-xs text-zinc-400">{stat.label}</div>
              <div className="mt-2 text-2xl font-semibold tracking-tight"><NumberTicker value={stat.value} className='text-white'/> {stat.unit}</div>
            </div>
          </MagicCard>
          ))} 
        </div>
        {/* Service Cycle (DRY) */}
        <div className="mt-14">
          <div className="flex items-center justify-between gap-3">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
            <div className="text-xs text-zinc-400">Service Cycle</div>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
          </div>
          <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
            {serviceSteps.map((step, idx) => (
              <div key={step.title} className={`group relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-4 sm:p-5 hover:border-white/20 hover:bg-white/10 transition-all hover:-translate-y-0.5${step.chevron ? '' : ''}`}>
                <div className="flex items-center gap-2">
                  <div className="h-9 w-9 rounded-xl grid place-items-center border border-white/10 bg-black/30 transition-transform group-hover:scale-105">
                    <i data-lucide={step.icon} className={step.iconClass} />
                  </div>
                  <div className="text-sm font-medium">{step.title}</div>
                </div>
                <p className="mt-3 text-xs text-zinc-400">{step.desc}</p>
                {step.chevron && (
                  <div className="absolute -right-2 top-1/2 -translate-y-1/2 hidden md:block group-hover:translate-x-0.5 transition-transform">
                    <i data-lucide="chevron-right" className="w-5 h-5 text-zinc-400/60" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
