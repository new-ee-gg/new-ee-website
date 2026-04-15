import { ArrowRight, Sparkles } from 'lucide-react';
import { AnimatedBackground } from './AnimatedBackground';

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-50/40 via-white to-red-50/40">
      <AnimatedBackground />

      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#ff3131]/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#4B7FA3]/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 py-32">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 mb-8 px-5 py-2.5 bg-white/90 backdrop-blur-sm text-[#ff3131] text-sm rounded-full border border-red-100/60 shadow-lg shadow-red-500/5">
            <Sparkles size={16} className="text-[#ff3131]" />
            <span>Ihre Personalvermittlung in München</span>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl mb-8 text-gray-900 tracking-tight leading-[1.1]">
            To change lives and build<br />
            a better working world
            <span className="block bg-gradient-to-r from-[#ff3131] via-[#ff5555] to-[#4B7FA3] bg-clip-text text-transparent mt-3">for everyone</span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-600 mb-14 max-w-3xl mx-auto leading-relaxed">
            Wir glauben an die Kraft der richtigen Verbindung. Seit Jahren bringen wir
            außergewöhnliche Talente mit innovativen Unternehmen zusammen und
            schaffen Partnerschaften, die nachhaltig erfolgreich sind.
          </p>

          <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
            <a
              href="#jobs"
              className="group relative px-10 py-4 bg-[#ff3131] text-white rounded-xl hover:bg-[#e02020] transition-all duration-500 shadow-[0_12px_32px_-8px_rgba(255,49,49,0.35)] hover:shadow-[0_16px_48px_-8px_rgba(255,49,49,0.45)] hover:-translate-y-0.5 flex items-center justify-center gap-3 overflow-hidden"
            >
              <span className="relative z-10">Karriere starten</span>
              <ArrowRight size={20} className="relative z-10 group-hover:translate-x-1 transition-transform duration-300" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#e02020] to-[#ff3131] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </a>
            <a
              href="#unternehmen"
              className="group px-10 py-4 bg-white/80 backdrop-blur-sm text-gray-900 rounded-xl border-2 border-gray-200/80 hover:border-[#4B7FA3] hover:text-[#4B7FA3] hover:bg-white transition-all duration-500 hover:shadow-[0_12px_32px_-8px_rgba(75,127,163,0.2)] hover:-translate-y-0.5 flex items-center justify-center gap-3"
            >
              <span>Talente finden</span>
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform duration-300" />
            </a>
          </div>

          {/* Trust Indicators */}
          <div className="mt-20 flex flex-wrap items-center justify-center gap-12 text-gray-500">
            <div className="text-center">
              <div className="text-3xl text-gray-900 mb-1">1000+</div>
              <div className="text-sm">Erfolgreiche Vermittlungen</div>
            </div>
            <div className="text-center">
              <div className="text-3xl text-gray-900 mb-1">150+</div>
              <div className="text-sm">Partner-Unternehmen</div>
            </div>
            <div className="text-center">
              <div className="text-3xl text-gray-900 mb-1">98%</div>
              <div className="text-sm">Zufriedenheit</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-gray-300/60 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-gradient-to-b from-[#ff3131] to-[#4B7FA3] rounded-full animate-pulse"></div>
        </div>
      </div>
    </section>
  );
}
