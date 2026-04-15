import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Hero() {
  return (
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
  );
}
