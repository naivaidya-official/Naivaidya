'use client';

import Image from 'next/image';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative bg-background border-t border-white/10">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Main footer content */}
        <div className="py-16 lg:py-20 grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Image src="/naivaidya-icon.jpeg" alt="Naivaidya logo" width={32} height={32} className="h-8 w-8 object-contain" />
              <span className="text-xl font-semibold text-foreground">Naivaidya</span>
            </div>
            <p className="text-foreground/60 text-sm leading-relaxed">
              Premium healthcare waiting list for faster emergency care and specialist access.
            </p>
          </div>

          {/* Product */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Legal</h3>
            <ul className="space-y-2.5 text-sm">
              {['Privacy Policy', 'Terrms & Conditions', 'Cookie Policy', 'Disclaimer'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-foreground/60 hover:text-foreground transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Company</h3>
            <ul className="space-y-2.5 text-sm">
              {['About Us', 'Careers', 'Blog', 'Press'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-foreground/60 hover:text-foreground transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="mailto:support@mediwait.com" className="flex items-center gap-3 text-foreground/60 hover:text-foreground transition-colors">
                  <Mail className="size-4" />
                  CEO - For General & Buisiness - ceonaivvaidya@gmail.com
                </a>
                <br />
                <a href="mailto:support@mediwait.com" className="flex items-center gap-3 text-foreground/60 hover:text-foreground transition-colors">
                  <Mail className="size-4" />
                  Official - For public & media - officialnaivaidya@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
