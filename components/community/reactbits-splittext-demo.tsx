"use client"

import SplitText from "@/components/animated/split-text"

export function ReactBitsSplitTextDemo() {
  return (
    <div className="text-center">
      <div className="text-xl md:text-2xl font-medium">
        <SplitText text="ReactBits SplitText Demo" stagger={0.02} />
      </div>
      <p className="text-sm text-muted-foreground mt-2">Built with GSAP + TypeScript + Tailwind</p>
    </div>
  )
}
