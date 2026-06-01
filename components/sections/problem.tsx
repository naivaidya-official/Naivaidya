'use client';

export default function Problem() {
  return (
    <section className="relative bg-background py-24 lg:py-32">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-blue-400/5 rounded-full blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center space-y-6 mb-16">
          <h2 className="text-balance text-4xl lg:text-5xl font-bold text-foreground">
            The Problem with Traditional Healthcare
          </h2>
          <p className="text-xl text-foreground/60 max-w-2xl mx-auto">
            Waiting weeks for appointments. Sitting for hours in emergency rooms. Missing critical care windows.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {[
            {
              icon: '⏱️',
              title: 'Long Wait Times',
              description: 'Average 3-6 week wait for specialist appointments while your condition worsens'
            },
            {
              icon: '🏥',
              title: 'ER Overcrowding',
              description: 'Emergency rooms stretched thin with hours-long waits for urgent care evaluation'
            },
            {
              icon: '🚫',
              title: 'Limited Access',
              description: 'Difficulty reaching healthcare providers during critical moments when you need help most'
            },
            {
              icon: '💰',
              title: 'Inefficient Care',
              description: 'Fragmented treatment without priority coordination between providers and facilities'
            },
            {
              icon: '📋',
              title: 'Red Tape',
              description: 'Endless paperwork and bureaucracy delaying your path to necessary medical treatment'
            },
            {
              icon: '😰',
              title: 'Stress & Anxiety',
              description: 'Uncertainty about when you&apos;ll receive care compounds your health concerns'
            },
          ].map((item, i) => (
            <div 
              key={i} 
              className="rounded-xl p-6 lg:p-8 space-y-4 group transition-all duration-300 border border-white/10"
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                backdropFilter: 'blur(20px)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.05)';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
              }}
            >
              <div className="text-4xl">{item.icon}</div>
              <h3 className="text-lg font-semibold text-foreground">{item.title}</h3>
              <p className="text-foreground/60 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
