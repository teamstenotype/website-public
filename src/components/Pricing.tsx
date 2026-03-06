export default function Pricing() {
  return (
    <section id="pricing" className="py-28 md:py-40">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-leaf">
            Pricing
          </p>
          <h2 className="mt-4 font-display text-4xl font-extrabold leading-tight tracking-tight text-bark md:text-5xl">
            Free to start,{" "}
            <span className="text-leaf">pay when ready</span>
          </h2>
        </div>

        <div className="mt-16 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-sand bg-cream-dark p-8 md:p-10">
            <p className="text-sm font-bold uppercase tracking-[0.15em] text-bark-muted">Developer</p>
            <div className="mt-4 flex items-baseline gap-2">
              <span className="font-display text-5xl font-extrabold text-bark">$0</span>
              <span className="text-sm text-bark-muted">forever</span>
            </div>
            <p className="mt-5 text-base leading-relaxed text-bark-muted">
              Everything you need to add memory to a single agent. No credit card required.
            </p>
            <ul className="mt-8 space-y-3">
              <Feature text="1 agent" />
              <Feature text="1,000 memories" />
              <Feature text="Basic retrieval" />
              <Feature text="Community support" />
              <Feature text="Claude Code plugin" />
            </ul>
            <a href="#" className="mt-10 inline-flex w-full items-center justify-center rounded-full border border-sand py-3.5 text-sm font-semibold text-bark transition-all hover:border-bark-muted hover:bg-cream">
              Get started free
            </a>
          </div>

          <div className="rounded-2xl bg-dark-section p-8 text-cream md:p-10">
            <div className="flex items-center justify-between">
              <p className="text-sm font-bold uppercase tracking-[0.15em] text-cream/40">Developer Pro</p>
              <span className="rounded-full bg-leaf/20 px-3 py-1 text-xs font-semibold text-leaf-light">Popular</span>
            </div>
            <div className="mt-4 flex items-baseline gap-2">
              <span className="font-display text-5xl font-extrabold text-cream">$10</span>
              <span className="text-sm text-cream/40">/ month</span>
            </div>
            <p className="mt-5 text-base leading-relaxed text-cream/55">
              For agents that need serious memory. Higher limits, advanced features, priority support.
            </p>
            <ul className="mt-8 space-y-3">
              <Feature text="Unlimited agents" dark />
              <Feature text="100,000 memories" dark />
              <Feature text="Hybrid retrieval" dark />
              <Feature text="Priority support" dark />
              <Feature text="API access" dark />
              <Feature text="Memory analytics" dark />
              <Feature text="Custom memory types" dark />
            </ul>
            <a href="#" className="mt-10 inline-flex w-full items-center justify-center rounded-full bg-leaf py-3.5 text-sm font-semibold text-cream transition-all hover:bg-leaf-light">
              Start Pro trial
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Feature({ text, dark }: { text: string; dark?: boolean }) {
  return (
    <li className="flex items-center gap-3">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className={dark ? "text-leaf-light" : "text-leaf"}>
        <path d="M3.5 8.5l3 3 6-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className={`text-sm ${dark ? "text-cream/65" : "text-bark-muted"}`}>{text}</span>
    </li>
  );
}
