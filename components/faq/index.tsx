import React from 'react'

const FAQ = () => {
    return (
        <>
            {/* FAQs */}
            <section id="faqs" className="py-14 sm:py-20">
                <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h2 className="text-3xl sm:text-4xl tracking-tight font-semibold">
                            FAQs
                        </h2>
                        <p className="mt-2 text-zinc-300">
                            Straight answers about scope, speed, and handoff.
                        </p>
                    </div>
                    <div className="mt-8 space-y-3">
                        <details className="group rounded-2xl border border-white/10 bg-white/5 p-4 open:bg-white/10 transition-colors">
                            <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                                <div className="text-sm font-medium">
                                    What’s included in the sprint?
                                </div>
                                <i
                                    data-lucide="plus"
                                    className="w-4 h-4 shrink-0 transition-transform group-open:rotate-45"
                                />
                            </summary>
                            <p className="mt-3 text-sm text-zinc-300">
                                Product discovery, design system, front-end, APIs, data modeling,
                                CI/CD, observability, docs, and production deploy. Nice-to-haves are
                                prioritized into stretch goals.
                            </p>
                        </details>
                        <details className="group rounded-2xl border border-white/10 bg-white/5 p-4 open:bg-white/10 transition-colors">
                            <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                                <div className="text-sm font-medium">How do we collaborate?</div>
                                <i
                                    data-lucide="plus"
                                    className="w-4 h-4 shrink-0 transition-transform group-open:rotate-45"
                                />
                            </summary>
                            <p className="mt-3 text-sm text-zinc-300">
                                Weekly demos, a shared Slack channel, and transparent roadmaps in
                                Notion. You’ll have a single point of contact and see progress in
                                real time.
                            </p>
                        </details>
                        <details className="group rounded-2xl border border-white/10 bg-white/5 p-4 open:bg-white/10 transition-colors">
                            <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                                <div className="text-sm font-medium">Who owns the IP?</div>
                                <i
                                    data-lucide="plus"
                                    className="w-4 h-4 shrink-0 transition-transform group-open:rotate-45"
                                />
                            </summary>
                            <p className="mt-3 text-sm text-zinc-300">
                                You do—repositories, infra, domains, and accounts are transferred
                                during handoff with a clean bill of materials and playbooks.
                            </p>
                        </details>
                        <details className="group rounded-2xl border border-white/10 bg-white/5 p-4 open:bg-white/10 transition-colors">
                            <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                                <div className="text-sm font-medium">Payment terms?</div>
                                <i
                                    data-lucide="plus"
                                    className="w-4 h-4 shrink-0 transition-transform group-open:rotate-45"
                                />
                            </summary>
                            <p className="mt-3 text-sm text-zinc-300">
                                50% to reserve, 25% mid-sprint, 25% on delivery. No surprises, no
                                change orders—scope is managed via sprint slicing.
                            </p>
                        </details>
                    </div>
                </div>
            </section>
        </>

    )
}

export default FAQ