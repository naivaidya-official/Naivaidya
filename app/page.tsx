'use client';

import Hero from '@/components/sections/hero';
import Problem from '@/components/sections/problem';
import Benefits from '@/components/sections/benefits';
import HowItWorks from '@/components/sections/how-it-works';
import FAQ from '@/components/sections/faq';
import CTA from '@/components/sections/cta';
import Header from '@/components/header';
import Footer from '@/components/footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <Problem />
      <Benefits />
      <HowItWorks />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  );
}
