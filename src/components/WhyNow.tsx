export default function WhyNow() {
  return (
    <section className="py-28 md:py-40">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-leaf">Timing</p>
          <h2 className="mt-4 font-display text-4xl font-extrabold leading-tight tracking-tight text-bark md:text-5xl">
            Why <span className="text-leaf">now</span>
          </h2>
        </div>

        <div className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <Reason number="01" title="Agents are going mainstream" description="Claude Code, Devin, Cursor, Windsurf — AI agents are shipping in production. They all share the same limitation: no memory." />
          <Reason number="02" title="Context windows hit limits" description="Bigger windows help, but cost and latency scale linearly. The industry needs smarter persistent context." />
          <Reason number="03" title="Infrastructure is mature" description="Vector databases, embedding models, and agent frameworks are ready. The memory layer is the missing piece." />
          <Reason number="04" title="Dev tools win by ecosystem" description="Stenotype as a plugin captures developers where they work. The plugin is the wedge; the platform is the business." />
          <Reason number="05" title="First-mover advantage" description="There's no dominant 'memory layer' product. RAG and vector search companies aren't solving the full problem." />
          <Reason number="06" title="Costs are dropping" description="Embedding models are cheaper and faster. Storage costs approach zero. The economics finally work." />
        </div>
      </div>
    </section>
  );
}

function Reason({ number, title, description }: { number: string; title: string; description: string }) {
  return (
    <div className="rounded-xl border border-sand bg-cream-dark p-6">
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-leaf-pale text-xs font-bold text-leaf">{number}</span>
      <h3 className="mt-3 text-base font-bold text-bark">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-bark-muted">{description}</p>
    </div>
  );
}
