"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

type GlassModalProps = {
  open: boolean
  onClose: () => void
  title?: string
  children?: React.ReactNode
  className?: string
}

export function GlassModal({ open, onClose, title = "Modal", children, className }: GlassModalProps) {
  const ref = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose()
    }
    if (open) {
      document.addEventListener("keydown", onKey)
      setTimeout(() => ref.current?.querySelector<HTMLButtonElement>("[data-close]")?.focus(), 0)
    }
    return () => document.removeEventListener("keydown", onKey)
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/50" />
      <div
        ref={ref}
        className={cn("relative glass-surface shadow-glass max-w-md w-full p-6 rounded-2xl glass-border", className)}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-lg font-semibold">{title}</h2>
          <button
            data-close
            className="glass-border rounded-lg px-3 py-1 text-sm glass-ring focus:glass-ring"
            onClick={onClose}
          >
            Close
          </button>
        </div>
        <div className="mt-4 text-sm opacity-90 leading-relaxed">{children}</div>
      </div>
    </div>
  )
}

export function GlassModalDemo() {
  const [open, setOpen] = React.useState(false)
  return (
    <div className="w-full">
      <button className="glass-surface glass-hover rounded-xl px-4 py-2 text-sm" onClick={() => setOpen(true)}>
        Open Glass Modal
      </button>
      <GlassModal open={open} onClose={() => setOpen(false)} title="Glass Modal">
        This modal uses translucent layers, a 20px blur, and subtle borders for legibility.
      </GlassModal>
    </div>
  )
}
