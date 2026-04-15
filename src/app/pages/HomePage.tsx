import { Link } from 'react-router';
import { ArrowRight, Search } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section - Editorial Layout */}
      <section className="relative bg-white">
        <div className="mx-auto max-w-[1400px] px-8 lg:px-16">
          <div className="grid lg:grid-cols-2 gap-16 items-center min-h-[85vh] py-20">
            {/* Left Content */}
            <div className="space-y-8">
              <div className="inline-block px-4 py-1.5 bg-gray-100 text-xs tracking-widest uppercase text-gray-700">
                München · Deutschland
              </div>

              <h1 className="text-6xl lg:text-7xl leading-[1.05] tracking-tight text-gray-900">
                To change lives and build a better working world
              </h1>

              <p className="text-xl text-gray-600 leading-relaxed max-w-xl">
                Wir verbinden außergewöhnliche Talente mit führenden Unternehmen.
                Seit Jahren schaffen wir nachhaltige Partnerschaften, die Karrieren transformieren.
              </p>

              <div className="flex gap-4 pt-4">
                <Link
                  to="/jobs"
                  className="group inline-flex items-center gap-3 bg-[#ff3131] text-white px-8 py-4 hover:bg-[#e02020] transition-all duration-300"
                >
                  <span>Stellenangebote</span>
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-3 border-2 border-gray-900 text-gray-900 px-8 py-4 hover:bg-gray-900 hover:text-white transition-all duration-300"
                >
                  Über uns
                </Link>
              </div>
            </div>

            {/* Right Image */}
            <div className="relative lg:h-[600px]">
              <div className="absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-50"></div>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1758518729685-f88df7890776?w=1200&q=80"
                alt="Business professionals"
                className="relative w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-y border-gray-200 bg-white">
        <div className="mx-auto max-w-[1400px] px-8 lg:px-16 py-16">
          <div className="grid grid-cols-3 divide-x divide-gray-200">
            <div className="text-center px-8">
              <div className="text-5xl text-gray-900 mb-2">1.000+</div>
              <div className="text-sm tracking-widest uppercase text-gray-600">Erfolgreiche Vermittlungen</div>
            </div>
            <div className="text-center px-8">
              <div className="text-5xl text-gray-900 mb-2">150+</div>
              <div className="text-sm tracking-widest uppercase text-gray-600">Partner-Unternehmen</div>
            </div>
            <div className="text-center px-8">
              <div className="text-5xl text-gray-900 mb-2">98%</div>
              <div className="text-sm tracking-widest uppercase text-gray-600">Zufriedenheitsrate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Positions */}
      <section className="bg-gray-50 py-24">
        <div className="mx-auto max-w-[1400px] px-8 lg:px-16">
          <div className="flex items-end justify-between mb-16">
            <div>
              <div className="text-sm tracking-widest uppercase text-gray-600 mb-4">Featured</div>
              <h2 className="text-5xl text-gray-900">Ausgewählte Positionen</h2>
            </div>
            <Link to="/jobs" className="inline-flex items-center gap-2 text-[#ff3131] hover:gap-3 transition-all">
              Alle Positionen <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-gray-200">
            {[
              {
                title: 'Senior Frontend Developer',
                company: 'Tech Solutions GmbH',
                location: 'München',
                type: 'Vollzeit',
                salary: '65.000 – 85.000 €'
              },
              {
                title: 'Projektmanager Bau',
                company: 'Bauwerk AG',
                location: 'München',
                type: 'Vollzeit',
                salary: '55.000 – 70.000 €'
              },
              {
                title: 'Marketing Manager',
                company: 'Creative Media',
                location: 'München',
                type: 'Vollzeit',
                salary: '50.000 – 65.000 €'
              }
            ].map((job, idx) => (
              <Link
                key={idx}
                to={`/jobs/${idx + 1}`}
                className="group bg-white p-10 hover:bg-gray-900 transition-colors duration-500"
              >
                <div className="text-xs tracking-widest uppercase text-gray-500 group-hover:text-gray-400 mb-4">
                  {job.type}
                </div>
                <h3 className="text-2xl text-gray-900 group-hover:text-white mb-2 transition-colors">
                  {job.title}
                </h3>
                <div className="text-gray-600 group-hover:text-gray-300 mb-6 transition-colors">
                  {job.company}
                </div>
                <div className="flex items-center justify-between pt-6 border-t border-gray-200 group-hover:border-gray-700">
                  <span className="text-sm text-gray-500 group-hover:text-gray-400">{job.location}</span>
                  <span className="text-sm text-[#ff3131] group-hover:text-white">{job.salary}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Content */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-[1400px] px-8 lg:px-16">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="relative h-[500px]">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1774853094610-89be6f1a7690?w=800&q=80"
                alt="Modern office"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-6">
              <div className="text-sm tracking-widest uppercase text-gray-600">Unsere Mission</div>
              <h2 className="text-5xl text-gray-900 leading-tight">
                Eine bessere Arbeitswelt für alle gestalten
              </h2>
              <div className="space-y-4 text-lg text-gray-600 leading-relaxed">
                <p>
                  Wir glauben, dass jeder Mensch das Recht auf eine erfüllende berufliche Tätigkeit hat.
                  Unsere Mission ist es, Leben zu verändern – durch sinnstiftende Karrieren, die nicht nur
                  beruflich, sondern auch persönlich bereichern.
                </p>
                <p>
                  Bei uns steht der Mensch im Mittelpunkt. Wir investieren Zeit, um Sie wirklich kennenzulernen –
                  Ihre Stärken, Ihre Ziele, Ihre Werte. Nur so können wir die perfekte Verbindung schaffen.
                </p>
              </div>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-gray-900 hover:gap-3 transition-all pt-4"
              >
                Mehr erfahren <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gray-900 text-white py-24">
        <div className="mx-auto max-w-[1400px] px-8 lg:px-16 text-center">
          <h2 className="text-5xl mb-8">Bereit für den nächsten Schritt?</h2>
          <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
            Lassen Sie uns gemeinsam Ihre berufliche Zukunft gestalten.
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              to="/contact"
              className="inline-flex items-center gap-3 bg-white text-gray-900 px-8 py-4 hover:bg-gray-100 transition-all duration-300"
            >
              Kontakt aufnehmen
            </Link>
            <Link
              to="/jobs"
              className="inline-flex items-center gap-3 border-2 border-white text-white px-8 py-4 hover:bg-white hover:text-gray-900 transition-all duration-300"
            >
              Jobs durchsuchen
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
