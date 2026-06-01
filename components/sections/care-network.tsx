'use client';

import { motion } from 'framer-motion';
import { RevealGroup, SectionReveal, revealItem } from '@/components/ui/section-reveal';

export default function CareNetwork() {
  return (
    <SectionReveal id="care-network" className="relative bg-background py-32 lg:py-48 overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-blue-400/5 rounded-full blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
        <div className="space-y-12 mb-20">
          <div>
            <h2 className="text-5xl lg:text-7xl font-bold text-foreground mb-4">Your Care Network.</h2>
            <p className="text-xl text-foreground/50 max-w-2xl">Doctors. Nurses. Clinics. All connected.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <motion.div
            variants={revealItem}
            whileHover={{ y: -6 }}
            className="rounded-2xl p-10 border border-white/10 bg-gradient-to-br from-white/8 via-white/3 to-transparent backdrop-blur-xl hover:border-cyan-400/40 transition-all duration-400"
          >
            <h3 className="text-2xl font-bold text-foreground mb-6">Doctor Appointments</h3>
            <ul className="space-y-3 text-foreground/60">
              <li className="flex items-start gap-3">
                <span className="text-cyan-400 mt-1">→</span>
                <span>In-app slot booking with verified clinics</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-cyan-400 mt-1">→</span>
                <span>Appointment reminders and follow-ups</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-cyan-400 mt-1">→</span>
                <span>Seamless prescription integration</span>
              </li>
            </ul>
          </motion.div>

          <motion.div
            variants={revealItem}
            whileHover={{ y: -6 }}
            className="rounded-2xl p-10 border border-white/10 bg-gradient-to-br from-white/8 via-white/3 to-transparent backdrop-blur-xl hover:border-cyan-400/40 transition-all duration-400"
          >
            <h3 className="text-2xl font-bold text-foreground mb-6">Home Nursing Care</h3>
            <ul className="space-y-3 text-foreground/60">
              <li className="flex items-start gap-3">
                <span className="text-cyan-400 mt-1">→</span>
                <span>Certified nurses for ongoing care</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-cyan-400 mt-1">→</span>
                <span>Pregnancy specialists and elderly care</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-cyan-400 mt-1">→</span>
                <span>In-home vital checks and monitoring</span>
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </SectionReveal>
  );
}
