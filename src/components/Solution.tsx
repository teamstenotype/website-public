export default function Solution() {
  return (
    <section className="py-28 md:py-40">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-leaf">
            The solution
          </p>
          <h2 className="mt-4 font-display text-4xl font-extrabold leading-tight tracking-tight text-bark md:text-5xl">
            Automatic memory that{" "}
            <span className="text-leaf">just works</span>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-bark-muted">
            Drop in a plugin. Stenotype silently watches agent conversations,
            extracts structured memories, and serves them back with perfect
            relevance — no prompting, no configuration, no maintenance.
          </p>
        </div>

        <div className="mt-16 grid gap-4 md:grid-cols-2">
          <div className="overflow-hidden rounded-xl bg-dark-code">
            <div className="flex items-center gap-2 border-b border-white/5 px-5 py-3">
              <div className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-terra/40" />
                <span className="h-2.5 w-2.5 rounded-full bg-terra-light/30" />
                <span className="h-2.5 w-2.5 rounded-full bg-leaf/30" />
              </div>
              <span className="ml-2 font-mono text-xs text-white/30">install.sh</span>
            </div>
            <pre className="overflow-x-auto p-6 text-sm leading-loose">
              <code className="font-mono">
                <span className="text-white/30"># One command to add memory</span>
                {"\n"}
                <span className="text-leaf-light">pip install</span>
                <span className="text-white/75"> stenotype</span>
                {"\n\n"}
                <span className="text-white/30"># Or as a Claude Code plugin</span>
                {"\n"}
                <span className="text-leaf-light">claude plugin add</span>
                <span className="text-white/75"> stenotype</span>
              </code>
            </pre>
          </div>

          <div className="overflow-hidden rounded-xl bg-dark-code">
            <div className="flex items-center gap-2 border-b border-white/5 px-5 py-3">
              <div className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-terra/40" />
                <span className="h-2.5 w-2.5 rounded-full bg-terra-light/30" />
                <span className="h-2.5 w-2.5 rounded-full bg-leaf/30" />
              </div>
              <span className="ml-2 font-mono text-xs text-white/30">usage.py</span>
            </div>
            <pre className="overflow-x-auto p-6 text-sm leading-loose">
              <code className="font-mono">
                <span className="text-leaf-light">from</span>
                <span className="text-white/75"> stenotype </span>
                <span className="text-leaf-light">import</span>
                <span className="text-white/75"> Memory</span>
                {"\n\n"}
                <span className="text-white/30"># Memories are automatic</span>
                {"\n"}
                <span className="text-white/75">memory = Memory(</span>
                <span className="text-white/50">agent_id=</span>
                <span className="text-terra-light">&quot;my-agent&quot;</span>
                <span className="text-white/75">)</span>
                {"\n\n"}
                <span className="text-white/30"># Retrieve relevant context</span>
                {"\n"}
                <span className="text-white/75">context = memory.recall(</span>
                {"\n"}
                <span className="text-white/50">  query=</span>
                <span className="text-terra-light">&quot;user preferences&quot;</span>
                {"\n"}
                <span className="text-white/75">)</span>
              </code>
            </pre>
          </div>
        </div>

        <div className="mt-16 grid gap-4 md:grid-cols-3">
          <ValueProp title="Zero configuration" description="Works out of the box. No schemas to define, no prompts to write, no pipelines to build." />
          <ValueProp title="Automatic extraction" description="Identifies facts, preferences, decisions, and patterns from natural conversation flow." />
          <ValueProp title="Smart retrieval" description="Hybrid scoring combines semantic similarity, recency, and frequency for perfect relevance." />
        </div>
      </div>
    </section>
  );
}

function ValueProp({ title, description }: { title: string; description: string }) {
  return (
    <div className="rounded-xl border border-sand bg-cream-dark p-6">
      <h3 className="text-base font-bold text-bark">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-bark-muted">{description}</p>
    </div>
  );
}
