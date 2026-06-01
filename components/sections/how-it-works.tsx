'use client';

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative bg-background py-24 lg:py-32">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/3 w-96 h-96 bg-blue-400/5 rounded-full blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center space-y-6 mb-16">
          <h2 className="text-balance text-4xl lg:text-5xl font-bold text-foreground">
            How It Works
          </h2>
          <p className="text-xl text-foreground/60 max-w-2xl mx-auto">
            Simple, streamlined steps to get you priority healthcare access in minutes.
          </p>
        </div>

        <div className="space-y-8">
          {[
            {
              step: '01',
              title: 'Complete Your Profile',
              description: 'Sign up and provide your medical history. Our secure system encrypts all your health information.',
              details: ['Personal information', 'Medical history', 'Insurance details', 'Emergency contacts']
            },
            {
              step: '02',
              title: 'Get Priority Access',
              description: 'Instantly join our premium network and get assigned a personal medical coordinator.',
              details: ['Coordinator assignment', 'Network access', 'Digital ID card', 'App activation']
            },
            {
              step: '03',
              title: 'Request Care Anytime',
              description: 'Book appointments or request emergency care through our app or phone line.',
              details: ['One-click booking', 'Emergency hotline', 'Video consultations', 'Specialist referrals']
            },
            {
              step: '04',
              title: 'Receive Premium Care',
              description: 'Fast-tracked to care with priority handling at hospitals, clinics, and specialists.',
              details: ['Priority check-in', 'Dedicated rooms', 'Expert providers', 'Coordinated treatment']
            },
          ].map((item, i) => (
            <div key={i} className="relative">
              {i < 3 && (
                <div className="absolute left-6 lg:left-1/2 top-24 w-0.5 h-16 bg-gradient-to-b from-primary/50 to-transparent transform lg:-translate-x-0.5" />
              )}
              <div 
                className="rounded-2xl p-8 lg:p-12 lg:max-w-3xl mx-auto border border-white/10"
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.05)',
                  backdropFilter: 'blur(20px)',
                }}
              >
                <div className="flex gap-8 items-start">
                  <div className="flex-shrink-0">
                    <div className="size-16 rounded-full bg-gradient-to-br from-cyan-400/30 to-blue-400/30 border-2 border-primary/50 flex items-center justify-center text-2xl font-bold text-primary">
                      {item.step}
                    </div>
                  </div>
                  <div className="flex-1 space-y-4">
                    <div>
                      <h3 className="text-2xl font-bold text-foreground mb-2">{item.title}</h3>
                      <p className="text-foreground/70 leading-relaxed">{item.description}</p>
                    </div>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-4">
                      {item.details.map((detail, j) => (
                        <div key={j} className="flex items-center gap-2">
                          <span className="size-1.5 rounded-full bg-primary" />
                          <span className="text-sm text-foreground/60">{detail}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
