'use client';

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
              <div className="size-8 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-400" />
              <span className="text-xl font-semibold text-foreground">MediWait</span>
            </div>
            <p className="text-foreground/60 text-sm leading-relaxed">
              Premium healthcare waiting list for faster emergency care and specialist access.
            </p>
            <div className="flex gap-4 pt-4">
              {['Facebook', 'Twitter', 'LinkedIn'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="size-10 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-foreground/60 hover:text-foreground transition-all"
                  aria-label={social}
                >
                  {social[0]}
                </a>
              ))}
            </div>
          </div>

          {/* Product */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Product</h3>
            <ul className="space-y-2.5 text-sm">
              {['Features', 'Pricing', 'Security', 'Roadmap'].map((item) => (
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
                <a href="tel:1-800-6334-9248" className="flex items-center gap-3 text-foreground/60 hover:text-foreground transition-colors">
                  <Phone className="size-4" />
                  1-800-MEDI-WAIT
                </a>
              </li>
              <li>
                <a href="mailto:support@mediwait.com" className="flex items-center gap-3 text-foreground/60 hover:text-foreground transition-colors">
                  <Mail className="size-4" />
                  support@mediwait.com
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center gap-3 text-foreground/60 hover:text-foreground transition-colors">
                  <MapPin className="size-4" />
                  San Francisco, CA
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom footer */}
        <div className="border-t border-white/10 py-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-foreground/60">
          <p>&copy; 2024 MediWait. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-foreground transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-foreground transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-foreground transition-colors">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
