'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { RevealGroup, SectionReveal, revealItem } from '@/components/ui/section-reveal';

export default function CTA() {
  return (
    <SectionReveal className="relative bg-background py-32 lg:py-48 overflow-hidden">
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
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 group">
              Try the App
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/20 text-foreground hover:bg-white/5"
            >
              Learn More
            </Button>
          </div>
        </motion.div>
      </div>
    </SectionReveal>
  );
}
