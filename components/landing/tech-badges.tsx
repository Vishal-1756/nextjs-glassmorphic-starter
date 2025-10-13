import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { GlassCard } from "@/components/ui/glass-card"

const LIBS = [
  { name: "shadcn/ui", href: "https://ui.shadcn.com/" },
  { name: "GSAP", href: "https://greensock.com/gsap/" },
  { name: "Tailwind v4", href: "https://tailwindcss.com/" },
  { name: "MagicUI", href: "https://magicui.design/" },
  { name: "ReactBits", href: "https://reactbits.dev/" },
  { name: "Lightswind", href: "https://lightswind.dev/" },
  { name: "Devsloka UI", href: "https://devsloka.com/" },
]

export function TechBadges() {
  return (
    <GlassCard className="p-7 md:p-8">
      <h2 className="text-xl md:text-2xl font-semibold tracking-tight">Included libraries and starters</h2>
      <p className="mt-3 text-sm md:text-base text-foreground/90 leading-relaxed">
        Out-of-the-box styling and animation with shadcn/ui and GSAP, plus community UI references (MagicUI, ReactBits,
        Lightswind, Devsloka UI) to extend quickly. For ReactBits SplitText via shadcn add, see the README.
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-3 md:gap-4">
        {LIBS.map((lib) => (
          <Link key={lib.name} href={lib.href} target="_blank" rel="noreferrer">
            <Badge
              variant="outline"
              className="bg-background/70 text-foreground border glass-border hover:bg-background/85 transition"
            >
              {lib.name}
            </Badge>
          </Link>
        ))}
      </div>
    </GlassCard>
  )
}
