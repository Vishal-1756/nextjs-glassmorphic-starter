"use client"

import { Button } from "@/components/ui/button"
import { GlassCard } from "@/components/ui/glass-card"
import SplitText from "@/components/animated/split-text"
import { cn } from "@/lib/utils"
import Link from "next/link"

export function Hero() {
  return (
    <header className="relative z-10 container mx-auto px-4 pt-20 pb-10 md:pt-28 md:pb-14">
      <GlassCard className="max-w-4xl mx-auto p-8 md:p-12 text-center glass-hover">
        <span className="inline-block rounded-full border border-border bg-background/60 px-3 py-1 text-xs md:text-sm text-foreground/80">
          TypeScript • App Router • Tailwind v4
        </span>
        <h1
          className={cn(
            "text-balance mt-4 text-4xl md:text-6xl font-semibold leading-tight tracking-tight max-w-3xl mx-auto",
          )}
        >
          <SplitText text="Glassmorphic starter with shadcn/ui, GSAP, and community UI support." stagger={0.02} />
        </h1>
        <p className="text-pretty mt-5 text-base md:text-lg text-foreground/90 leading-relaxed max-w-2xl mx-auto">
          A premium Next.js boilerplate with App Router, Tailwind v4 tokens, and shadcn/ui. Includes GSAP-powered
          SplitText, a clean structure, and glassmorphic components ready for production.
        </p>
        <div className="mt-8 flex items-center justify-center gap-4">
          <Link href="https://ui.shadcn.com/" target="_blank" rel="noreferrer">
            <Button variant="default">Open shadcn/ui</Button>
          </Link>
          <Link href="https://greensock.com/gsap/" target="_blank" rel="noreferrer">
            <Button variant="outline">GSAP Docs</Button>
          </Link>
          <Link href="/community">
            <Button variant="secondary">Community Components</Button>
          </Link>
        </div>
      </GlassCard>
    </header>
  )
}
