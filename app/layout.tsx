import type React from "react"
import type { Metadata } from "next"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { GlassNavbar } from "@/components/navigation/glass-navbar"
import { Suspense } from "react"

export const metadata: Metadata = {
  title: "v0 App",
  description: "Created with v0",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="antialiased">
      <body className="min-h-screen bg-app-gradient">
        <Suspense fallback={<div>Loading...</div>}>
          <GlassNavbar />
        </Suspense>
        <main className="px-4 md:px-6 py-6">{children}</main>
        <Analytics />
      </body>
    </html>
  )
}
