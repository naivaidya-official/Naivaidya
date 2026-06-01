'use client';

import { motion } from 'framer-motion';
import { RevealGroup, SectionReveal, revealItem } from '@/components/ui/section-reveal';

export default function AINurse() {
  return (
    <SectionReveal id="ai-nurse" className="relative bg-background py-32 lg:py-48 overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-400/5 rounded-full blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
        <div className="space-y-12 mb-20">
          <div>
            <h2 className="text-5xl lg:text-7xl font-bold text-foreground mb-4">Your AI Companion.</h2>
            <p className="text-xl text-foreground/50 max-w-2xl">Always there. Always learning. Always caring.</p>
          </div>
        </div>

        <RevealGroup className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {[
            { 
              title: 'Smart Reminders', 
              desc: 'Never miss a dose. Personalized medication tracking that adapts to your routine.' 
            },
            { 
              title: 'Vital Monitoring', 
              desc: 'Connect your devices. Real-time health insights and predictive alerts.' 
            },
            { 
              title: 'Pregnancy Support', 
              desc: 'Week by week. Tailored guidance for every stage of your journey.' 
            },
            { 
              title: 'Wellness Check-ins', 
              desc: 'Your mental health matters. Gentle mood tracking and emotional support.' 
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              variants={revealItem}
              whileHover={{ x: 4 }}
              className="rounded-2xl p-8 border border-white/10 bg-gradient-to-br from-white/8 via-white/3 to-transparent backdrop-blur-xl hover:border-cyan-400/40 transition-all duration-400 group"
            >
              <div className="space-y-4">
                <h3 className="text-2xl font-semibold text-foreground group-hover:text-cyan-300 transition-colors">
                  {item.title}
                </h3>
                <p className="text-foreground/60 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </RevealGroup>
      </div>
    </SectionReveal>
  );
}
