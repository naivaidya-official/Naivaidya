'use client';

import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function CTA() {
  return (
    <section className="relative bg-background py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-cyan-400/10" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-2xl max-h-2xl rounded-full bg-gradient-to-br from-blue-400/20 to-cyan-400/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-4xl px-6 lg:px-8">
        <div 
          className="rounded-3xl p-12 lg:p-16 space-y-8 text-center border border-white/10"
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
            backdropFilter: 'blur(20px)',
          }}
        >
          <div className="space-y-4">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground">
              Ready for Better Healthcare?
            </h2>
            <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
              Join thousands of patients who have already experienced the future of emergency and specialist care. No waiting. No hassle. Just priority healthcare.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 group">
              Join Waitlist Now
              <ArrowRight className="size-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/20 text-foreground hover:bg-white/5"
            >
              Schedule Demo Call
            </Button>
          </div>

          <div className="pt-8 space-y-6">
            <p className="text-sm text-foreground/60">
              ✓ 30-day free trial • ✓ No credit card required • ✓ Cancel anytime
            </p>

            <div className="flex flex-col sm:flex-row gap-8 justify-center pt-4 border-t border-white/10">
              <div className="space-y-1">
                <div className="text-2xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-300 bg-clip-text text-transparent">50,000+</div>
                <p className="text-sm text-foreground/60">Active Members</p>
              </div>
              <div className="space-y-1">
                <div className="text-2xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-300 bg-clip-text text-transparent">4.9/5</div>
                <p className="text-sm text-foreground/60">Average Rating</p>
              </div>
              <div className="space-y-1">
                <div className="text-2xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-300 bg-clip-text text-transparent">24/7</div>
                <p className="text-sm text-foreground/60">Support Available</p>
              </div>
            </div>
          </div>
        </div>

        {/* Trust badges */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <p className="text-center text-sm text-foreground/60 mb-6">Trusted by leading healthcare providers</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 items-center justify-center opacity-60">
            <div className="h-8 rounded-lg bg-white/5 flex items-center justify-center font-semibold text-foreground/50">
              Mayo Clinic
            </div>
            <div className="h-8 rounded-lg bg-white/5 flex items-center justify-center font-semibold text-foreground/50">
              Johns Hopkins
            </div>
            <div className="h-8 rounded-lg bg-white/5 flex items-center justify-center font-semibold text-foreground/50">
              Cleveland Clinic
            </div>
            <div className="h-8 rounded-lg bg-white/5 flex items-center justify-center font-semibold text-foreground/50">
              Stanford Health
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
