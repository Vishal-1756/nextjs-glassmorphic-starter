"use client"

import type React from "react"

import { useState } from "react"
import { cn } from "@/lib/utils"

type Props = {
  className?: string
}

export function LightswindSpotlight({ className }: Props) {
  const [pos, setPos] = useState({ x: 50, y: 50 })

  return (
    <div
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect()
        const x = ((e.clientX - rect.left) / rect.width) * 100
        const y = ((e.clientY - rect.top) / rect.height) * 100
        setPos({ x, y })
      }}
      className={cn("relative border rounded-xl overflow-hidden", className)}
      style={
        {
          "--mx": `${pos.x}%`,
          "--my": `${pos.y}%`,
        } as React.CSSProperties
      }
    >
      {/* Base */}
      <div className="absolute inset-0 bg-[var(--color-card)]" />
      {/* Spotlight */}
      <div
        className="absolute inset-0 mix-blend-screen"
        aria-hidden
        style={{
          background:
            "radial-gradient(180px 180px at var(--mx) var(--my), color-mix(in oklch, var(--color-brand) 35%, transparent), transparent 60%)",
        }}
      />
      {/* Content */}
      <div className="relative z-10 h-full grid place-items-center">
        <div className="text-center px-4">
          <div className="text-sm text-muted-foreground">Lightswind-style spotlight</div>
          <div className="mt-1 font-medium">A soft light tracks the cursor</div>
        </div>
      </div>
    </div>
  )
}
