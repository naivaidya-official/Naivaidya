'use client';

import { motion } from "framer-motion";
import { RevealGroup, SectionReveal, revealItem } from '@/components/ui/section-reveal';

export default function Benefits() {
  return (
    <SectionReveal id="benefits" className="relative bg-background py-24 lg:py-32">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-cyan-400/5 rounded-full blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center space-y-6 mb-16">
          <h2 className="text-balance text-4xl lg:text-5xl font-bold text-foreground">
            Why Choose Naivaidya?
          </h2>
          <p className="text-xl text-foreground/60 max-w-2xl mx-auto">
            Experience healthcare the way it should be—fast, reliable, and patient-centered.
          </p>
        </div>

        <RevealGroup className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {[
            {
              title: 'Priority Emergency Response',
              description: 'Get fast-tracked to the front of the queue with guaranteed response times under 15 minutes for emergency cases.',
              highlight: false,
            },
            {
              title: 'Expert Specialist Access',
              description: 'Connect with top-rated healthcare professionals and specialists without lengthy waitlists.',
              highlight: false
            },
            {
              title: '24/7 Concierge Support',
              description: 'Dedicated medical concierge team available round-the-clock to assist with appointments and medical guidance.',
              highlight: false
            },
            {
              title: 'Coordinated Care Network',
              description: 'Seamless coordination between hospitals, clinics, and specialists ensures comprehensive treatment.',
              highlight: false
            },
            {
              title: 'Real-time Status Updates',
              description: 'Know exactly where you stand in the queue with live tracking and estimated wait times.',
              highlight: false
            },
            {
              title: 'Premium Facilities',
              description: 'Access to private rooms, advanced diagnostics, and state-of-the-art medical equipment.',
              highlight: false
            },
          ].map((benefit, i) => (
            <motion.div
              key={i}
              variants={revealItem}
              whileHover={{ y: -8 }}
              className="rounded-2xl p-8 lg:p-10 space-y-4 transition-all duration-300 border border-white/10 bg-gradient-to-br from-cyan-400/10 via-white/5 to-transparent backdrop-blur-xl hover:-translate-y-1 hover:border-cyan-400/50 hover:bg-cyan-500/10 hover:shadow-[0_24px_80px_rgba(14,165,233,0.16)]"
              style={{
                backdropFilter: 'blur(20px)',
                borderColor: benefit.highlight ? 'rgba(96, 165, 250, 0.5)' : 'rgba(255, 255, 255, 0.18)',
                borderWidth: benefit.highlight ? '2px' : '1px',
              }}
            >
              <div className="flex items-start gap-3">
                <div className="size-6 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-400 flex-shrink-0 mt-1" />
                <h3 className="text-xl font-semibold text-foreground group-hover:text-cyan-300 transition-colors">
                  {benefit.title}
                </h3>
              </div>
              <p className="text-foreground/70 leading-relaxed">{benefit.description}</p>
            </motion.div>
          ))}
        </RevealGroup>
      </div>
    </SectionReveal>
  );
}
