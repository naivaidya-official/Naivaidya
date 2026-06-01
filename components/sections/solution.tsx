'use client';

import { motion } from 'framer-motion';
import { RevealGroup, SectionReveal, revealItem } from '@/components/ui/section-reveal';

export default function Solution() {
  return (
    <SectionReveal id="solution" className="relative bg-background py-32 lg:py-48">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-400/5 rounded-full blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
        <div className="text-center space-y-8 mb-20">
          <h2 className="text-5xl lg:text-7xl font-bold text-foreground leading-tight">
            Everything you need.
          </h2>
          <h3 className="text-2xl lg:text-3xl text-foreground/60">
            One app. One tap. One second.
          </h3>
        </div>

        <RevealGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { title: 'Medicines in 10 min', desc: 'Quick commerce delivery at your door.' },
            { title: 'Doctors in seconds', desc: 'Premium consults without the wait.' },
            { title: 'Emergency SOS', desc: 'One tap. Instant coordination.' },
            { title: 'Smart refills', desc: 'AI-powered reminders and delivery.' },
            { title: 'Clear pricing', desc: 'No surprises. Transparent always.' },
            { title: 'Health records', desc: 'Your data, connected and secure.' },
          ].map((item, i) => (
            <motion.div
              key={i}
              variants={revealItem}
              whileHover={{ y: -8 }}
              className="rounded-2xl p-8 border border-white/10 bg-gradient-to-br from-white/5 to-transparent backdrop-blur-md hover:border-cyan-400/30 transition-all duration-300"
            >
              <h3 className="text-xl font-semibold text-foreground">{item.title}</h3>
              <p className="text-foreground/50 mt-3">{item.desc}</p>
            </motion.div>
          ))}
        </RevealGroup>
      </div>
    </SectionReveal>
  );
}
