import { AnimatedSection } from './AnimatedSection';

const steps = [
  {
    number: '01',
    title: 'Erstkontakt & Kennenlernen',
    description: 'In einem unverbindlichen Gespräch lernen wir Sie und Ihre Ziele kennen.',
    color: 'red',
  },
  {
    number: '02',
    title: 'Analyse & Beratung',
    description: 'Wir analysieren Ihre Stärken und entwickeln gemeinsam eine Strategie.',
    color: 'blue',
  },
  {
    number: '03',
    title: 'Aktive Vermittlung',
    description: 'Wir präsentieren Ihnen passende Möglichkeiten und bereiten Sie optimal vor.',
    color: 'blue',
  },
  {
    number: '04',
    title: 'Erfolgreicher Start',
    description: 'Wir begleiten Sie beim Onboarding und stehen auch danach zur Verfügung.',
    color: 'red',
  },
];

export function Process() {
  return (
    <section className="py-28 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/2 left-1/4 w-[400px] h-[400px] bg-gradient-to-br from-[#ff3131]/10 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-gradient-to-br from-[#4B7FA3]/10 to-transparent rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        <AnimatedSection>
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 mb-6 px-5 py-2.5 bg-white/90 backdrop-blur-sm text-[#ff3131] text-sm rounded-full border border-red-100/60 shadow-lg shadow-red-500/5">
              <span>Unser Ansatz</span>
            </div>
            <h2 className="text-4xl md:text-5xl mb-5 text-gray-900 tracking-tight">
              Wie wir arbeiten
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Transparenz und Vertrauen sind die Grundlage unserer Arbeit. So läuft eine
              Zusammenarbeit mit uns ab.
            </p>
          </div>

          <div className="relative">
            {/* Connection Line */}
            <div className="hidden lg:block absolute top-28 left-0 right-0 h-1 bg-gradient-to-r from-[#ff3131]/20 via-[#4B7FA3]/20 to-[#ff3131]/20 rounded-full"></div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {steps.map((step, index) => {
                const isRed = step.color === 'red';
                return (
                  <AnimatedSection key={index} delay={index * 150}>
                    <div className="relative">
                      <div className={`relative z-10 bg-white/90 backdrop-blur-sm p-8 rounded-2xl border border-gray-100/80 transition-all duration-500 ${
                        isRed
                          ? 'hover:border-red-200 hover:shadow-[0_12px_32px_-8px_rgba(255,49,49,0.15)]'
                          : 'hover:border-blue-200 hover:shadow-[0_12px_32px_-8px_rgba(75,127,163,0.15)]'
                      } hover:-translate-y-1`}>
                        <div className={`w-20 h-20 text-white rounded-2xl flex items-center justify-center text-2xl mb-6 mx-auto shadow-xl transition-all duration-300 ${
                          isRed
                            ? 'bg-gradient-to-br from-[#ff3131] to-[#e02020] shadow-red-500/30'
                            : 'bg-gradient-to-br from-[#4B7FA3] to-[#3a5f7f] shadow-blue-500/30'
                        }`}>
                          {step.number}
                        </div>
                        <h3 className="text-xl mb-3 text-gray-900 text-center">
                          {step.title}
                        </h3>
                        <p className="text-gray-600 text-center leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </AnimatedSection>
                );
              })}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
