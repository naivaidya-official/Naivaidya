'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { SectionReveal, revealItem } from '@/components/ui/section-reveal';

export default function CTA() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [email, setEmail] = React.useState('');
  const [phone, setPhone] = React.useState('');
  const [registered, setRegistered] = React.useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsOpen(false);
    setRegistered(true);

    window.setTimeout(() => setRegistered(false), 2500);
  };

  return (
    <SectionReveal id="cta" className="relative bg-background py-32 lg:py-48 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-cyan-400/5" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-2xl max-h-2xl rounded-full bg-gradient-to-br from-blue-400/10 to-cyan-400/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-4xl px-6 lg:px-8">
        <motion.div 
          variants={revealItem}
          className="space-y-8 text-center"
        >
          <div className="space-y-4">
            <h2 className="text-5xl lg:text-7xl font-bold text-foreground">
              Your last minute is our first priority.
            </h2>
            <p className="text-lg lg:text-xl text-foreground/50 max-w-2xl mx-auto">
              Join families across Mumbai & Thane making critical care instant.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 group"
              onClick={() => setIsOpen(true)}
            >
              Join the waitlist now!
            </Button>
          </div>
        </motion.div>
      </div>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4 py-6 sm:p-8">
          <div className="w-full max-w-lg rounded-[32px] border border-white/10 bg-slate-950/95 p-8 shadow-2xl shadow-black/40 backdrop-blur-xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-3xl font-semibold tracking-tight text-foreground">
                  Be First. Be Cared For.
                </h3>
                <p className="mt-2 text-sm text-foreground/60">
                  Reserve your spot now with a fast contact entry.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-foreground/70 transition hover:bg-white/10"
                aria-label="Close registration form"
              >
                Close
              </button>
            </div>

            <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
              <div>
                <label className="mb-2 block text-sm font-medium text-foreground/70" htmlFor="waitlist-email">
                  Email / Gmail
                </label>
                <Input
                  id="waitlist-email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@example.com"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-foreground/70" htmlFor="waitlist-phone">
                  Phone Number
                </label>
                <Input
                  id="waitlist-phone"
                  type="tel"
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  placeholder="+91 98765 43210"
                  required
                />
              </div>

              <Button type="submit" size="lg" className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                Secure Your Spot
              </Button>
            </form>
          </div>
        </div>
      )}

      {registered && (
        <div className="fixed bottom-6 right-6 z-50 rounded-full border border-white/10 bg-foreground px-4 py-2 text-sm font-semibold text-background shadow-lg shadow-black/30">
          Registered!
        </div>
      )}
    </SectionReveal>
  );
}
