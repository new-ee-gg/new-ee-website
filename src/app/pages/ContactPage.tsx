import { Mail, Phone, MapPin, Send } from 'lucide-react';

export function ContactPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-gray-900 text-white py-32">
        <div className="mx-auto max-w-[1400px] px-8 lg:px-16">
          <div className="max-w-3xl">
            <div className="text-sm tracking-widest uppercase text-gray-400 mb-6">Kontakt</div>
            <h1 className="text-7xl mb-8 leading-tight">Lassen Sie uns sprechen</h1>
            <p className="text-2xl text-gray-400 leading-relaxed">
              Wir freuen uns auf Ihre Nachricht und unterstützen Sie gerne bei Ihren beruflichen Zielen.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-24">
        <div className="mx-auto max-w-[1400px] px-8 lg:px-16">
          <div className="grid lg:grid-cols-5 gap-16">
            {/* Contact Form */}
            <div className="lg:col-span-3">
              <div className="mb-12">
                <h2 className="text-4xl text-gray-900 mb-4">Schreiben Sie uns</h2>
                <p className="text-lg text-gray-600">
                  Füllen Sie das Formular aus, und wir melden uns innerhalb von 24 Stunden bei Ihnen.
                </p>
              </div>

              <form className="space-y-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <label htmlFor="firstName" className="block text-sm tracking-widest uppercase text-gray-700 mb-3">
                      Vorname *
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      required
                      className="w-full px-0 py-4 border-0 border-b-2 border-gray-300 focus:border-gray-900 focus:outline-none transition-colors bg-transparent"
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm tracking-widest uppercase text-gray-700 mb-3">
                      Nachname *
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      required
                      className="w-full px-0 py-4 border-0 border-b-2 border-gray-300 focus:border-gray-900 focus:outline-none transition-colors bg-transparent"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <label htmlFor="email" className="block text-sm tracking-widest uppercase text-gray-700 mb-3">
                      E-Mail *
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      className="w-full px-0 py-4 border-0 border-b-2 border-gray-300 focus:border-gray-900 focus:outline-none transition-colors bg-transparent"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm tracking-widest uppercase text-gray-700 mb-3">
                      Telefon
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      className="w-full px-0 py-4 border-0 border-b-2 border-gray-300 focus:border-gray-900 focus:outline-none transition-colors bg-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm tracking-widest uppercase text-gray-700 mb-3">
                    Betreff *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    required
                    className="w-full px-0 py-4 border-0 border-b-2 border-gray-300 focus:border-gray-900 focus:outline-none transition-colors bg-transparent"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm tracking-widest uppercase text-gray-700 mb-3">
                    Nachricht *
                  </label>
                  <textarea
                    id="message"
                    rows={6}
                    required
                    className="w-full px-0 py-4 border-0 border-b-2 border-gray-300 focus:border-gray-900 focus:outline-none transition-colors bg-transparent resize-none"
                  />
                </div>

                <div className="pt-6">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-3 bg-[#ff3131] text-white px-12 py-4 hover:bg-[#e02020] transition-colors"
                  >
                    <span>Nachricht senden</span>
                    <Send size={18} />
                  </button>
                </div>
              </form>
            </div>

            {/* Contact Info */}
            <div className="lg:col-span-2 space-y-12">
              <div>
                <h3 className="text-2xl text-gray-900 mb-8">Kontaktinformationen</h3>
                <div className="space-y-8">
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center border border-gray-300">
                      <Mail size={20} className="text-gray-600" />
                    </div>
                    <div>
                      <div className="text-sm tracking-widest uppercase text-gray-600 mb-2">E-Mail</div>
                      <a href="mailto:info@new-ee.com" className="text-lg text-gray-900 hover:text-[#ff3131] transition-colors">
                        info@new-ee.com
                      </a>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center border border-gray-300">
                      <Phone size={20} className="text-gray-600" />
                    </div>
                    <div>
                      <div className="text-sm tracking-widest uppercase text-gray-600 mb-2">Telefon</div>
                      <a href="tel:+4989123456" className="text-lg text-gray-900 hover:text-[#ff3131] transition-colors">
                        +49 89 123 456
                      </a>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center border border-gray-300">
                      <MapPin size={20} className="text-gray-600" />
                    </div>
                    <div>
                      <div className="text-sm tracking-widest uppercase text-gray-600 mb-2">Adresse</div>
                      <div className="text-lg text-gray-900">
                        Maximilianstraße 1<br />
                        80539 München<br />
                        Deutschland
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-8 border-t border-gray-200">
                <h3 className="text-xl text-gray-900 mb-4">Öffnungszeiten</h3>
                <div className="space-y-2 text-gray-600">
                  <div className="flex justify-between">
                    <span>Montag – Freitag</span>
                    <span className="text-gray-900">09:00 – 18:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Samstag – Sonntag</span>
                    <span className="text-gray-900">Geschlossen</span>
                  </div>
                </div>
              </div>

              <div className="bg-gray-900 text-white p-8">
                <h3 className="text-xl mb-4">Für Bewerber</h3>
                <p className="text-gray-400 mb-6">
                  Sie suchen eine neue berufliche Herausforderung? Senden Sie uns Ihre Unterlagen.
                </p>
                <a
                  href="mailto:bewerbung@new-ee.com"
                  className="inline-block w-full py-3 bg-white text-gray-900 text-center hover:bg-gray-100 transition-colors"
                >
                  Bewerbung senden
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section (placeholder) */}
      <section className="h-[500px] bg-gray-100 border-t border-gray-200">
        <div className="w-full h-full flex items-center justify-center text-gray-400">
          <div className="text-center">
            <MapPin size={48} className="mx-auto mb-4" />
            <div className="text-lg">München, Deutschland</div>
          </div>
        </div>
      </section>
    </div>
  );
}
