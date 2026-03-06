export default function BusinessModel() {
  return (
    <section className="bg-dark-section py-28 text-cream md:py-40">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cream/40">Revenue</p>
          <h2 className="mt-4 font-display text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
            The <span className="text-leaf-light">business model</span>
          </h2>
        </div>

        <div className="mt-16 grid gap-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-7">
            <div className="space-y-10">
              <RevenueStream label="Plugin subscriptions" description="Developer free tier drives adoption. Pro ($10/mo) captures power users. Land-and-expand." percentage={40} />
              <RevenueStream label="Managed API" description="Usage-based pricing for teams building custom agent integrations." percentage={35} />
              <RevenueStream label="Enterprise" description="Custom contracts for large-scale deployments. Self-hosted for regulated industries." percentage={25} />
            </div>
          </div>

          <div className="md:col-span-4 md:col-start-9">
            <div className="space-y-6 rounded-2xl bg-white/5 p-6">
              <Metric label="Target ARR (Year 1)" value="$500K" />
              <Metric label="Free → Paid conversion" value="8-12%" />
              <Metric label="Avg. revenue per user" value="$15/mo" />
              <Metric label="Gross margin" value="85%+" />
              <Metric label="Payback period" value="<3 mo" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function RevenueStream({ label, description, percentage }: { label: string; description: string; percentage: number }) {
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <h3 className="text-base font-bold text-cream/90">{label}</h3>
        <span className="font-mono text-sm text-leaf-light">{percentage}%</span>
      </div>
      <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/5">
        <div className="h-full rounded-full bg-leaf" style={{ width: `${percentage}%` }} />
      </div>
      <p className="mt-3 text-sm leading-relaxed text-cream/45">{description}</p>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-cream/35">{label}</p>
      <p className="mt-1 font-display text-xl font-extrabold text-cream">{value}</p>
    </div>
  );
}
