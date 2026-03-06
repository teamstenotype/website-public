export default function ProvenTech() {
  return (
    <section id="proven-tech" className="bg-cream-dark py-28 md:py-40">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid items-center gap-8 md:grid-cols-12">
          <div className="md:col-span-8">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-leaf">Technology</p>
            <h2 className="mt-4 font-display text-4xl font-extrabold leading-tight tracking-tight text-bark md:text-5xl">
              Built on <span className="text-leaf">proven tech</span>
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-bark-muted">
              No experimental research. Every component uses battle-tested technology, composed into something new.
            </p>
          </div>
          <div className="hidden justify-center md:col-span-4 md:flex">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/steno-tools-transparent.png"
              alt="Steno the builder"
              width={180}
              height={180}
              className="drop-shadow-lg"
            />
          </div>
        </div>

        <div className="mt-16 grid gap-4 md:grid-cols-2">
          <TechBlock title="Embedding & Retrieval" items={["OpenAI / Voyage AI embeddings", "HNSW approximate nearest neighbor", "Hybrid BM25 + vector search", "Cross-encoder reranking"]} />
          <TechBlock title="Storage & Infrastructure" items={["PostgreSQL + pgvector", "Edge-deployed via Cloudflare Workers", "Supabase for managed Postgres", "Redis for hot-tier caching"]} />
          <TechBlock title="Extraction & NLP" items={["LLM-powered structured extraction", "Named entity recognition", "Coreference resolution", "Temporal reasoning"]} />
          <TechBlock title="Agent Integration" items={["Claude Code MCP plugin", "Python SDK", "REST API", "LangChain / CrewAI adapters"]} />
        </div>
      </div>
    </section>
  );
}

function TechBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-2xl border border-sand bg-cream p-7">
      <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-bark">{title}</h3>
      <ul className="mt-5 space-y-3">
        {items.map((item) => (
          <li key={item} className="flex items-center gap-3 text-sm text-bark-muted">
            <span className="text-leaf">+</span> {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
