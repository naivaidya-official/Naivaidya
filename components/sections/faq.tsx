'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { RevealGroup, SectionReveal, revealItem } from '@/components/ui/section-reveal';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'How quickly can I get emergency care?',
      answer: "Our standard emergency response time is under 15 minutes. Once you contact us, our system immediately alerts nearby network hospitals and specialists. You'll be prioritized in the ER queue and have a dedicated care coordinator managing your case."
    },
    {
      question: 'What is the cost of membership?',
      answer: 'Premium membership starts at $99/month with no hidden fees. This includes 24/7 concierge support, priority appointments, and emergency access. We accept all major insurance plans and offer corporate group rates.'
    },
    {
      question: 'Can I use MediWait with my existing insurance?',
      answer: "Yes! MediWait works alongside your insurance. We bill through your insurance first, and our membership covers what they don't. Many employers also partner with us for employee benefits."
    },
    {
      question: 'Is my medical information secure?',
      answer: 'Absolutely. We use military-grade encryption (AES-256) and comply with HIPAA, GDPR, and all healthcare privacy regulations. Your data is never shared without explicit consent.'
    },
    {
      question: 'Which hospitals and specialists are in your network?',
      answer: 'We partner with over 500 hospitals and 10,000+ specialists across the country. Our network includes major medical centers, specialty clinics, and emergency services in all major cities.'
    },
    {
      question: 'Can I cancel my membership anytime?',
      answer: "Yes, cancel anytime with no penalties or contract lock-in. We want you to stay because of the quality care we provide, not because you're trapped. Most members renew because they love the service."
    },
  ];

  return (
    <SectionReveal id="faq" className="relative bg-background py-24 lg:py-32">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-cyan-400/5 rounded-full blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-4xl px-6 lg:px-8">
        <div className="text-center space-y-6 mb-16">
          <h2 className="text-balance text-4xl lg:text-5xl font-bold text-foreground">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-foreground/60">
            Everything you need to know about MediWait
          </p>
        </div>

        <RevealGroup className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              variants={revealItem}
              className="rounded-lg overflow-hidden transition-all duration-300 border border-white/10"
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                backdropFilter: 'blur(20px)',
              }}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 lg:px-8 py-5 flex items-center justify-between hover:bg-white/5 transition-colors"
              >
                <h3 className="text-left text-lg font-semibold text-foreground pr-4">
                  {faq.question}
                </h3>
                <ChevronDown
                  className={`size-5 text-primary flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {openIndex === index && (
                <div className="px-6 lg:px-8 pb-5 border-t border-white/10">
                  <p className="text-foreground/70 leading-relaxed pt-4">
                    {faq.answer}
                  </p>
                </div>
              )}
            </motion.div>
          ))}
        </RevealGroup>

        <motion.div 
          variants={revealItem}
          className="mt-12 rounded-2xl p-8 lg:p-12 text-center space-y-4 border border-white/10"
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
            backdropFilter: 'blur(20px)',
          }}
        >
          <h3 className="text-2xl font-bold text-foreground">Still have questions?</h3>
          <p className="text-foreground/70">
            Contact our support team 24/7 at support@mediwait.com or call 1-800-MEDI-WAIT
          </p>
        </motion.div>
      </div>
    </SectionReveal>
  );
}
