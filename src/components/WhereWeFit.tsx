export default function WhereWeFit() {
  return (
    <section className="py-28 md:py-40">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-leaf">Market</p>
          <h2 className="mt-4 font-display text-4xl font-extrabold leading-tight tracking-tight text-bark md:text-5xl">
            Where we fit
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-bark-muted">
            The AI agent stack is missing a critical layer. Everyone builds context windows and RAG. Nobody builds actual memory.
          </p>
        </div>

        <div className="mt-16 overflow-x-auto rounded-2xl border border-sand">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-sand bg-cream-dark">
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-[0.15em] text-bark-muted">Category</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-[0.15em] text-bark-muted">Players</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-[0.15em] text-bark-muted">What they do</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-[0.15em] text-bark-muted">Gap</th>
              </tr>
            </thead>
            <tbody>
              <Row category="LLM Providers" players="OpenAI, Anthropic, Google" does="Foundation models, inference" gap="No persistent memory across sessions" />
              <Row category="Vector DBs" players="Pinecone, Weaviate, Chroma" does="Similarity search, embeddings" gap="Storage, not memory" />
              <Row category="Agent Frameworks" players="LangChain, CrewAI, AutoGen" does="Orchestration, tool use" gap="Session-scoped only" />
              <Row category="RAG Platforms" players="LlamaIndex, Vectara" does="Document retrieval" gap="Document-centric, not memory" />
              <Row category="Memory Layer" players="Stenotype" does="Persistent, structured agent memory" gap="" highlight />
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function Row({ category, players, does, gap, highlight }: { category: string; players: string; does: string; gap: string; highlight?: boolean }) {
  return (
    <tr className={`border-b border-sand last:border-b-0 ${highlight ? "bg-leaf-pale" : "bg-cream"}`}>
      <td className={`px-6 py-4 text-sm font-bold ${highlight ? "text-leaf" : "text-bark"}`}>{category}</td>
      <td className="px-6 py-4 text-sm text-bark-muted">{players}</td>
      <td className="px-6 py-4 text-sm text-bark-muted">{does}</td>
      <td className="px-6 py-4 text-sm text-bark-muted">
        {gap || <span className="font-bold text-leaf">That&apos;s us ✨</span>}
      </td>
    </tr>
  );
}
