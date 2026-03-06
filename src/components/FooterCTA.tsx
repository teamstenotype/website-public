export default function FooterCTA() {
  return (
    <section className="bg-dark-section py-28 text-cream md:py-40">
      <div className="mx-auto max-w-6xl px-6 text-center lg:px-8">
        {/* Steno beckoning */}
        <div className="mx-auto mb-10 inline-block">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/steno-join-me-transparent.png"
            alt="Steno beckoning you to join"
            width={140}
            height={140}
            className="drop-shadow-lg"
          />
        </div>

        <h2 className="mx-auto max-w-xl font-display text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
          Every AI agent deserves{" "}
          <span className="text-leaf-light">memory</span>
        </h2>
        <p className="mx-auto mt-6 max-w-md text-base leading-relaxed text-cream/50">
          Start building agents that remember. Free forever for individual developers.
          No credit card required.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a href="#" className="rounded-full bg-leaf px-8 py-4 text-sm font-semibold text-cream shadow-lg shadow-leaf/20 transition-all hover:bg-leaf-light">
            Get started free
          </a>
          <a href="#" className="rounded-full border border-cream/15 px-8 py-4 text-sm font-semibold text-cream transition-all hover:border-cream/40">
            Read the docs
          </a>
        </div>

        <div className="mx-auto mt-20 max-w-sm border-t border-cream/10 pt-8">
          <p className="font-display text-lg font-bold text-cream/70">stenotype</p>
          <p className="mt-2 text-xs text-cream/25">The memory layer for AI agents.</p>
        </div>
      </div>
    </section>
  );
}
