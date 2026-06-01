'use client';

import { motion } from "framer-motion";
import { RevealGroup, SectionReveal, revealItem } from '@/components/ui/section-reveal';

export default function Problem() {
  return (
    <SectionReveal id="problem" className="relative bg-background py-24 lg:py-32">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-blue-400/5 rounded-full blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center space-y-6 mb-20">
          <h2 className="text-balance text-5xl lg:text-7xl font-bold text-foreground">
            Healthcare shouldn't cost you time.
          </h2>
          <p className="text-lg text-foreground/50 max-w-2xl mx-auto">
            Yet today, getting care means waiting — often when it matters most.
          </p>
        </div>

        <RevealGroup className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {[
            {
              title: 'No Night Pharmacies',
              description: 'Essential medicines unavailable at night leaves patients stranded during emergencies.'
            },
            {
              title: 'Stock Unavailability',
              description: 'Critical medicines often out of stock across local suppliers, delaying treatment.'
            },
            {
              title: 'Doctor Access Gap',
              description: 'Difficulty reaching qualified doctors quickly, especially after-hours.'
            },
            {
              title: 'Prescription Friction',
              description: 'Paper prescriptions and manual workflows create delays and errors.'
            },
            {
              title: 'Price Opacity',
              description: 'Patients face unclear pricing and unexpected costs when sourcing medicines.'
            },
            {
              title: 'Fragmented Journey',
              description: 'Care delivery split across multiple apps and providers, creating friction.'
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              variants={revealItem}
              whileHover={{ y: -8 }}
              className="rounded-xl p-6 lg:p-8 space-y-4 group transition-all duration-300 border border-white/10 hover:-translate-y-1 hover:border-cyan-400/40 hover:bg-white/10"
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.08)',
                backdropFilter: 'blur(20px)',
              }}
            >
              <h3 className="text-lg font-semibold text-foreground group-hover:text-cyan-300 transition-colors">
                {item.title}
              </h3>
              <p className="text-foreground/70 leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </RevealGroup>
      </div>
    </SectionReveal>
  );
}
