import Link from "next/link"

export function Footer() {
  return (
    <footer className="container mx-auto px-4 py-10">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
        <p>Next.js + Tailwind v4 Boilerplate • Glassmorphic Landing</p>
        <nav className="flex items-center gap-4">
          <Link
            href="https://nextjs.org/"
            target="_blank"
            rel="noreferrer"
            className="underline-offset-4 hover:underline"
          >
            Next.js
          </Link>
          <Link
            href="https://tailwindcss.com/"
            target="_blank"
            rel="noreferrer"
            className="underline-offset-4 hover:underline"
          >
            Tailwind
          </Link>
          <Link
            href="https://ui.shadcn.com/"
            target="_blank"
            rel="noreferrer"
            className="underline-offset-4 hover:underline"
          >
            shadcn/ui
          </Link>
        </nav>
      </div>
    </footer>
  )
}
