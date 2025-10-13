import { GlassCard } from "@/components/ui/glass-card"
import { Button } from "@/components/ui/button"

const FEATURES = [
  {
    title: "Next.js App Router",
    desc: "Server Components by default with clean /app routing, layouts, and metadata patterns.",
  },
  {
    title: "Tailwind CSS v4",
    desc: "Modern tokens via CSS variables. Utility-first styling with sleek defaults.",
  },
  {
    title: "shadcn/ui",
    desc: "Accessible, composable primitives themed with your brand and tokens.",
  },
  {
    title: "GSAP Animations",
    desc: "High-performance timelines with SplitText-style reveals for polished motion.",
  },
  {
    title: "Hooks & Structure",
    desc: "Sensible folders, reusable hooks, and components that scale.",
  },
  {
    title: "Community UI",
    desc: "MagicUI, ReactBits, Lightswind, Devsloka UI references and demos.",
  },
]

export function FeatureGrid() {
  return (
    <div className="grid gap-6 md:gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {FEATURES.map((f) => (
        <GlassCard key={f.title} className="p-7 md:p-8 flex flex-col">
          <h3 className="text-lg md:text-xl font-medium tracking-tight">{f.title}</h3>
          <p className="mt-2 text-sm md:text-base text-foreground/90 leading-relaxed">{f.desc}</p>
          <div className="mt-5">
            <Button size="sm" variant="secondary">
              Learn more
            </Button>
          </div>
        </GlassCard>
      ))}
    </div>
  )
}
