import { ImageWithFallback } from './figma/ImageWithFallback';
import { AnimatedSection } from './AnimatedSection';

export function Vision() {
  return (
    <section id="ueber-uns" className="py-28 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-gradient-to-br from-[#ff3131]/10 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-gradient-to-br from-[#4B7FA3]/10 to-transparent rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        <AnimatedSection>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <div className="inline-flex items-center gap-2 mb-6 px-5 py-2.5 bg-white/90 backdrop-blur-sm text-[#ff3131] text-sm rounded-full border border-red-100/60 shadow-lg shadow-red-500/5">
                <span>Unsere Vision</span>
              </div>
              <h2 className="text-4xl md:text-5xl mb-8 text-gray-900 tracking-tight leading-[1.1]">
                Eine bessere Arbeitswelt<br />für alle gestalten
              </h2>

              <div className="space-y-5 text-lg text-gray-600 mb-10 leading-relaxed">
                <p>
                  Wir glauben, dass jeder Mensch das Recht auf eine erfüllende
                  berufliche Tätigkeit hat. Unsere Mission ist es, Leben zu verändern
                  – durch sinnstiftende Karrieren, die nicht nur beruflich, sondern
                  auch persönlich bereichern.
                </p>
                <p>
                  Bei uns steht der Mensch im Mittelpunkt. Wir investieren Zeit, um
                  Sie wirklich kennenzulernen – Ihre Stärken, Ihre Ziele, Ihre Werte.
                  Nur so können wir die perfekte Verbindung schaffen, die für alle
                  Seiten funktioniert.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-8">
                <div className="text-center lg:text-left">
                  <div className="text-4xl md:text-5xl text-[#ff3131] mb-2 tracking-tight">100%</div>
                  <div className="text-sm text-gray-600 uppercase tracking-wide leading-tight">Persönliche<br />Beratung</div>
                </div>
                <div className="text-center lg:text-left">
                  <div className="text-4xl md:text-5xl text-[#4B7FA3] mb-2 tracking-tight">München</div>
                  <div className="text-sm text-gray-600 uppercase tracking-wide leading-tight">Lokales<br />Netzwerk</div>
                </div>
                <div className="text-center lg:text-left">
                  <div className="text-4xl md:text-5xl text-[#ff3131] mb-2 tracking-tight">24h</div>
                  <div className="text-sm text-gray-600 uppercase tracking-wide leading-tight">Rückmeldung</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden shadow-[0_24px_64px_-12px_rgba(0,0,0,0.2)]">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80"
                  alt="Team collaboration"
                  className="w-full h-[550px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"></div>
              </div>
              <div className="absolute -bottom-8 -left-8 w-64 h-64 bg-[#ff3131] rounded-3xl opacity-10 blur-3xl"></div>
              <div className="absolute -top-8 -right-8 w-64 h-64 bg-[#4B7FA3] rounded-3xl opacity-10 blur-3xl"></div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
