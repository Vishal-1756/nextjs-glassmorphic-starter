import React from "react";

const MVPspirit = () => {
    return (
        <>
            <section id="sprint" className="relative py-14 sm:py-20">
                <div className="absolute inset-0 -z-10">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="h-40 rounded-3xl bg-gradient-to-r from-cyan-500/10 via-fuchsia-500/10 to-violet-500/10 blur-3xl motion-safe:animate-pulse" />
                    </div>
                </div>
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex items-end justify-between gap-4">
                        <div>
                            <h2 className="text-3xl sm:text-4xl tracking-tight font-semibold text-white">
                                6-Week MVP Sprint
                            </h2>
                            <p className="mt-2 text-zinc-300 max-w-2xl">
                                A clear, timeboxed path from zero to production. Floating glass
                                panels outline each weekly milestone.
                            </p>
                        </div>
                        <a
                            href="#contact"
                            className="hidden sm:inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-medium border border-white/15 bg-white/5 hover:border-white/30 hover:bg-white/10 transition-all hover:-translate-y-0.5"
                        >
                            <i data-lucide="calendar" className="w-4 h-4 text-fuchsia-300" />
                            Secure a slot
                        </a>
                    </div>
                    {/* Timeline grid */}
                    <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {/* Week 1 */}
                        <div className="group relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-5 hover:-translate-y-0.5 hover:bg-white/10 hover:border-white/20 transition-all">
                            <div className="flex items-center justify-between">
                                <span className="text-xs text-zinc-400">Week 1</span>
                                <i data-lucide="radar" className="w-4 h-4 text-cyan-300" />
                            </div>
                            <h3 className="mt-2 font-medium tracking-tight">
                                Discovery &amp; Scope
                            </h3>
                            <ul className="mt-3 space-y-2 text-sm text-zinc-300">
                                <li className="flex items-center gap-2">
                                    <i data-lucide="check" className="w-4 h-4 text-cyan-300" />
                                    Problem framing
                                </li>
                                <li className="flex items-center gap-2">
                                    <i data-lucide="check" className="w-4 h-4 text-cyan-300" />
                                    Requirements slicing
                                </li>
                            </ul>
                            <div className="absolute inset-0 rounded-2xl pointer-events-none ring-1 ring-white/5" />
                        </div>
                        {/* Week 2 */}
                        <div className="group relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-5 hover:-translate-y-0.5 hover:bg-white/10 hover:border-white/20 transition-all">
                            <div className="flex items-center justify-between">
                                <span className="text-xs text-zinc-400">Week 2</span>
                                <i data-lucide="layout" className="w-4 h-4 text-fuchsia-300" />
                            </div>
                            <h3 className="mt-2 font-medium tracking-tight">
                                Product Architecture
                            </h3>
                            <ul className="mt-3 space-y-2 text-sm text-zinc-300">
                                <li className="flex items-center gap-2">
                                    <i data-lucide="check" className="w-4 h-4 text-fuchsia-300" />
                                    System design
                                </li>
                                <li className="flex items-center gap-2">
                                    <i data-lucide="check" className="w-4 h-4 text-fuchsia-300" />
                                    Data modeling
                                </li>
                            </ul>
                            <div className="absolute inset-0 rounded-2xl pointer-events-none ring-1 ring-white/5" />
                        </div>
                        {/* Week 3 */}
                        <div className="group relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-5 hover:-translate-y-0.5 hover:bg-white/10 hover-white/20 transition-all">
                            <div className="flex items-center justify-between">
                                <span className="text-xs text-zinc-400">Week 3</span>
                                <i
                                    data-lucide="monitor-smartphone"
                                    className="w-4 h-4 text-violet-300"
                                />
                            </div>
                            <h3 className="mt-2 font-medium tracking-tight">
                                Design System &amp; Flows
                            </h3>
                            <ul className="mt-3 space-y-2 text-sm text-zinc-300">
                                <li className="flex items-center gap-2">
                                    <i data-lucide="check" className="w-4 h-4 text-violet-300" />
                                    Hi-fi prototypes
                                </li>
                                <li className="flex items-center gap-2">
                                    <i data-lucide="check" className="w-4 h-4 text-violet-300" />
                                    Edge cases mapped
                                </li>
                            </ul>
                            <div className="absolute inset-0 rounded-2xl pointer-events-none ring-1 ring-white/5" />
                        </div>
                        {/* Week 4 */}
                        <div className="group relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-5 hover:-translate-y-0.5 hover:bg-white/10 hover:border-white/20 transition-all">
                            <div className="flex items-center justify-between">
                                <span className="text-xs text-zinc-400">Week 4</span>
                                <i data-lucide="server" className="w-4 h-4 text-cyan-300" />
                            </div>
                            <h3 className="mt-2 font-medium tracking-tight">
                                APIs &amp; Data
                            </h3>
                            <ul className="mt-3 space-y-2 text-sm text-zinc-300">
                                <li className="flex items-center gap-2">
                                    <i data-lucide="check" className="w-4 h-4 text-cyan-300" />
                                    Core endpoints
                                </li>
                                <li className="flex items-center gap-2">
                                    <i data-lucide="check" className="w-4 h-4 text-cyan-300" />
                                    Instrumentation
                                </li>
                            </ul>
                            <div className="absolute inset-0 rounded-2xl pointer-events-none ring-1 ring-white/5" />
                        </div>
                        {/* Week 5 */}
                        <div className="group relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-5 hover:-translate-y-0.5 hover:bg-white/10 hover:border-white/20 transition-all">
                            <div className="flex items-center justify-between">
                                <span className="text-xs text-zinc-400">Week 5</span>
                                <i data-lucide="box" className="w-4 h-4 text-fuchsia-300" />
                            </div>
                            <h3 className="mt-2 font-medium tracking-tight">
                                Feature Completion
                            </h3>
                            <ul className="mt-3 space-y-2 text-sm text-zinc-300">
                                <li className="flex items-center gap-2">
                                    <i data-lucide="check" className="w-4 h-4 text-fuchsia-300" />
                                    UAT &amp; QA
                                </li>
                                <li className="flex items-center gap-2">
                                    <i data-lucide="check" className="w-4 h-4 text-fuchsia-300" />
                                    Docs
                                </li>
                            </ul>
                            <div className="absolute inset-0 rounded-2xl pointer-events-none ring-1 ring-white/5" />
                        </div>
                        {/* Week 6 */}
                        <div className="group relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-5 hover:-translate-y-0.5 hover:bg-white/10 hover:border-white/20 transition-all">
                            <div className="flex items-center justify-between">
                                <span className="text-xs text-zinc-400">Week 6</span>
                                <i
                                    data-lucide="cloud-upload"
                                    className="w-4 h-4 text-violet-300"
                                />
                            </div>
                            <h3 className="mt-2 font-medium tracking-tight">
                                Launch &amp; Handoff
                            </h3>
                            <ul className="mt-3 space-y-2 text-sm text-zinc-300">
                                <li className="flex items-center gap-2">
                                    <i data-lucide="check" className="w-4 h-4 text-violet-300" />
                                    Production deploy
                                </li>
                                <li className="flex items-center gap-2">
                                    <i data-lucide="check" className="w-4 h-4 text-violet-300" />
                                    Playbooks
                                </li>
                            </ul>
                            <div className="absolute inset-0 rounded-2xl pointer-events-none ring-1 ring-white/5" />
                        </div>
                    </div>
                    {/* Pricing */}
                    <div className="mt-12">
                        <div className="flex items-center justify-between">
                            <h3 className="text-2xl tracking-tight font-semibold">
                                Transparent Pricing
                            </h3>
                        </div>
                        <div className="mt-6 grid md:grid-cols-2 gap-4">
                            {/* Base Sprint */}
                            <div className="relative rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 sm:p-8 hover:border-white/20 hover:bg-white/10 transition-all hover:-translate-y-0.5">
                                <div className="flex items-start justify-between">
                                    <div>
                                        <h4 className="text-xl tracking-tight font-semibold">
                                            MVP Sprint
                                        </h4>
                                        <p className="mt-1 text-sm text-zinc-400">
                                            6 weeks, cross-functional squad
                                        </p>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-3xl font-semibold tracking-tight">
                                            $29k
                                        </div>
                                        <div className="text-xs text-zinc-400">all-in</div>
                                    </div>
                                </div>
                                <ul className="mt-5 space-y-2 text-sm text-zinc-300">
                                    <li className="flex items-center gap-2">
                                        <i
                                            data-lucide="shield-check"
                                            className="w-4 h-4 text-cyan-300"
                                        />
                                        Design + API + Frontend
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <i
                                            data-lucide="git-branch"
                                            className="w-4 h-4 text-cyan-300"
                                        />
                                        CI/CD &amp; monitoring
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <i
                                            data-lucide="file-text"
                                            className="w-4 h-4 text-cyan-300"
                                        />
                                        Docs &amp; handoff
                                    </li>
                                </ul>
                                <div className="mt-6 flex gap-3">
                                    <a
                                        href="#contact"
                                        className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium bg-white text-black hover:bg-zinc-100 transition-all hover:-translate-y-0.5"
                                    >
                                        <i data-lucide="sparkles" className="w-4 h-4" />
                                        Get Started
                                    </a>
                                    <a
                                        href="#contact"
                                        className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium border border-white/15 bg-white/5 hover:border-white/30 hover:bg-white/10 transition-all hover:-translate-y-0.5"
                                    >
                                        <i data-lucide="message-square" className="w-4 h-4" />
                                        Ask a Question
                                    </a>
                                </div>
                                <div className="absolute inset-0 rounded-3xl pointer-events-none ring-1 ring-white/5" />
                            </div>
                            {/* Sprint + Growth */}
                            <div className="relative rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 via-white/10 to-white/5 backdrop-blur-xl p-6 sm:p-8 hover:border-white/20 transition-all hover:-translate-y-0.5">
                                <div className="flex items-start justify-between">
                                    <div>
                                        <h4 className="text-xl tracking-tight font-semibold">
                                            MVP + Growth
                                        </h4>
                                        <p className="mt-1 text-sm text-zinc-400">
                                            Post-launch iteration (4 weeks)
                                        </p>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-3xl font-semibold tracking-tight">
                                            $44k
                                        </div>
                                        <div className="text-xs text-zinc-400">bundle</div>
                                    </div>
                                </div>
                                <ul className="mt-5 space-y-2 text-sm text-zinc-300">
                                    <li className="flex items-center gap-2">
                                        <i
                                            data-lucide="line-chart"
                                            className="w-4 h-4 text-fuchsia-300"
                                        />
                                        Metrics-led roadmap
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <i
                                            data-lucide="users"
                                            className="w-4 h-4 text-fuchsia-300"
                                        />
                                        Onboarding &amp; retention
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <i data-lucide="bot" className="w-4 h-4 text-fuchsia-300" />
                                        Ops &amp; automation
                                    </li>
                                </ul>
                                <div className="mt-6">
                                    <a
                                        href="#contact"
                                        className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium bg-gradient-to-r from-cyan-400 via-fuchsia-400 to-violet-400 text-black hover:from-cyan-300 hover:via-fuchsia-300 hover:to-violet-300 transition-all hover:-translate-y-0.5"
                                    >
                                        <i data-lucide="rocket" className="w-4 h-4" />
                                        Reserve Bundle
                                    </a>
                                </div>
                                <div className="absolute inset-0 rounded-3xl pointer-events-none ring-1 ring-white/5" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            
        </>
    );
};

export default MVPspirit;
