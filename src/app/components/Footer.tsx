export function Footer() {
  return (
    <footer id="kontakt" className="bg-gray-900 text-white py-20 relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-[#ff3131] rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-[#4B7FA3] rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div>
            <div className="flex items-baseline gap-1 mb-5">
              <span className="text-4xl text-[#ff3131] tracking-[-0.02em]">new</span>
              <span className="text-4xl text-[#4B7FA3] tracking-[-0.02em]">-ee</span>
            </div>
            <p className="text-gray-400 italic mb-5 leading-relaxed">
              To change lives and build a better working world — for everyone
            </p>
            <p className="text-sm text-gray-500">
              Personalvermittlung München
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-sm uppercase tracking-wider mb-5 text-gray-400">
              Navigation
            </h3>
            <ul className="space-y-3">
              <li>
                <a href="#jobs" className="text-gray-300 hover:text-white transition-colors duration-300 relative group">
                  Startseite
                  <span className="absolute bottom-0 left-0 w-0 group-hover:w-full h-[1px] bg-white transition-all duration-300"></span>
                </a>
              </li>
              <li>
                <a href="#jobs" className="text-gray-300 hover:text-white transition-colors duration-300 relative group">
                  Jobs
                  <span className="absolute bottom-0 left-0 w-0 group-hover:w-full h-[1px] bg-white transition-all duration-300"></span>
                </a>
              </li>
              <li>
                <a href="#talente" className="text-gray-300 hover:text-white transition-colors duration-300 relative group">
                  Für Talente
                  <span className="absolute bottom-0 left-0 w-0 group-hover:w-full h-[1px] bg-white transition-all duration-300"></span>
                </a>
              </li>
              <li>
                <a href="#unternehmen" className="text-gray-300 hover:text-white transition-colors duration-300 relative group">
                  Für Unternehmen
                  <span className="absolute bottom-0 left-0 w-0 group-hover:w-full h-[1px] bg-white transition-all duration-300"></span>
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-sm uppercase tracking-wider mb-5 text-gray-400">
              Rechtliches
            </h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors duration-300 relative group">
                  Impressum
                  <span className="absolute bottom-0 left-0 w-0 group-hover:w-full h-[1px] bg-white transition-all duration-300"></span>
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors duration-300 relative group">
                  Datenschutz
                  <span className="absolute bottom-0 left-0 w-0 group-hover:w-full h-[1px] bg-white transition-all duration-300"></span>
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm uppercase tracking-wider mb-5 text-gray-400">
              Kontakt
            </h3>
            <ul className="space-y-3">
              <li className="text-gray-300">
                München, Deutschland
              </li>
              <li>
                <a href="mailto:info@new-ee.com" className="text-gray-300 hover:text-white transition-colors duration-300 relative group">
                  info@new-ee.com
                  <span className="absolute bottom-0 left-0 w-0 group-hover:w-full h-[1px] bg-white transition-all duration-300"></span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-gray-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} New-ee. Alle Rechte vorbehalten.
          </p>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-[#ff3131]"></div>
            <div className="w-2 h-2 rounded-full bg-[#4B7FA3]"></div>
            <div className="w-2 h-2 rounded-full bg-gray-600"></div>
          </div>
        </div>
      </div>
    </footer>
  );
}
