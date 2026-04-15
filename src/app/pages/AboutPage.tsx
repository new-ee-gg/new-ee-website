import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-gray-900 text-white py-32">
        <div className="mx-auto max-w-[1400px] px-8 lg:px-16">
          <div className="max-w-4xl">
            <div className="text-sm tracking-widest uppercase text-gray-400 mb-6">Über uns</div>
            <h1 className="text-7xl mb-8 leading-tight">
              To change lives and build a better working world
            </h1>
            <p className="text-2xl text-gray-400 leading-relaxed">
              Seit Jahren verbinden wir außergewöhnliche Talente mit führenden Unternehmen
              und schaffen nachhaltige Partnerschaften, die Karrieren transformieren.
            </p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-24">
        <div className="mx-auto max-w-[1400px] px-8 lg:px-16">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="relative h-[600px]">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1758518726869-01aff69a56e3?w=800&q=80"
                alt="Team meeting"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-6">
              <div className="text-sm tracking-widest uppercase text-gray-600">Unsere Mission</div>
              <h2 className="text-5xl text-gray-900 leading-tight">
                Eine bessere Arbeitswelt für alle gestalten
              </h2>
              <div className="space-y-4 text-xl text-gray-600 leading-relaxed">
                <p>
                  Wir glauben, dass jeder Mensch das Recht auf eine erfüllende berufliche Tätigkeit hat.
                  Unsere Mission ist es, Leben zu verändern – durch sinnstiftende Karrieren, die nicht nur
                  beruflich, sondern auch persönlich bereichern.
                </p>
                <p>
                  Bei uns steht der Mensch im Mittelpunkt. Wir investieren Zeit, um Sie wirklich kennenzulernen –
                  Ihre Stärken, Ihre Ziele, Ihre Werte. Nur so können wir die perfekte Verbindung schaffen,
                  die für alle Seiten funktioniert.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-gray-50 py-24">
        <div className="mx-auto max-w-[1400px] px-8 lg:px-16">
          <div className="text-center mb-20">
            <div className="text-sm tracking-widest uppercase text-gray-600 mb-6">Werte</div>
            <h2 className="text-5xl text-gray-900">Was uns antreibt</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-px bg-gray-200">
            {[
              {
                title: 'Exzellenz',
                description: 'Wir streben nach höchster Qualität in allem, was wir tun. Jede Vermittlung ist für uns eine Chance, außergewöhnliche Ergebnisse zu liefern.'
              },
              {
                title: 'Integrität',
                description: 'Ehrlichkeit und Transparenz sind die Grundlage unserer Arbeit. Wir bauen langfristige Beziehungen auf Vertrauen auf.'
              },
              {
                title: 'Partnerschaft',
                description: 'Wir sehen uns als Partner, nicht als Dienstleister. Ihr Erfolg ist unser Erfolg, und wir investieren in diese gemeinsame Vision.'
              }
            ].map((value, idx) => (
              <div key={idx} className="bg-white p-12">
                <h3 className="text-3xl text-gray-900 mb-4">{value.title}</h3>
                <p className="text-lg text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24">
        <div className="mx-auto max-w-[1400px] px-8 lg:px-16">
          <div className="text-center mb-20">
            <div className="text-sm tracking-widest uppercase text-gray-600 mb-6">Team</div>
            <h2 className="text-5xl text-gray-900 mb-6">Lernen Sie uns kennen</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Ein Team von erfahrenen Experten, die sich leidenschaftlich für Ihren Erfolg einsetzen.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                name: 'Dr. Anna Schmidt',
                role: 'Geschäftsführerin',
                image: 'https://images.unsplash.com/photo-1758518727888-ffa196002e59?w=600&q=80'
              },
              {
                name: 'Michael Weber',
                role: 'Senior Consultant',
                image: 'https://images.unsplash.com/photo-1758599543230-652cc6831d69?w=600&q=80'
              },
              {
                name: 'Sarah Müller',
                role: 'Head of Talent Acquisition',
                image: 'https://images.unsplash.com/photo-1758600587730-a11917c13b85?w=600&q=80'
              }
            ].map((member, idx) => (
              <div key={idx} className="group">
                <div className="relative h-[400px] mb-6 overflow-hidden">
                  <ImageWithFallback
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <h3 className="text-2xl text-gray-900 mb-2">{member.name}</h3>
                <p className="text-gray-600">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-gray-900 text-white py-24">
        <div className="mx-auto max-w-[1400px] px-8 lg:px-16">
          <div className="grid md:grid-cols-4 gap-12">
            {[
              { number: '1.000+', label: 'Erfolgreiche Vermittlungen' },
              { number: '150+', label: 'Partner-Unternehmen' },
              { number: '98%', label: 'Zufriedenheitsrate' },
              { number: '15+', label: 'Jahre Erfahrung' }
            ].map((stat, idx) => (
              <div key={idx} className="text-center">
                <div className="text-6xl mb-4">{stat.number}</div>
                <div className="text-sm tracking-widest uppercase text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="mx-auto max-w-[1400px] px-8 lg:px-16 text-center">
          <h2 className="text-5xl text-gray-900 mb-8">Bereit für den nächsten Schritt?</h2>
          <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
            Lassen Sie uns gemeinsam Ihre berufliche Zukunft gestalten.
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              to="/contact"
              className="inline-flex items-center gap-3 bg-[#ff3131] text-white px-8 py-4 hover:bg-[#e02020] transition-all duration-300"
            >
              <span>Kontakt aufnehmen</span>
              <ArrowRight size={18} />
            </Link>
            <Link
              to="/jobs"
              className="inline-flex items-center gap-3 border-2 border-gray-900 text-gray-900 px-8 py-4 hover:bg-gray-900 hover:text-white transition-all duration-300"
            >
              Jobs durchsuchen
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
