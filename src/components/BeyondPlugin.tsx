export default function BeyondPlugin() {
  return (
    <section className="bg-cream-dark py-28 md:py-40">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-leaf">Platform</p>
          <h2 className="mt-4 font-display text-4xl font-extrabold leading-tight tracking-tight text-bark md:text-5xl">
            Beyond the <span className="text-leaf">plugin</span>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-bark-muted">
            Stenotype isn&apos;t just a Claude Code plugin. It&apos;s a memory platform that works across any AI agent framework.
          </p>
        </div>

        <div className="mt-16 grid gap-4 md:grid-cols-3">
          <ProductCard title="Managed Memory API" price="$29" period="/mo" description="REST API for any agent framework. Hosted infrastructure, zero ops." features={["RESTful API", "Managed infra", "99.9% uptime SLA", "Global edge"]} />
          <ProductCard title="Enterprise Platform" price="Custom" period="" description="Self-hosted or dedicated cloud. Full control, compliance ready." features={["Self-hosted option", "SSO & RBAC", "Audit logging", "Dedicated support"]} />
          <ProductCard title="Memory Analytics" price="$19" period="/mo" description="Understand what your agents remember and how memory improves performance." features={["Utilization metrics", "Retrieval accuracy", "Improvement tracking", "Exportable reports"]} />
        </div>
      </div>
    </section>
  );
}

function ProductCard({ title, price, period, description, features }: { title: string; price: string; period: string; description: string; features: string[] }) {
  return (
    <div className="flex flex-col rounded-2xl border border-sand bg-cream p-7">
      <p className="text-sm font-bold text-bark">{title}</p>
      <div className="mt-3 flex items-baseline gap-1">
        <span className="font-display text-3xl font-extrabold text-bark">{price}</span>
        {period && <span className="text-sm text-bark-muted">{period}</span>}
      </div>
      <p className="mt-3 text-sm leading-relaxed text-bark-muted">{description}</p>
      <ul className="mt-5 space-y-2">
        {features.map((f) => (
          <li key={f} className="flex items-center gap-2 text-sm text-bark-muted">
            <span className="text-leaf">+</span> {f}
          </li>
        ))}
      </ul>
    </div>
  );
}
