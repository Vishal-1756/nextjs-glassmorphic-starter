import React from 'react'

const About = () => {
    return (
        <>
            {/* About */}
            <section id="about" className="py-14 sm:py-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-8">
                        <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 sm:p-8">
                            <div className="flex items-center gap-4">
                                <img
                                    src="https://images.unsplash.com/photo-1527980965255-d3b416303d12?q=80&w=500&auto=format&fit=crop"
                                    className="h-14 w-14 rounded-2xl object-cover"
                                    alt="Founder"
                                />
                                <div>
                                    <h3 className="text-xl tracking-tight font-semibold">
                                        Founder’s Vision
                                    </h3>
                                    <p className="text-xs text-zinc-400">
                                        Built by operators, not consultants
                                    </p>
                                </div>
                            </div>
                            <p className="mt-4 text-zinc-300 text-sm">
                                We believe MVPs should be launchpads, not throwaways. Our sprint
                                method pairs product intuition with robust engineering so you can
                                scale with confidence.
                            </p>
                            <div className="mt-5 grid grid-cols-2 gap-3">
                                <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-black/20 px-3 py-2">
                                    <i data-lucide="target" className="w-4 h-4 text-cyan-300" />
                                    <span className="text-xs text-zinc-300">
                                        Product-led decisions
                                    </span>
                                </div>
                                <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-black/20 px-3 py-2">
                                    <i
                                        data-lucide="badge-check"
                                        className="w-4 h-4 text-fuchsia-300"
                                    />
                                    <span className="text-xs text-zinc-300">
                                        Senior-only execution
                                    </span>
                                </div>
                                <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-black/20 px-3 py-2">
                                    <i
                                        data-lucide="bar-chart-3"
                                        className="w-4 h-4 text-violet-300"
                                    />
                                    <span className="text-xs text-zinc-300">Measurable outcomes</span>
                                </div>
                                <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-black/20 px-3 py-2">
                                    <i data-lucide="file-code-2" className="w-4 h-4 text-cyan-300" />
                                    <span className="text-xs text-zinc-300">Code you own</span>
                                </div>
                            </div>
                            <blockquote className="mt-5 rounded-xl border border-white/10 bg-white/5 p-4 text-sm text-zinc-300">
                                “Speed is nothing without signal. We optimize for speed-to-learning
                                so every week compounds.”
                            </blockquote>
                        </div>
                        <div className="space-y-6">
                            <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 sm:p-8">
                                <h3 className="text-xl tracking-tight font-semibold">
                                    Approach &amp; Stack
                                </h3>
                                <p className="mt-2 text-sm text-zinc-300">
                                    Modern primitives, sensible defaults, and infra that scales with
                                    your first 10,000 users.
                                </p>
                                <div className="mt-4 flex flex-wrap gap-2">
                                    <span className="rounded-lg border border-white/10 bg-black/20 px-2.5 py-1 text-xs text-zinc-300">
                                        Next.js
                                    </span>
                                    <span className="rounded-lg border border-white/10 bg-black/20 px-2.5 py-1 text-xs text-zinc-300">
                                        Node / tRPC
                                    </span>
                                    <span className="rounded-lg border border-white/10 bg-black/20 px-2.5 py-1 text-xs text-zinc-300">
                                        Postgres
                                    </span>
                                    <span className="rounded-lg border border-white/10 bg-black/20 px-2.5 py-1 text-xs text-zinc-300">
                                        Prisma
                                    </span>
                                    <span className="rounded-lg border border-white/10 bg-black/20 px-2.5 py-1 text-xs text-zinc-300">
                                        Tailwind
                                    </span>
                                    <span className="rounded-lg border border-white/10 bg-black/20 px-2.5 py-1 text-xs text-zinc-300">
                                        Vercel / Fly
                                    </span>
                                    <span className="rounded-lg border border-white/10 bg-black/20 px-2.5 py-1 text-xs text-zinc-300">
                                        S3-compatible
                                    </span>
                                </div>
                                <div className="mt-5 grid sm:grid-cols-2 gap-3">
                                    <div className="rounded-xl border border-white/10 bg-black/20 p-3">
                                        <div className="flex items-center gap-2 text-sm font-medium">
                                            <i data-lucide="workflow" className="w-4 h-4 text-cyan-300" />
                                            Quality &amp; Ops
                                        </div>
                                        <ul className="mt-2 space-y-1.5 text-xs text-zinc-300">
                                            <li className="flex items-center gap-2">
                                                <i
                                                    data-lucide="check"
                                                    className="w-3.5 h-3.5 text-cyan-300"
                                                />
                                                CI/CD pipelines
                                            </li>
                                            <li className="flex items-center gap-2">
                                                <i
                                                    data-lucide="check"
                                                    className="w-3.5 h-3.5 text-cyan-300"
                                                />
                                                Observability &amp; logs
                                            </li>
                                            <li className="flex items-center gap-2">
                                                <i
                                                    data-lucide="check"
                                                    className="w-3.5 h-3.5 text-cyan-300"
                                                />
                                                Security-first defaults
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="rounded-xl border border-white/10 bg-black/20 p-3">
                                        <div className="flex items-center gap-2 text-sm font-medium">
                                            <i data-lucide="cpu" className="w-4 h-4 text-fuchsia-300" />
                                            DX &amp; Velocity
                                        </div>
                                        <ul className="mt-2 space-y-1.5 text-xs text-zinc-300">
                                            <li className="flex items-center gap-2">
                                                <i
                                                    data-lucide="check"
                                                    className="w-3.5 h-3.5 text-fuchsia-300"
                                                />
                                                Monorepo-ready
                                            </li>
                                            <li className="flex items-center gap-2">
                                                <i
                                                    data-lucide="check"
                                                    className="w-3.5 h-3.5 text-fuchsia-300"
                                                />
                                                Typed APIs
                                            </li>
                                            <li className="flex items-center gap-2">
                                                <i
                                                    data-lucide="check"
                                                    className="w-3.5 h-3.5 text-fuchsia-300"
                                                />
                                                Preview envs
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                            <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 sm:p-8">
                                <h3 className="text-xl tracking-tight font-semibold">
                                    Engagement Model
                                </h3>
                                <ul className="mt-3 space-y-2 text-sm text-zinc-300">
                                    <li className="flex items-center gap-2">
                                        <i data-lucide="video" className="w-4 h-4 text-violet-300" />
                                        Weekly demos &amp; recorded updates
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <i data-lucide="slack" className="w-4 h-4 text-violet-300" />
                                        Dedicated Slack + Notion workspace
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <i
                                            data-lucide="git-branch"
                                            className="w-4 h-4 text-violet-300"
                                        />
                                        Source control from day one
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <i
                                            data-lucide="handshake"
                                            className="w-4 h-4 text-violet-300"
                                        />
                                        IP, repos, and infra transferred
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <i
                                            data-lucide="shield-check"
                                            className="w-4 h-4 text-violet-300"
                                        />
                                        30-day warranty window
                                    </li>
                                </ul>
                                <div className="mt-5 flex items-center gap-3">
                                    <a
                                        href="#contact"
                                        className="inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-medium border border-white/15 bg-white/5 hover:border-white/30 hover:bg-white/10 transition-all hover:-translate-y-0.5"
                                    >
                                        <i data-lucide="calendar" className="w-4 h-4 text-cyan-300" />
                                        Book intro call
                                    </a>
                                    <a
                                        href="mailto:hello@devanalog.com"
                                        className="inline-flex items-center gap-2 text-sm text-zinc-300 hover:text-white transition-colors"
                                    >
                                        <i data-lucide="mail" className="w-4 h-4" />
                                        hello@devanalog.com
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )

}

export default About