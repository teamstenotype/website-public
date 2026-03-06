export default function Problem() {
  return (
    <section className="bg-dark-section py-28 text-cream md:py-40">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cream/40">
              The problem
            </p>
            <h2 className="mt-4 font-display text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
              AI agents have{" "}
              <span className="text-terra-light">amnesia</span>
            </h2>
            {/* Small Steno looking confused */}
            <div className="mt-8 hidden md:block">
{/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/steno-avatar-transparent.png"
                alt="Steno is concerned"
                width={120}
                height={120}
                className="opacity-60 grayscale"
              />
            </div>
          </div>

          <div className="md:col-span-6 md:col-start-7">
            <div className="space-y-8">
              <ProblemPoint
                number="01"
                title="Every session starts from zero"
                description="Agents lose all context between conversations. Users repeat themselves endlessly. The agent never learns."
              />
              <ProblemPoint
                number="02"
                title="Context windows are a bandaid"
                description="Cramming everything into a prompt doesn't scale. Costs explode, latency spikes, and relevance drops."
              />
              <ProblemPoint
                number="03"
                title="RAG alone isn't memory"
                description="Vector search finds similar text, not meaningful context. It has no sense of time, importance, or relationships."
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProblemPoint({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-xl bg-white/5 p-6">
      <span className="font-mono text-xs text-terra-light">{number}</span>
      <h3 className="mt-2 text-lg font-bold text-cream/90">{title}</h3>
      <p className="mt-2 text-base leading-relaxed text-cream/50">{description}</p>
    </div>
  );
}
