"use client"

import Link from "next/link"
import { useState } from "react"
import { cn } from "@/lib/utils"

export function GlassNavbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className={cn("sticky top-3 z-50 px-3")}>
      <nav
        className={cn(
          "glass-surface glass-border mx-auto max-w-6xl flex items-center justify-between",
          "rounded-2xl px-4 py-3 md:px-6",
        )}
        aria-label="Primary"
      >
        <Link href="/" className="font-semibold tracking-tight glass-ring focus:glass-ring">
          <span className="sr-only">Home</span>
          <span className="text-balance">Next + Tailwind</span>
        </Link>

        <button
          className="md:hidden glass-ring focus:glass-ring"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
            <path fill="currentColor" d="M4 7h16v2H4zm0 4h16v2H4zm0 4h16v2H4z" />
          </svg>
        </button>

        <ul className={cn("hidden md:flex items-center gap-5 text-sm")}>
          <li>
            <Link className="text-foreground/90 hover:text-foreground transition" href="/community">
              Community
            </Link>
          </li>
          <li>
            <a
              className="text-foreground/90 hover:text-foreground transition"
              href="https://ui.shadcn.com"
              target="_blank"
              rel="noreferrer"
            >
              shadcn/ui
            </a>
          </li>
          <li>
            <a
              className="text-foreground/90 hover:text-foreground transition"
              href="https://greensock.com/gsap/"
              target="_blank"
              rel="noreferrer"
            >
              GSAP
            </a>
          </li>
          <li>
            <a
              className="text-foreground/90 hover:text-foreground transition"
              href="https://tailwindcss.com"
              target="_blank"
              rel="noreferrer"
            >
              Tailwind v4
            </a>
          </li>
        </ul>
      </nav>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          className="md:hidden mt-2 glass-surface mx-auto max-w-6xl rounded-2xl px-4 py-3"
        >
          <ul className="flex flex-col gap-2">
            <li>
              <Link onClick={() => setOpen(false)} className="block py-2" href="/">
                Home
              </Link>
            </li>
            <li>
              <Link onClick={() => setOpen(false)} className="block py-2" href="/community">
                Community
              </Link>
            </li>
            <li>
              <a className="block py-2" href="https://ui.shadcn.com" target="_blank" rel="noreferrer">
                shadcn/ui
              </a>
            </li>
            <li>
              <a className="block py-2" href="https://greensock.com/gsap/" target="_blank" rel="noreferrer">
                GSAP
              </a>
            </li>
            <li>
              <a className="block py-2" href="https://tailwindcss.com" target="_blank" rel="noreferrer">
                Tailwind v4
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
