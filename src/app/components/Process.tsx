const steps = [
  {
    number: '01',
    title: 'Erstkontakt & Kennenlernen',
    description: 'In einem unverbindlichen Gespräch lernen wir Sie und Ihre Ziele kennen.',
  },
  {
    number: '02',
    title: 'Analyse & Beratung',
    description: 'Wir analysieren Ihre Stärken und entwickeln gemeinsam eine Strategie.',
  },
  {
    number: '03',
    title: 'Aktive Vermittlung',
    description: 'Wir präsentieren Ihnen passende Möglichkeiten und bereiten Sie optimal vor.',
  },
  {
    number: '04',
    title: 'Erfolgreicher Start',
    description: 'Wir begleiten Sie beim Onboarding und stehen auch danach zur Verfügung.',
  },
];

export function Process() {
  return (
    <section className="bg-gray-50 py-24">
      <div className="mx-auto max-w-[1400px] px-8 lg:px-16">
        <div className="text-center mb-16">
          <div className="text-sm tracking-widest uppercase text-gray-600 mb-6">Prozess</div>
          <h2 className="text-5xl text-gray-900 mb-6">Wie wir arbeiten</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Transparenz und Vertrauen sind die Grundlage unserer Arbeit.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="bg-white p-10 border border-gray-200">
              <div className="text-5xl text-gray-300 mb-6">{step.number}</div>
              <h3 className="text-xl text-gray-900 mb-3">
                {step.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
