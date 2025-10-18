import React from 'react'

const Blog = () => {
    return (
        <>
            {/* Blog */}
            <section id="blog" className="py-14 sm:py-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex items-end justify-between">
                        <div>
                            <h2 className="text-3xl sm:text-4xl tracking-tight font-semibold">
                                Notes from the Build Room
                            </h2>
                            <p className="mt-2 text-zinc-300">
                                Short, practical posts on shipping durable MVPs.
                            </p>
                        </div>
                        <a
                            href="#contact"
                            className="hidden sm:inline-flex items-center gap-2 text-sm text-zinc-300 hover:text-white transition-colors"
                        >
                            <i data-lucide="rss" className="w-4 h-4" />
                            Get updates
                        </a>
                    </div>
                    <div className="mt-8 grid md:grid-cols-3 gap-4">
                        <article className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl transition-transform duration-300 hover:-translate-y-1">
                            <img
                                src="https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=1600&auto=format&fit=crop"
                                className="h-48 w-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-105"
                                alt="Developer desk with code editor"
                            />
                            <div className="p-5">
                                <div className="flex items-center gap-2 text-xs text-zinc-300">
                                    <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-black/20 px-2 py-0.5">
                                        <i data-lucide="timer" className="w-3.5 h-3.5 text-cyan-300" />5
                                        min
                                    </span>
                                    <span className="text-zinc-400">•</span>
                                    <time dateTime="2025-01-07" className="text-zinc-400">
                                        Jan 7
                                    </time>
                                </div>
                                <h3 className="mt-2 font-medium tracking-tight group-hover:underline">
                                    The Only Three Metrics Your MVP Needs
                                </h3>
                                <p className="mt-1 text-sm text-zinc-300">
                                    Instrument learning, retention, and activation—then cut everything
                                    else.
                                </p>
                                <a
                                    href="#"
                                    className="mt-3 inline-flex items-center gap-1 text-sm text-cyan-300 hover:text-cyan-200"
                                >
                                    Read post
                                    <i data-lucide="arrow-right" className="w-4 h-4" />
                                </a>
                            </div>
                        </article>
                        <article className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl transition-transform duration-300 hover:-translate-y-1">
                            <img
                                src="https://images.unsplash.com/photo-1518779578993-ec3579fee39f?q=80&w=1600&auto=format&fit=crop"
                                className="h-48 w-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-105"
                                alt="Server racks and cloud computing"
                            />
                            <div className="p-5">
                                <div className="flex items-center gap-2 text-xs text-zinc-300">
                                    <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-black/20 px-2 py-0.5">
                                        <i
                                            data-lucide="cloud"
                                            className="w-3.5 h-3.5 text-fuchsia-300"
                                        />
                                        Infra
                                    </span>
                                    <span className="text-zinc-400">•</span>
                                    <time dateTime="2025-01-03" className="text-zinc-400">
                                        Jan 3
                                    </time>
                                </div>
                                <h3 className="mt-2 font-medium tracking-tight group-hover:underline">
                                    Production-Ready by Week Four
                                </h3>
                                <p className="mt-1 text-sm text-zinc-300">
                                    Why we front-load observability, permissions, and data models.
                                </p>
                                <a
                                    href="#"
                                    className="mt-3 inline-flex items-center gap-1 text-sm text-cyan-300 hover:text-cyan-200"
                                >
                                    Read post
                                    <i data-lucide="arrow-right" className="w-4 h-4" />
                                </a>
                            </div>
                        </article>
                        <article className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl transition-transform duration-300 hover:-translate-y-1">
                            <img
                                src="https://images.unsplash.com/photo-1558655146-9f40138edfeb?q=80&w=1600&auto=format&fit=crop"
                                className="h-48 w-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-105"
                                alt="Wireframes and UI design system"
                            />
                            <div className="p-5">
                                <div className="flex items-center gap-2 text-xs text-zinc-300">
                                    <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-black/20 px-2 py-0.5">
                                        <i
                                            data-lucide="layers"
                                            className="w-3.5 h-3.5 text-violet-300"
                                        />
                                        Design
                                    </span>
                                    <span className="text-zinc-400">•</span>
                                    <time dateTime="2024-12-18" className="text-zinc-400">
                                        Dec 18
                                    </time>
                                </div>
                                <h3 className="mt-2 font-medium tracking-tight group-hover:underline">
                                    Edge Cases Before Empty States
                                </h3>
                                <p className="mt-1 text-sm text-zinc-300">
                                    Designing for failure paths hardens your product faster than
                                    polish.
                                </p>
                                <a
                                    href="#"
                                    className="mt-3 inline-flex items-center gap-1 text-sm text-cyan-300 hover:text-cyan-200"
                                >
                                    Read post
                                    <i data-lucide="arrow-right" className="w-4 h-4" />
                                </a>
                            </div>
                        </article>
                    </div>
                </div>
            </section>
        </>

    )
}

export default Blog