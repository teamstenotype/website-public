export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 md:pt-44 md:pb-32">
      {/* Subtle leaf-colored blob in background */}
      <div className="pointer-events-none absolute top-20 right-0 h-[500px] w-[500px] rounded-full bg-leaf-pale/50 blur-[120px]" />

      <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid items-center gap-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-7">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-leaf-pale px-4 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-leaf" />
              <span className="text-xs font-semibold text-leaf">Now in public beta</span>
            </div>

            <h1 className="font-display text-5xl font-extrabold leading-[1.08] tracking-tight text-bark md:text-6xl lg:text-7xl">
              The memory layer
              <br />
              <span className="text-leaf">for AI agents</span>
            </h1>

            <p className="mt-6 max-w-lg text-lg leading-relaxed text-bark-muted md:text-xl md:leading-relaxed">
              Agents forget everything between sessions. Stenotype gives them
              structured, persistent memory so they actually get smarter over time.
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href="#pricing"
                className="rounded-full bg-leaf px-7 py-3.5 text-sm font-semibold text-cream shadow-lg shadow-leaf/20 transition-all hover:bg-leaf-light hover:shadow-leaf/30"
              >
                Start free
              </a>
              <a
                href="#how-it-works"
                className="rounded-full border border-sand px-7 py-3.5 text-sm font-semibold text-bark transition-all hover:border-bark-muted hover:bg-cream-dark"
              >
                See how it works
              </a>
            </div>
          </div>

          {/* Steno character */}
          <div className="flex justify-center md:col-span-5">
            <div className="animate-float relative">
{/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/steno-avatar-transparent.png"
                alt="Steno — your AI memory assistant"
                width={320}
                height={320}
                className="drop-shadow-2xl"
              />
              {/* Speech bubble */}
              <div className="absolute -top-4 -right-4 rounded-2xl rounded-br-sm bg-white px-4 py-2.5 shadow-lg md:-right-8">
                <p className="text-sm font-medium text-bark">I remember everything!</p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-2 gap-6 rounded-2xl bg-cream-dark border border-sand p-8 md:grid-cols-4 md:gap-8">
          <Stat value="$0" label="To get started" />
          <Stat value="1T+" label="Tokens processed" />
          <Stat value="$9" label="Pro tier / month" />
          <Stat value="1000s" label="Memories per agent" />
        </div>
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="text-center">
      <p className="font-display text-3xl font-extrabold text-bark md:text-4xl">{value}</p>
      <p className="mt-1 text-sm text-bark-muted">{label}</p>
    </div>
  );
}
