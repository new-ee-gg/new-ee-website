import { Link } from 'react-router';

export function PremiumFooter() {
  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="mx-auto max-w-[1400px] px-8 lg:px-16 py-20">
        <div className="grid md:grid-cols-5 gap-12 mb-16">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-baseline gap-1 mb-6">
              <span className="text-4xl text-[#ff3131]">new</span>
              <span className="text-4xl text-[#4B7FA3]">-ee</span>
            </div>
            <p className="text-lg text-gray-600 mb-6 max-w-sm italic">
              To change lives and build a better working world — for everyone
            </p>
            <p className="text-sm text-gray-500">
              Personalvermittlung München
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-sm tracking-widest uppercase text-gray-900 mb-6">
              Navigation
            </h3>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="text-gray-600 hover:text-gray-900 transition-colors">
                  Startseite
                </Link>
              </li>
              <li>
                <Link to="/jobs" className="text-gray-600 hover:text-gray-900 transition-colors">
                  Positionen
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-600 hover:text-gray-900 transition-colors">
                  Über uns
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-600 hover:text-gray-900 transition-colors">
                  Kontakt
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm tracking-widest uppercase text-gray-900 mb-6">
              Services
            </h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors">
                  Für Talente
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors">
                  Für Unternehmen
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors">
                  Karriereberatung
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm tracking-widest uppercase text-gray-900 mb-6">
              Kontakt
            </h3>
            <ul className="space-y-3 text-gray-600">
              <li>München, Deutschland</li>
              <li>
                <a href="mailto:info@new-ee.com" className="hover:text-gray-900 transition-colors">
                  info@new-ee.com
                </a>
              </li>
              <li>
                <a href="tel:+4989123456" className="hover:text-gray-900 transition-colors">
                  +49 89 123 456
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-sm text-gray-500">
            © {new Date().getFullYear()} New-ee. Alle Rechte vorbehalten.
          </div>
          <div className="flex gap-8 text-sm">
            <a href="#" className="text-gray-500 hover:text-gray-900 transition-colors">
              Impressum
            </a>
            <a href="#" className="text-gray-500 hover:text-gray-900 transition-colors">
              Datenschutz
            </a>
            <a href="#" className="text-gray-500 hover:text-gray-900 transition-colors">
              AGB
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
