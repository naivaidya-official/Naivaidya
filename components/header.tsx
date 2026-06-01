'use client';

import Image from 'next/image';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        <div className="flex items-center gap-2">
          <Image src="/naivaidya-icon.jpeg" alt="Naivaidya logo" width={32} height={32} className="h-8 w-8 object-contain" />
          <span className="text-xl font-semibold text-foreground">Naivaidya</span>
        </div>

        <nav className="hidden gap-8 lg:flex">
          <a href="#hero" className="text-sm text-foreground/70 hover:text-foreground transition-colors">
            Home
          </a>
          <a href="#benefits" className="text-sm text-foreground/70 hover:text-foreground transition-colors">
            Benefits
          </a>
          <a href="#how-it-works" className="text-sm text-foreground/70 hover:text-foreground transition-colors">
            How It Works
          </a>
        </nav>

        <a
          href="#cta"
          className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Join the waitlist
        </a>
      </div>
    </header>
  );
}
