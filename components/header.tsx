'use client';

import { Button } from '@/components/ui/button';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        <div className="flex items-center gap-2">
          <div className="size-8 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-400" />
          <span className="text-xl font-semibold text-foreground">MediWait</span>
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
          <a href="#faq" className="text-sm text-foreground/70 hover:text-foreground transition-colors">
            FAQ
          </a>
        </nav>

        <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
          Join Waitlist
        </Button>
      </div>
    </header>
  );
}
