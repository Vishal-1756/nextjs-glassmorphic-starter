"use client"

import { cn } from "@/lib/utils"

type Props = {
  text: string
  className?: string
}

export function DevslokaShinyText({ text, className }: Props) {
  return (
    <div
      className={cn(
        "font-semibold tracking-tight inline-block",
        "bg-clip-text text-transparent",
        "relative",
        className,
      )}
      style={{
        backgroundImage:
          "linear-gradient(90deg, color-mix(in oklch, var(--color-foreground) 100%, transparent) 0%, var(--color-foreground) 40%, var(--color-brand) 60%, var(--color-foreground) 80%, color-mix(in oklch, var(--color-foreground) 0%, transparent) 100%)",
        WebkitMaskImage: "linear-gradient(120deg, transparent 0%, #000 30%, #000 70%, transparent 100%)",
        maskImage: "linear-gradient(120deg, transparent 0%, #000 30%, #000 70%, transparent 100%)",
        backgroundSize: "200% 100%",
        animation: "shiny-sweep 3s linear infinite",
      }}
    >
      {text}
      <style jsx>{`
        @keyframes shiny-sweep {
          0% {
            background-position: 200% 0%;
          }
          100% {
            background-position: -200% 0%;
          }
        }
      `}</style>
    </div>
  )
}
