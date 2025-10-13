"use client"

import type React from "react"

import { useRef, useState } from "react"
import { cn } from "@/lib/utils"

type Props = {
  className?: string
}

export function MagicCard({ className }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const [pos, setPos] = useState({ x: 50, y: 50 })

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    setPos({ x, y })
  }

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      className={cn(
        "relative rounded-xl border overflow-hidden glass-surface",
        "transition-transform duration-200 will-change-transform",
        "hover:scale-[1.01]",
        className,
      )}
      style={
        {
          "--mx": `${pos.x}%`,
          "--my": `${pos.y}%`,
        } as React.CSSProperties
      }
    >
      {/* Glow border */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit]"
        style={{
          background:
            "radial-gradient(240px 240px at var(--mx) var(--my), color-mix(in oklch, var(--color-brand) 40%, transparent), transparent 60%)",
          mask: "linear-gradient(#000, #000) content-box, linear-gradient(#000, #000)",
          WebkitMask: "linear-gradient(#000, #000) content-box, linear-gradient(#000, #000)",
          padding: "1px",
          borderRadius: "inherit",
        }}
      />
      {/* Content */}
      <div className="relative z-10 h-full w-full grid place-items-center">
        <div className="text-center px-4">
          <div className="text-sm text-muted-foreground">Magic-like hover</div>
          <div className="mt-1 font-medium">Gradient glow follows your cursor</div>
        </div>
      </div>
      {/* Sparkles */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(1px 1px at 20% 30%, color-mix(in oklch, var(--color-brand) 80%, transparent), transparent 50%), radial-gradient(1px 1px at 70% 60%, color-mix(in oklch, var(--color-accent-2) 80%, transparent), transparent 50%)",
          opacity: 0.5,
        }}
      />
    </div>
  )
}
