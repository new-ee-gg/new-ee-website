import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Vision() {
  return (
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
  );
}
