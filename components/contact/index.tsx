import React from 'react'

const Contact = () => {
    return (
        <>
            {/* Contact */}
            <section id="contact" className="relative py-14 sm:py-20">
                <div className="absolute inset-0 -z-10">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="h-32 rounded-3xl bg-gradient-to-r from-cyan-500/10 via-fuchsia-500/10 to-violet-500/10 blur-3xl motion-safe:animate-pulse" />
                    </div>
                </div>
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-8 items-start">
                        <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 sm:p-8">
                            <h2 className="text-2xl tracking-tight font-semibold">
                                Tell us about your MVP
                            </h2>
                            <p className="mt-2 text-sm text-zinc-300">
                                Share context and goals—we’ll reply within 24 hours.
                            </p>
                            <form
                                action="#"
                                method="post"
                                className="mt-6 space-y-4"
                                aria-label="Contact form"
                            >
                                <div className="grid sm:grid-cols-2 gap-4">
                                    <div>
                                        <label
                                            htmlFor="name"
                                            className="block text-xs text-zinc-400 mb-1"
                                        >
                                            Name
                                        </label>
                                        <input
                                            id="name"
                                            name="name"
                                            type="text"
                                            required={true}
                                            className="w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-sm outline-none ring-0 placeholder:text-zinc-500 focus:border-white/20 focus:bg-black/20"
                                            placeholder="Alex Founder"
                                        />
                                    </div>
                                    <div>
                                        <label
                                            htmlFor="email"
                                            className="block text-xs text-zinc-400 mb-1"
                                        >
                                            Email
                                        </label>
                                        <input
                                            id="email"
                                            name="email"
                                            type="email"
                                            required={true}
                                            className="w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-sm outline-none ring-0 placeholder:text-zinc-500 focus:border-white/20 focus:bg-black/20"
                                            placeholder="alex@company.com"
                                        />
                                    </div>
                                </div>
                                <div className="grid sm:grid-cols-2 gap-4">
                                    <div>
                                        <label
                                            htmlFor="company"
                                            className="block text-xs text-zinc-400 mb-1"
                                        >
                                            Company
                                        </label>
                                        <input
                                            id="company"
                                            name="company"
                                            type="text"
                                            className="w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-sm outline-none ring-0 placeholder:text-zinc-500 focus:border-white/20 focus:bg-black/20"
                                            placeholder="Company Inc."
                                        />
                                    </div>
                                    <div>
                                        <label
                                            htmlFor="timeline"
                                            className="block text-xs text-zinc-400 mb-1"
                                        >
                                            Timeline
                                        </label>
                                        <select
                                            id="timeline"
                                            name="timeline"
                                            className="w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-sm outline-none focus:border-white/20 focus:bg-black/20"
                                        >
                                            <option>ASAP</option>
                                            <option>2–4 weeks</option>
                                            <option>1–2 months</option>
                                            <option>Exploring</option>
                                        </select>
                                    </div>
                                </div>
                                <div>
                                    <label
                                        htmlFor="message"
                                        className="block text-xs text-zinc-400 mb-1"
                                    >
                                        What are you building?
                                    </label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        rows={5}
                                        required={true}
                                        className="w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-sm outline-none ring-0 placeholder:text-zinc-500 focus:border-white/20 focus:bg-black/20"
                                        placeholder="Briefly describe the problem, users, and success criteria..."
                                        defaultValue={""}
                                    />
                                </div>
                                <div className="flex flex-wrap items-center gap-3">
                                    <button
                                        type="submit"
                                        className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium text-black bg-gradient-to-r from-cyan-400 via-fuchsia-400 to-violet-400 hover:from-cyan-300 hover:via-fuchsia-300 hover:to-violet-300 transition-all hover:-translate-y-0.5"
                                    >
                                        <i data-lucide="send" className="w-4 h-4" />
                                        Send message
                                    </button>
                                    <a
                                        href="https://cal.com/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium border border-white/15 bg-white/5 hover:border-white/30 hover:bg-white/10 transition-all hover:-translate-y-0.5"
                                    >
                                        <i data-lucide="calendar" className="w-4 h-4 text-cyan-300" />
                                        Book a call instead
                                    </a>
                                </div>
                                <p className="text-xs text-zinc-400">
                                    By submitting, you agree to our
                                    <a
                                        href="#"
                                        className="underline decoration-dotted hover:text-zinc-200"
                                    >
                                        privacy policy
                                    </a>
                                    .
                                </p>
                            </form>
                        </div>
                        {/* Sidebar: Availability + Direct contact */}
                        <aside className="space-y-6">
                            <div className="relative rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 sm:p-8">
                                <div className="flex items-start justify-between">
                                    <h3 className="text-xl tracking-tight font-semibold">
                                        Availability &amp; Start Dates
                                    </h3>
                                    <span className="inline-flex items-center gap-1 rounded-full bg-fuchsia-500/10 text-fuchsia-300 border border-fuchsia-400/20 px-2.5 py-1 text-xs">
                                        <i data-lucide="zap" className="w-3.5 h-3.5" />1 slot left
                                    </span>
                                </div>
                                <ul className="mt-4 space-y-3 text-sm text-zinc-300">
                                    <li className="flex items-center gap-2">
                                        <i
                                            data-lucide="calendar-clock"
                                            className="w-4 h-4 text-cyan-300"
                                        />
                                        Earliest start:
                                        <span className="font-medium text-white ml-1">Jan 22</span>
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <i
                                            data-lucide="calendar-days"
                                            className="w-4 h-4 text-violet-300"
                                        />
                                        Next window:
                                        <span className="font-medium text-white ml-1">Feb 10</span>
                                    </li>
                                </ul>
                                <div className="mt-5">
                                    <div className="flex items-center justify-between text-xs text-zinc-400">
                                        <span>Capacity</span>
                                        <span>70%</span>
                                    </div>
                                    <div className="mt-2 h-2 w-full rounded-full bg-white/10 overflow-hidden">
                                        <div className="h-full w-[70%] rounded-full bg-gradient-to-r from-cyan-400 via-fuchsia-400 to-violet-400" />
                                    </div>
                                </div>
                                <div className="mt-6">
                                    <a
                                        href="#contact"
                                        className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium bg-white text-black hover:bg-zinc-100 transition-all hover:-translate-y-0.5"
                                    >
                                        <i data-lucide="flag" className="w-4 h-4" />
                                        Reserve a sprint
                                    </a>
                                </div>
                                <div className="absolute inset-0 rounded-3xl pointer-events-none ring-1 ring-white/5" />
                            </div>
                            <div className="relative rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 sm:p-8">
                                <h3 className="text-xl tracking-tight font-semibold">
                                    Reach us directly
                                </h3>
                                <div className="mt-4 grid sm:grid-cols-2 gap-3">
                                    <a
                                        href="mailto:hello@devanalog.com"
                                        className="group flex items-center gap-3 rounded-xl border border-white/10 bg-black/20 px-3 py-3 hover:bg-black/10 hover:border-white/20 transition-all"
                                    >
                                        <div className="h-9 w-9 grid place-items-center rounded-lg bg-white/5 border border-white/10">
                                            <i data-lucide="mail" className="w-4.5 h-4.5 text-cyan-300" />
                                        </div>
                                        <div>
                                            <div className="text-sm font-medium">Email</div>
                                            <div className="text-xs text-zinc-400 group-hover:text-zinc-300 transition-colors">
                                                hello@devanalog.com
                                            </div>
                                        </div>
                                    </a>
                                    <a
                                        href="https://cal.com/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group flex items-center gap-3 rounded-xl border border-white/10 bg-black/20 px-3 py-3 hover:bg-black/10 hover:border-white/20 transition-all"
                                    >
                                        <div className="h-9 w-9 grid place-items-center rounded-lg bg-white/5 border border-white/10">
                                            <i
                                                data-lucide="calendar-plus"
                                                className="w-4.5 h-4.5 text-fuchsia-300"
                                            />
                                        </div>
                                        <div>
                                            <div className="text-sm font-medium">Schedule</div>
                                            <div className="text-xs text-zinc-400 group-hover:text-zinc-300 transition-colors">
                                                Book a 20-min intro
                                            </div>
                                        </div>
                                    </a>
                                    <a
                                        href="#"
                                        className="group flex items-center gap-3 rounded-xl border border-white/10 bg-black/20 px-3 py-3 hover:bg-black/10 hover:border-white/20 transition-all"
                                    >
                                        <div className="h-9 w-9 grid place-items-center rounded-lg bg-white/5 border border-white/10">
                                            <i
                                                data-lucide="file-text"
                                                className="w-4.5 h-4.5 text-violet-300"
                                            />
                                        </div>
                                        <div>
                                            <div className="text-sm font-medium">Deck</div>
                                            <div className="text-xs text-zinc-400 group-hover:text-zinc-300 transition-colors">
                                                Download overview (PDF)
                                            </div>
                                        </div>
                                    </a>
                                    <a
                                        href="#"
                                        className="group flex items-center gap-3 rounded-xl border border-white/10 bg-black/20 px-3 py-3 hover:bg-black/10 hover:border-white/20 transition-all"
                                    >
                                        <div className="h-9 w-9 grid place-items-center rounded-lg bg-white/5 border border-white/10">
                                            <i
                                                data-lucide="github"
                                                className="w-4.5 h-4.5 text-zinc-300"
                                            />
                                        </div>
                                        <div>
                                            <div className="text-sm font-medium">GitHub</div>
                                            <div className="text-xs text-zinc-400 group-hover:text-zinc-300 transition-colors">
                                                Starter repos &amp; examples
                                            </div>
                                        </div>
                                    </a>
                                </div>
                                <div className="absolute inset-0 rounded-3xl pointer-events-none ring-1 ring-white/5" />
                            </div>
                        </aside>
                    </div>
                </div>
            </section>
        </>

    )
}

export default Contact