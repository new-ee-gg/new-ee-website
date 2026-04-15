import { Link } from 'react-router';

export function CTA() {
  return (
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
  );
}
