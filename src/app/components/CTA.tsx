import { ArrowRight } from 'lucide-react';
import { AnimatedSection } from './AnimatedSection';

export function CTA() {
  return (
    <section id="unternehmen" className="py-32 bg-gradient-to-br from-[#ff3131] via-[#e02020] to-[#4B7FA3] relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-white rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-blue-400 rounded-full blur-3xl"></div>
      </div>

      <AnimatedSection className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 text-center">
        <h2 className="text-4xl md:text-5xl lg:text-6xl mb-8 text-white tracking-tight leading-[1.1]">
          Bereit für den nächsten Schritt?
        </h2>
        <p className="text-xl md:text-2xl text-white/95 mb-14 max-w-3xl mx-auto leading-relaxed">
          Lassen Sie uns gemeinsam Ihre berufliche Zukunft gestalten.
        </p>

        <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
          <a
            href="#kontakt"
            className="group px-10 py-4 bg-white text-[#ff3131] rounded-xl hover:bg-gray-50 transition-all duration-500 shadow-[0_16px_48px_-8px_rgba(0,0,0,0.3)] hover:shadow-[0_20px_64px_-8px_rgba(0,0,0,0.4)] hover:-translate-y-0.5 flex items-center justify-center gap-3"
          >
            <span>Als Bewerber:in starten</span>
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform duration-300" />
          </a>
          <a
            href="#kontakt"
            className="group px-10 py-4 bg-transparent text-white rounded-xl border-2 border-white/80 hover:bg-white hover:text-[#4B7FA3] hover:border-white transition-all duration-500 hover:shadow-[0_16px_48px_-8px_rgba(255,255,255,0.4)] hover:-translate-y-0.5 flex items-center justify-center gap-3"
          >
            <span>Als Unternehmen anfragen</span>
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform duration-300" />
          </a>
        </div>
      </AnimatedSection>
    </section>
  );
}
