"use client";

import { useState } from "react";

export default function Nav() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-cream/85 backdrop-blur-md border-b border-sand/60">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3 lg:px-8">
        <a href="#" className="flex items-center gap-2.5">
{/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/steno-avatar-transparent.png" alt="Steno" width={32} height={32} className="rounded-full" />
          <span className="font-display text-lg font-bold text-bark">stenotype</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          <a href="#how-it-works" className="text-sm font-medium text-bark-muted transition-colors hover:text-bark">Product</a>
          <a href="#pricing" className="text-sm font-medium text-bark-muted transition-colors hover:text-bark">Pricing</a>
          <a href="#proven-tech" className="text-sm font-medium text-bark-muted transition-colors hover:text-bark">Docs</a>
          <a href="#" className="text-sm font-medium text-bark-muted transition-colors hover:text-bark">GitHub</a>
          <a href="#" className="rounded-full bg-leaf px-5 py-2 text-sm font-semibold text-cream transition-colors hover:bg-leaf-light">
            Get started
          </a>
        </div>

        <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden text-bark" aria-label="Toggle menu">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            {mobileOpen ? <path d="M6 6l12 12M6 18L18 6" /> : <path d="M4 8h16M4 16h16" />}
          </svg>
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-sand bg-cream px-6 py-6 md:hidden">
          <div className="flex flex-col gap-4">
            <a href="#how-it-works" className="text-base text-bark-muted" onClick={() => setMobileOpen(false)}>Product</a>
            <a href="#pricing" className="text-base text-bark-muted" onClick={() => setMobileOpen(false)}>Pricing</a>
            <a href="#proven-tech" className="text-base text-bark-muted" onClick={() => setMobileOpen(false)}>Docs</a>
            <a href="#" className="text-base text-bark-muted">GitHub</a>
            <a href="#" className="text-base font-semibold text-leaf">Get started</a>
          </div>
        </div>
      )}
    </nav>
  );
}
