import { CheckCircle, Users, Clock, MapPin } from 'lucide-react';

const features = [
  {
    icon: CheckCircle,
    title: 'Präzises Matching',
    description: 'Wir finden nicht nur einen Job für Sie, sondern die richtige Herausforderung, die zu Ihren Fähigkeiten und Zielen passt.',
  },
  {
    icon: Users,
    title: 'Individuelle Begleitung',
    description: 'Von der ersten Kontaktaufnahme bis zum erfolgreichen Onboarding – wir sind für Sie da.',
  },
  {
    icon: Clock,
    title: 'Schnelle Prozesse',
    description: 'Ihre Zeit ist wertvoll. Wir garantieren kurze Reaktionszeiten und transparente Kommunikation.',
  },
  {
    icon: MapPin,
    title: 'München Expertise',
    description: 'Tiefes Verständnis des Münchner Arbeitsmarktes und exzellente Kontakte zu führenden Unternehmen.',
  },
];

export function Features() {
  return (
    <section className="border-y border-gray-200 bg-white py-24">
      <div className="mx-auto max-w-[1400px] px-8 lg:px-16">
        <div className="text-center mb-16">
          <div className="text-sm tracking-widest uppercase text-gray-600 mb-6">Unsere Stärken</div>
          <h2 className="text-5xl text-gray-900">Was uns auszeichnet</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="text-center">
                <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center border border-gray-300">
                  <Icon size={24} className="text-gray-900" />
                </div>
                <h3 className="text-xl text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
