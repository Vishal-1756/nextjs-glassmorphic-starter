import { Hero } from "@/components/landing/hero"
import { TechBadges } from "@/components/landing/tech-badges"
import { Footer } from "@/components/landing/footer"
import { GlassModalDemo } from "@/components/ui/glass-modal"

export default function HomePage() {
  return (
    <main className="relative min-h-[100svh] overflow-hidden">
      {/* Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: "url('/assets/hero-bg.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          maskImage: "radial-gradient(100% 60% at 50% 20%, black 40%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(100% 60% at 50% 20%, black 40%, transparent 100%)",
        }}
      />
      {/* Gradient overlay to guarantee text contrast above imagery */}
      <div aria-hidden="true" className="absolute inset-0 bg-app-gradient opacity-90 pointer-events-none" />
      <Hero />
      <section className="container mx-auto px-4 py-12 md:py-16">
        <TechBadges />
      </section>
      <section className="container mx-auto px-4 py-12 md:py-16">
        {/* Dashboard glass cards demonstrating responsive grid and high-contrast text */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          <div className="glass-surface shadow-glass rounded-2xl border glass-border p-6 md:p-7">
            <h3 className="text-base md:text-lg font-semibold">Build</h3>
            <p className="mt-2 text-sm md:text-base text-foreground/80 leading-relaxed">
              Next.js App Router with Tailwind v4 tokens and shadcn/ui.
            </p>
          </div>
          <div className="glass-surface shadow-glass rounded-2xl border glass-border p-6 md:p-7">
            <h3 className="text-base md:text-lg font-semibold">Animate</h3>
            <p className="mt-2 text-sm md:text-base text-foreground/80 leading-relaxed">
              GSAP-ready with SplitText-style animations for headings.
            </p>
          </div>
          <div className="glass-surface shadow-glass rounded-2xl border glass-border p-6 md:p-7">
            <h3 className="text-base md:text-lg font-semibold">Extend</h3>
            <p className="mt-2 text-sm md:text-base text-foreground/80 leading-relaxed">
              Community UI showcases and reusable glass primitives.
            </p>
          </div>
        </div>
      </section>
      <section className="container mx-auto px-4 pb-16">
        <GlassModalDemo />
      </section>
      <Footer />
    </main>
  )
}
