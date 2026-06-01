'use client';

import { Button } from '@/components/ui/button';
import AnimatedCounter from '@/components/ui/animated-counter';
import { RevealGroup, SectionReveal, revealItem } from '@/components/ui/section-reveal';
import { motion, useMotionValue, type Variants } from "framer-motion";

export default function Hero() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const headingContainer: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.2,
      },
    },
  };

  const headingItem: Variants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.55,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  const headingWords = [
    { text: 'Medicines in 10 minutes.', className: '' },
    { text: 'Doctors in seconds.', className: 'bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-300 bg-clip-text text-transparent' },
    { text: 'The last minute saviour.', className: 'italic text-foreground/90' },
  ];

  const handlePointerMove = (event: any) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;

    x.set(px);
    y.set(py);
  };

  const handlePointerLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <SectionReveal id="hero" className="relative overflow-hidden bg-background min-h-[100vh] py-16 lg:py-20" onPointerMove={handlePointerMove} onPointerLeave={handlePointerLeave}>
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <video
          className="h-full w-full object-cover"
          src="/background-video.mp4"
          autoPlay
          loop
          muted
          playsInline
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
      >
        <div className="relative z-20 mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 items-center">
          {/* Left content */}
          <div className="space-y-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1.5 border border-white/10">
                <span className="size-2 rounded-full bg-cyan-400" />
                <span className="text-xs uppercase tracking-[0.24em] text-foreground/70">Fast-tracked Emergency Care</span>
              </div>
              <motion.h1
                initial="hidden"
                animate="visible"
                variants={headingContainer}
                className="text-balance text-5xl sm:text-6xl lg:text-[5.2rem] font-bold text-foreground leading-[0.95] max-w-3xl"
              >
                <span className="inline-flex flex-wrap items-center gap-4">
                  {headingWords.map((word, index) => (
                    <motion.span
                      key={word.text + index}
                      variants={headingItem}
                      className={`inline-block ${word.className}`}
                    >
                      {word.text}
                    </motion.span>
                  ))}
                </span>
              </motion.h1>
              <p className="text-base lg:text-lg text-foreground/65 leading-relaxed max-w-lg">
                When time matters most.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                Learn More
              </Button>
              <Button size="lg" variant="outline" className="border-white/20 text-foreground hover:bg-white/5">
                Contact Us
              </Button>
            </div>

            <RevealGroup className="grid grid-cols-1 gap-3 pt-3 sm:grid-cols-3">
              {[
                { value: '50K+', label: 'Active Members' },
                { value: '4.9★', label: 'Patient Rating' },
                { value: '24/7', label: 'Emergency Support' },
              ].map((item) => (
                <motion.div
                  key={item.label}
                  variants={revealItem}
                  whileHover={{ y: -4, scale: 1.01 }}
                  className="rounded-[32px] border border-white/10 bg-white/10 bg-clip-padding p-6 shadow-[0_20px_60px_-35px_rgba(56,189,248,0.4)] backdrop-blur-xl transition-all duration-400 hover:border-cyan-300/30 hover:shadow-[0_30px_80px_-40px_rgba(56,189,248,0.45)]"
                >
                  <div className="text-3xl font-semibold text-primary">
                    <AnimatedCounter target={item.value} />
                  </div>
                  <p className="mt-3 text-sm text-foreground/60">{item.label}</p>
                </motion.div>
              ))}
            </RevealGroup>
          </div>

        </div>
      </div>
      </motion.div>
    </SectionReveal>
  );
}
