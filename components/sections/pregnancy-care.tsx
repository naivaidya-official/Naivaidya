'use client';

import { motion } from 'framer-motion';
import { SectionReveal, revealItem } from '@/components/ui/section-reveal';

export default function PregnancyCare() {
  return (
    <SectionReveal id="pregnancy-care" className="relative bg-background py-32 lg:py-48 overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-cyan-400/5 rounded-full blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
        <div className="space-y-12 mb-20">
          <div>
            <h2 className="text-5xl lg:text-7xl font-bold text-foreground mb-4">Pregnancy Care.</h2>
            <p className="text-xl text-foreground/50 max-w-2xl">Every week matters. We're with you.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div
            variants={revealItem}
            whileHover={{ y: -8 }}
            className="rounded-2xl p-8 border border-white/10 bg-gradient-to-br from-white/5 via-white/2 to-transparent backdrop-blur-lg hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-white/15 hover:shadow-2xl transition-all duration-300 group"
          >
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-foreground group-hover:text-cyan-300 transition-colors">Week-by-Week</h3>
              <p className="text-foreground/60">Guided milestones and development tracking tailored to your trimester.</p>
            </div>
          </motion.div>

          <motion.div
            variants={revealItem}
            whileHover={{ y: -8 }}
            className="rounded-2xl p-8 border border-white/10 bg-gradient-to-br from-white/5 via-white/2 to-transparent backdrop-blur-lg hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-white/15 hover:shadow-2xl transition-all duration-300 group"
          >
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-foreground group-hover:text-cyan-300 transition-colors">Kick Counter</h3>
              <p className="text-foreground/60">Real-time fetal movement tracking and emergency escalation.</p>
            </div>
          </motion.div>

          <motion.div
            variants={revealItem}
            whileHover={{ y: -8 }}
            className="rounded-2xl p-8 border border-white/10 bg-gradient-to-br from-white/5 via-white/2 to-transparent backdrop-blur-lg hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-white/15 hover:shadow-2xl transition-all duration-300 group"
          >
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-foreground group-hover:text-cyan-300 transition-colors">Mental Wellness</h3>
              <p className="text-foreground/60">Emotional support, nutrition plans, and midwife consultations.</p>
            </div>
          </motion.div>
        </div>
      </div>
    </SectionReveal>
  );
}
