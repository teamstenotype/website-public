export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-cream-dark py-28 md:py-40">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-leaf">
            Under the hood
          </p>
          <h2 className="mt-4 font-display text-4xl font-extrabold leading-tight tracking-tight text-bark md:text-5xl">
            How <span className="text-leaf">Stenotype</span> works
          </h2>
        </div>

        <div className="mt-20 space-y-24">
          <Step number="1" title="Three-Stage Pipeline">
            <p className="mt-4 max-w-xl text-base leading-relaxed text-bark-muted">
              Every conversation flows through three stages: <strong className="text-bark">Observe</strong>,{" "}
              <strong className="text-bark">Extract</strong>, and{" "}
              <strong className="text-bark">Consolidate</strong>. The observer watches in real-time.
              The extractor identifies structured facts. The consolidator merges with existing
              knowledge, resolving conflicts and updating stale information.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <PipelineStage label="Observe" />
              <Arrow />
              <PipelineStage label="Extract" />
              <Arrow />
              <PipelineStage label="Consolidate" />
              <Arrow />
              <PipelineStage label="Store" />
            </div>
          </Step>

          <Step number="2" title="Memory Temperature Tiers">
            <p className="mt-4 max-w-xl text-base leading-relaxed text-bark-muted">
              Not all memories are equal. Stenotype maintains three temperature tiers —{" "}
              <strong className="text-bark">hot</strong> for recent and frequent,{" "}
              <strong className="text-bark">warm</strong> for established knowledge, and{" "}
              <strong className="text-bark">cold</strong> for archived context.
            </p>
            <div className="mt-8 grid gap-3 md:grid-cols-3">
              <TempTier tier="Hot" emoji="🔥" description="Last 24 hours. Frequently accessed. Always in fast retrieval." />
              <TempTier tier="Warm" emoji="☀️" description="Established facts. Core user preferences. Stable knowledge." />
              <TempTier tier="Cold" emoji="❄️" description="Archived context. Rarely accessed but never lost." />
            </div>
          </Step>

          <Step number="3" title="Hybrid Relevance Scoring">
            <p className="mt-4 max-w-xl text-base leading-relaxed text-bark-muted">
              Retrieval isn&apos;t just semantic similarity. Stenotype scores memories across
              semantic match, recency decay, access frequency, and explicit importance.
            </p>
            <div className="mt-8 overflow-hidden rounded-xl bg-dark-code">
              <pre className="overflow-x-auto p-6 text-sm leading-loose">
                <code className="font-mono">
                  <span className="text-white/30">{"// Relevance scoring formula"}</span>
                  {"\n"}
                  <span className="text-leaf-light">score</span>
                  <span className="text-white/50"> = </span>
                  <span className="text-white/75">w₁ · semantic(query, memory)</span>
                  {"\n"}
                  <span className="text-white/50">      + </span>
                  <span className="text-white/75">w₂ · recency(memory.last_accessed)</span>
                  {"\n"}
                  <span className="text-white/50">      + </span>
                  <span className="text-white/75">w₃ · frequency(memory.access_count)</span>
                  {"\n"}
                  <span className="text-white/50">      + </span>
                  <span className="text-white/75">w₄ · importance(memory.weight)</span>
                </code>
              </pre>
            </div>
          </Step>

          <Step number="4" title="Structured Memory Extraction">
            <p className="mt-4 max-w-xl text-base leading-relaxed text-bark-muted">
              Raw conversation text becomes typed, structured data — facts, preferences,
              decisions, relationships, and procedures — each with provenance and confidence scores.
            </p>
            <div className="mt-8 overflow-hidden rounded-xl bg-dark-code">
              <pre className="overflow-x-auto p-6 text-sm leading-loose">
                <code className="font-mono">
                  <span className="text-white/75">{"{"}</span>
                  {"\n"}
                  <span className="text-white/50">{"  type: "}</span>
                  <span className="text-terra-light">&quot;preference&quot;</span>
                  {"\n"}
                  <span className="text-white/50">{"  subject: "}</span>
                  <span className="text-terra-light">&quot;user&quot;</span>
                  {"\n"}
                  <span className="text-white/50">{"  content: "}</span>
                  <span className="text-terra-light">&quot;Prefers TypeScript over JavaScript&quot;</span>
                  {"\n"}
                  <span className="text-white/50">{"  confidence: "}</span>
                  <span className="text-leaf-light">0.94</span>
                  {"\n"}
                  <span className="text-white/75">{"}"}</span>
                </code>
              </pre>
            </div>
          </Step>

          <Step number="5" title="Three-Layer Deduplication">
            <p className="mt-4 max-w-xl text-base leading-relaxed text-bark-muted">
              Memory bloat kills performance. Stenotype deduplicates with exact match,
              semantic similarity merging, and temporal conflict resolution.
            </p>
            <div className="mt-8 flex flex-wrap items-start gap-4 md:gap-6">
              <DedupLayer number="L1" title="Exact match" description="Hash-based dedup of identical memories" />
              <DedupLayer number="L2" title="Semantic merge" description="Embedding-based merge of paraphrased facts" />
              <DedupLayer number="L3" title="Conflict resolution" description="Temporal resolution of contradictions" />
            </div>
          </Step>
        </div>
      </div>
    </section>
  );
}

function Step({ number, title, children }: { number: string; title: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="flex items-center gap-3">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-leaf text-sm font-bold text-cream">{number}</span>
        <h3 className="font-display text-2xl font-extrabold tracking-tight text-bark md:text-3xl">{title}</h3>
      </div>
      {children}
    </div>
  );
}

function PipelineStage({ label }: { label: string }) {
  return (
    <div className="rounded-lg bg-cream border border-sand px-5 py-3">
      <p className="text-sm font-semibold text-bark">{label}</p>
    </div>
  );
}

function Arrow() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="shrink-0 text-bark-muted hidden md:block">
      <path d="M4 10h12m0 0l-4-4m4 4l-4 4" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function TempTier({ tier, emoji, description }: { tier: string; emoji: string; description: string }) {
  return (
    <div className="rounded-xl border border-sand bg-cream p-5">
      <div className="flex items-center gap-2">
        <span className="text-lg">{emoji}</span>
        <span className="text-sm font-bold text-bark">{tier}</span>
      </div>
      <p className="mt-2 text-sm leading-relaxed text-bark-muted">{description}</p>
    </div>
  );
}

function DedupLayer({ number, title, description }: { number: string; title: string; description: string }) {
  return (
    <div className="flex-1 min-w-[180px] rounded-xl border border-sand bg-cream p-5">
      <span className="font-mono text-xs font-bold text-leaf">{number}</span>
      <h4 className="mt-1.5 text-sm font-bold text-bark">{title}</h4>
      <p className="mt-1.5 text-sm leading-relaxed text-bark-muted">{description}</p>
    </div>
  );
}
