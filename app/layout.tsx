import type React from "react"
import type { Metadata } from "next"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { Suspense } from "react"
import { CursorTracker } from "../components/CursorTracker"
import NavBar from "@/components/NavBar"
import { LucideIconsInitializer } from "@/components/LucideIconsInitializer"
import Script from "next/script"
import Footer from "@/components/footer"
import { SmoothCursor } from "@/components/ui/smooth-cursor"
import {customCursor} from '@/components/icons/cursor';

export const metadata: Metadata = {
  title: "DevAnalog — Launch MVPs That Actually Scale",
  description: "DevAnalog builds scalable MVPs in 6 weeks. Sprint-based execution, premium quality, and startup-focused delivery.",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className="bg-gradient-to-b from-zinc-950 via-slate-900 to-slate-800 text-zinc-100 antialiased selection:bg-fuchsia-500 selection:text-white min-h-screen"
        style={{
          fontFamily:
            'Inter, ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, Apple Color Emoji, Segoe UI Emoji',
          scrollBehavior: 'smooth',
        }}
      >
        {/* Cursor tracker with spotlight and ring */}
        <CursorTracker  />
        
        {/* Navigation bar with scroll progress */}
        <NavBar />
        
        {/* Main content */}
        <Suspense fallback={<div>Loading...</div>}>
          <main>{children}</main>
        </Suspense>
        
        <Analytics />
        <Footer />
        <div className="hidden lg:block">
          <SmoothCursor cursor={customCursor} />
          <div className="absolute inset-0 pointer-events-none">{customCursor}</div>
        </div>
        {/* Lucide Icons Script */}
        <Script 
          src="https://unpkg.com/lucide@latest" 
          strategy="afterInteractive"
        />
        <LucideIconsInitializer />
      </body>
    </html>
  )
}
