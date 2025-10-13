import { cn } from "@/lib/utils"
import type React from "react"

export function GlassCard({
  className,
  children,
}: {
  className?: string
  children?: React.ReactNode
}) {
  return <div className={cn("glass-surface shadow-glass rounded-2xl border glass-border", className)}>{children}</div>
}
