export default function Founder() {
  return (
    <section className="py-28 md:py-40">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-leaf">Founder</p>
            <h2 className="mt-4 font-display text-4xl font-extrabold leading-tight tracking-tight text-bark md:text-5xl">
              Built by{" "}
              <span className="text-leaf">Juan Quinteros</span>
            </h2>
          </div>

          <div className="md:col-span-6 md:col-start-7">
            <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-full bg-leaf text-2xl font-extrabold text-cream">
              JQ
            </div>

            <div className="space-y-4 text-base leading-relaxed text-bark-muted">
              <p>
                Software engineer with a decade of experience building developer tools and
                infrastructure. Previously built internal AI tooling at scale, including memory
                systems for production agents.
              </p>
              <p>
                Stenotype started as a personal tool — a memory layer for my own Claude Code
                workflows. When other developers started asking for it, I knew the problem was
                bigger than just me.
              </p>
              <p>
                I&apos;m building the product I wish existed. Every AI agent deserves memory,
                and no one should have to build it from scratch.
              </p>
            </div>

            <div className="mt-8 flex gap-4">
              <a href="#" className="rounded-full bg-cream-dark border border-sand px-4 py-2 text-sm font-medium text-bark-muted transition-colors hover:text-bark">GitHub</a>
              <a href="#" className="rounded-full bg-cream-dark border border-sand px-4 py-2 text-sm font-medium text-bark-muted transition-colors hover:text-bark">LinkedIn</a>
              <a href="#" className="rounded-full bg-cream-dark border border-sand px-4 py-2 text-sm font-medium text-bark-muted transition-colors hover:text-bark">Twitter</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
