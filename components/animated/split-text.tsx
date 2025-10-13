"use client"

import { useMemo, useRef } from "react"
import { gsap } from "gsap"
import { useIsomorphicLayoutEffect } from "@/hooks/use-isomorphic-layout-effect"

type Props = {
  text: string
  stagger?: number
  delay?: number
}

export default function SplitText({ text, stagger = 0.015, delay = 0 }: Props) {
  const containerRef = useRef<HTMLSpanElement>(null)

  // Split string into array of characters including whitespace
  const chars = useMemo(() => {
    return Array.from(text)
  }, [text])

  useIsomorphicLayoutEffect(() => {
    const el = containerRef.current
    if (!el) return

    const letters = el.querySelectorAll("[data-char]")
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } })
    tl.fromTo(
      letters,
      { y: "0.6em", opacity: 0, rotateX: -30 },
      {
        y: "0em",
        opacity: 1,
        rotateX: 0,
        duration: 0.6,
        stagger,
        delay,
      },
    )

    return () => {
      tl.kill()
    }
  }, [stagger, delay])

  return (
    <span ref={containerRef} aria-label={text}>
      {chars.map((c, i) => {
        const isSpace = c === " "
        if (isSpace) {
          return (
            <span key={i} aria-hidden>
              {" "}
            </span>
          )
        }
        return (
          <span key={i} data-char className="inline-block will-change-transform origin-bottom">
            {c}
          </span>
        )
      })}
    </span>
  )
}
