import React from 'react'

const Projects = () => {
    return (
        <>
            <>
                {/* Featured Projects */}
                <section id="projects" className="py-14 sm:py-20">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="flex items-end justify-between">
                            <div>
                                <h2 className="text-3xl sm:text-4xl tracking-tight font-semibold">
                                    Featured Projects
                                </h2>
                                <p className="mt-2 text-zinc-300">
                                    MVPs with traction, built to evolve.
                                </p>
                            </div>
                            <a
                                href="#contact"
                                className="hidden sm:inline-flex items-center gap-2 text-sm text-zinc-300 hover:text-white transition-colors"
                            >
                                <i data-lucide="external-link" className="w-4 h-4" />
                                Request full case studies
                            </a>
                        </div>
                        <div className="mt-8 grid md:grid-cols-3 gap-4">
                            {/* Project Card */}
                            <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl transition-transform duration-300 hover:-translate-y-1">
                                <img
                                    src="https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=2000&auto=format&fit=crop"
                                    alt="Analytics dashboard"
                                    className="h-56 w-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                                <div className="absolute inset-x-0 bottom-0 p-5">
                                    <div className="flex items-center gap-2">
                                        <span className="inline-flex items-center gap-1.5 text-xs text-zinc-300">
                                            <i
                                                data-lucide="activity"
                                                className="w-3.5 h-3.5 text-cyan-300"
                                            />
                                            SaaS Analytics
                                        </span>
                                    </div>
                                    <div className="mt-2 font-medium tracking-tight text-white">
                                        Revenue Intelligence MVP
                                    </div>
                                    <p className="mt-1 text-xs text-zinc-300">
                                        From Figma to production in 5.5 weeks.
                                    </p>
                                </div>
                                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <div className="absolute bottom-4 right-4 rounded-xl border border-white/10 bg-white/10 px-3 py-1.5 text-xs backdrop-blur-xl">
                                        Multi-tenant • CI/CD • 99.95%
                                    </div>
                                </div>
                            </div>
                            <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl transition-transform duration-300 hover:-translate-y-1">
                                <img
                                    src="https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=2000&auto=format&fit=crop"
                                    alt="Team collaboration"
                                    className="h-56 w-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                                <div className="absolute inset-x-0 bottom-0 p-5">
                                    <div className="flex items-center gap-2">
                                        <span className="inline-flex items-center gap-1.5 text-xs text-zinc-300">
                                            <i
                                                data-lucide="message-square"
                                                className="w-3.5 h-3.5 text-fuchsia-300"
                                            />
                                            Collaboration
                                        </span>
                                    </div>
                                    <div className="mt-2 font-medium tracking-tight text-white">
                                        Async Standups Platform
                                    </div>
                                    <p className="mt-1 text-xs text-zinc-300">
                                        Launch-ready with SSO and audit logs.
                                    </p>
                                </div>
                                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <div className="absolute bottom-4 right-4 rounded-xl border border-white/10 bg-white/10 px-3 py-1.5 text-xs backdrop-blur-xl">
                                        SSO • Audit • Webhooks
                                    </div>
                                </div>
                            </div>
                            <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl transition-transform duration-300 hover:-translate-y-1">
                                <img
                                    src="https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2000&auto=format&fit=crop"
                                    alt="Fintech app"
                                    className="h-56 w-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                                <div className="absolute inset-x-0 bottom-0 p-5">
                                    <div className="flex items-center gap-2">
                                        <span className="inline-flex items-center gap-1.5 text-xs text-zinc-300">
                                            <i
                                                data-lucide="credit-card"
                                                className="w-3.5 h-3.5 text-violet-300"
                                            />
                                            Fintech
                                        </span>
                                    </div>
                                    <div className="mt-2 font-medium tracking-tight text-white">
                                        Micro-Payments Gateway
                                    </div>
                                    <p className="mt-1 text-xs text-zinc-300">
                                        PCI-friendly flows and observability.
                                    </p>
                                </div>
                                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <div className="absolute bottom-4 right-4 rounded-xl border border-white/10 bg-white/10 px-3 py-1.5 text-xs backdrop-blur-xl">
                                        PCI • Telemetry • Alerts
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/* Testimonials */}
                        <div className="mt-10">
                            <div className="flex items-center gap-2">
                                <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
                                <div className="text-xs text-zinc-400">What founders say</div>
                                <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
                            </div>
                            <div className="mt-6 grid md:grid-cols-3 gap-4">
                                <div className="relative rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-5 hover:translate-y-[-2px] transition-transform">
                                    <div className="flex items-center gap-3">
                                        <img
                                            src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=500&auto=format&fit=crop"
                                            className="h-10 w-10 rounded-full object-cover"
                                            alt="Founder headshot"
                                        />
                                        <div>
                                            <div className="text-sm font-medium tracking-tight">
                                                Mara V.
                                            </div>
                                            <div className="text-xs text-zinc-400">CEO, Unify Labs</div>
                                        </div>
                                    </div>
                                    <p className="mt-3 text-sm text-zinc-300">
                                        They shipped exactly what our users needed, not a pixel more. We
                                        closed our seed two weeks after launch.
                                    </p>
                                </div>
                                <div className="relative rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-5 hover:translate-y-[-2px] transition-transform">
                                    <div className="flex items-center gap-3">
                                        <img
                                            src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=500&auto=format&fit=crop"
                                            className="h-10 w-10 rounded-full object-cover"
                                            alt="Founder headshot"
                                        />
                                        <div>
                                            <div className="text-sm font-medium tracking-tight">
                                                Ethan K.
                                            </div>
                                            <div className="text-xs text-zinc-400">Founder, LoopOps</div>
                                        </div>
                                    </div>
                                    <p className="mt-3 text-sm text-zinc-300">
                                        Quality, speed, and comms were top-tier. Infra and DX choices
                                        scale with us today.
                                    </p>
                                </div>
                                <div className="relative rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-5 hover:translate-y-[-2px] transition-transform">
                                    <div className="flex items-center gap-3">
                                        <img
                                            src="https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?q=80&w=500&auto=format&fit=crop"
                                            className="h-10 w-10 rounded-full object-cover"
                                            alt="Founder headshot"
                                        />
                                        <div>
                                            <div className="text-sm font-medium tracking-tight">
                                                Priya N.
                                            </div>
                                            <div className="text-xs text-zinc-400">CTO, FlowFi</div>
                                        </div>
                                    </div>
                                    <p className="mt-3 text-sm text-zinc-300">
                                        A flawless handoff—playbooks, dashboards, and a clean codebase.
                                        Exactly what we needed.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </>

        </>
    )
}

export default Projects