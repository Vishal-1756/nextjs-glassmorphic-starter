import Link from "next/link"
import { GlassCard } from "@/components/ui/glass-card"
import { Button } from "@/components/ui/button"
import { MagicCard } from "@/components/community/magic-card"
import { LightswindSpotlight } from "@/components/community/lightswind-spotlight"
import { DevslokaShinyText } from "@/components/community/devsloka-shiny-text"
import { ReactBitsSplitTextDemo } from "@/components/community/reactbits-splittext-demo"

export const metadata = {
  title: "Community Components • Boilerplate",
  description: "Showcase of community-inspired UI components",
}

export default function CommunityPage() {
  return (
    <main className="relative min-h-[100svh]">
      <section className="container mx-auto px-4 py-12 md:py-16">
        <GlassCard className="p-7 md:p-10">
          <div className="flex flex-col items-center text-center gap-4">
            <span className="inline-block rounded-full border border-border bg-background/60 px-3 py-1 text-xs md:text-sm text-foreground/80">
              Community Components
            </span>
            <h1 className="text-3xl md:text-4xl font-semibold text-balance max-w-3xl">
              Curated demos inspired by MagicUI, ReactBits, Lightswind, and Devsloka UI
            </h1>
            <p className="text-foreground/90 max-w-2xl text-pretty leading-relaxed">
              These examples are implemented in-house to avoid extra dependencies while showcasing similar interaction
              patterns and aesthetics. Explore, copy, and adapt.
            </p>
            <div className="flex items-center gap-2">
              <Link href="/">
                <Button variant="outline">Back to Landing</Button>
              </Link>
              <Link href="https://ui.shadcn.com/" target="_blank" rel="noreferrer">
                <Button>shadcn/ui</Button>
              </Link>
            </div>
          </div>
        </GlassCard>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          <GlassCard className="p-6 md:p-7">
            <h2 className="text-lg font-medium">MagicUI-inspired Hover Card</h2>
            <p className="text-sm text-foreground/90 leading-relaxed">
              Gradient border and subtle sparkles on hover, re-created with CSS variables and pointer tracking.
            </p>
            <div className="mt-4">
              <MagicCard className="h-48" />
            </div>
            <div className="mt-4 text-sm">
              <a
                href="https://magicui.design/"
                target="_blank"
                rel="noreferrer"
                className="underline underline-offset-4 hover:text-primary"
              >
                MagicUI Website
              </a>
            </div>
          </GlassCard>

          <GlassCard className="p-6 md:p-7">
            <h2 className="text-lg font-medium">ReactBits SplitText</h2>
            <p className="text-sm text-foreground/90 leading-relaxed">
              Animated text reveal using GSAP, similar to ReactBits SplitText recipes.
            </p>
            <div className="mt-4">
              <ReactBitsSplitTextDemo />
            </div>
            <div className="mt-4 text-sm">
              <a
                href="https://reactbits.dev/"
                target="_blank"
                rel="noreferrer"
                className="underline underline-offset-4 hover:text-primary"
              >
                ReactBits Website
              </a>
            </div>
          </GlassCard>

          <GlassCard className="p-6 md:p-7">
            <h2 className="text-lg font-medium">Lightswind Spotlight</h2>
            <p className="text-sm text-foreground/90 leading-relaxed">
              Mouse-following light beam over content to create a tactile, luminous feel.
            </p>
            <div className="mt-4">
              <LightswindSpotlight className="h-48 rounded-lg" />
            </div>
            <div className="mt-4 text-sm">
              <a
                href="https://lightswind.dev/"
                target="_blank"
                rel="noreferrer"
                className="underline underline-offset-4 hover:text-primary"
              >
                Lightswind Website
              </a>
            </div>
          </GlassCard>

          <GlassCard className="p-6 md:p-7">
            <h2 className="text-lg font-medium">Devsloka Shiny Text</h2>
            <p className="text-sm text-foreground/90 leading-relaxed">
              Animated sheen across headline text, implemented with CSS gradients and masks.
            </p>
            <div className="mt-4">
              <DevslokaShinyText text="Shiny • Clean • Minimal" className="text-2xl md:text-3xl" />
            </div>
            <div className="mt-4 text-sm">
              <a
                href="https://devsloka.com/"
                target="_blank"
                rel="noreferrer"
                className="underline underline-offset-4 hover:text-primary"
              >
                Devsloka UI
              </a>
            </div>
          </GlassCard>
        </div>
      </section>
    </main>
  )
}
