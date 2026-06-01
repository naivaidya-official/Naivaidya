'use client';

import { motion } from "framer-motion";
import { RevealGroup, SectionReveal, revealItem } from '@/components/ui/section-reveal';

export default function HowItWorks() {
  return (
    <SectionReveal id="how-it-works" className="relative bg-background py-24 lg:py-32">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/3 w-96 h-96 bg-blue-400/5 rounded-full blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
        <div className="space-y-8 mb-20">
          <h2 className="text-5xl lg:text-7xl font-bold text-foreground">
            Four steps. One minute.
          </h2>
        </div>

        <RevealGroup className="space-y-6">
          {[
            {
              step: '01',
              title: 'Search or Scan',
              description: 'Tell us what you need. Medicine name, symptom, or scan a prescription.'
            },
            {
              step: '02',
              title: 'Match Nearest Store',
              description: 'Our system finds the fastest-available pharmacy or clinic near you.'
            },
            {
              step: '03',
              title: 'Pick, Pack, Dispatch',
              description: 'Your order is prepared and routed to the nearest delivery partner.'
            },
            {
              step: '04',
              title: 'Delivered to Your Door',
              description: 'Arrive within 10 minutes. Track in real-time.'
            },
          ].map((item, i) => (
            <motion.div key={i} variants={revealItem} className="relative flex gap-8">
              {i < 3 && (
                <div className="absolute left-8 top-20 w-0.5 h-20 bg-gradient-to-b from-cyan-400/30 to-transparent" />
              )}
              <div className="flex-shrink-0">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-cyan-400/40 to-blue-400/40 border border-cyan-400/50 flex items-center justify-center text-lg font-bold text-cyan-300">
                  {item.step}
                </div>
              </div>
              <div className="flex-1 pt-2">
                <h3 className="text-2xl font-bold text-foreground mb-1">{item.title}</h3>
                <p className="text-foreground/50">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </RevealGroup>
      </div>
    </SectionReveal>
  );
}
