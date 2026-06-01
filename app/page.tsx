'use client';

import Hero from '@/components/sections/hero';
import Problem from '@/components/sections/problem';
import Benefits from '@/components/sections/benefits';
import Solution from '@/components/sections/solution';
import AINurse from '@/components/sections/ai-nurse';
import PregnancyCare from '@/components/sections/pregnancy-care';
import CareNetwork from '@/components/sections/care-network';
import HowItWorks from '@/components/sections/how-it-works';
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
      <Solution />
      <AINurse />
      <PregnancyCare />
      <CareNetwork />
      <HowItWorks />
      <CTA />
      <Footer />
    </main>
  );
}
