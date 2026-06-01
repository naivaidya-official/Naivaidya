'use client';

import { Button } from '@/components/ui/button';
import Image from 'next/image';

export default function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden bg-background pt-20 pb-32 lg:pt-32 lg:pb-48">
      {/* Gradient background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-cyan-400/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          {/* Left content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 border border-white/10">
                <span className="size-2 rounded-full bg-cyan-400" />
                <span className="text-sm text-foreground/70">Fast-tracked Emergency Care</span>
              </div>
              <h1 className="text-balance text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                Premium <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-300 bg-clip-text text-transparent">Healthcare</span> at Your Fingertips
              </h1>
              <p className="text-lg text-foreground/70 leading-relaxed max-w-lg">
                Skip the waiting room. Get priority emergency care with our premium healthcare waiting list. Join thousands of patients who now receive faster, premium medical attention.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                Join Waitlist Today
              </Button>
              <Button size="lg" variant="outline" className="border-white/20 text-foreground hover:bg-white/5">
                Learn More
              </Button>
            </div>

            <div className="flex gap-8 pt-4">
              <div>
                <div className="text-2xl font-bold text-primary">50K+</div>
                <p className="text-sm text-foreground/60">Active Members</p>
              </div>
              <div>
                <div className="text-2xl font-bold text-primary">4.9★</div>
                <p className="text-sm text-foreground/60">Patient Rating</p>
              </div>
              <div>
                <div className="text-2xl font-bold text-primary">24/7</div>
                <p className="text-sm text-foreground/60">Emergency Support</p>
              </div>
            </div>
          </div>

          {/* Right image */}
          <div className="relative h-96 lg:h-full min-h-[500px]">
            <div 
              className="absolute inset-0 rounded-2xl overflow-hidden border border-white/10"
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                backdropFilter: 'blur(20px)',
              }}
            >
              <Image
                src="/ambulance.png"
                alt="Premium ambulance emergency response"
                fill
                className="object-cover"
                priority
              />
            </div>
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-cyan-400/20 rounded-full blur-2xl" />
          </div>
        </div>
      </div>
    </section>
  );
}
