import { Link, useParams } from 'react-router';
import { ArrowLeft, MapPin, Clock, Briefcase, Building2, Share2, Bookmark } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function JobDetailPage() {
  const { id } = useParams();

  return (
    <div className="min-h-screen bg-white">
      {/* Back Navigation */}
      <div className="border-b border-gray-200">
        <div className="mx-auto max-w-[1400px] px-8 lg:px-16 py-6">
          <Link
            to="/jobs"
            className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft size={18} />
            <span>Zurück zu allen Positionen</span>
          </Link>
        </div>
      </div>

      {/* Job Header */}
      <section className="border-b border-gray-200">
        <div className="mx-auto max-w-[1400px] px-8 lg:px-16 py-16">
          <div className="grid lg:grid-cols-3 gap-16">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-4 mb-6">
                <span className="px-3 py-1 bg-gray-100 text-xs tracking-widest uppercase text-gray-700">
                  Vollzeit
                </span>
                <span className="text-sm text-gray-500">Veröffentlicht vor 2 Tagen</span>
              </div>

              <h1 className="text-6xl text-gray-900 mb-6 leading-tight">
                Senior Frontend Developer
              </h1>

              <div className="flex items-center gap-8 text-lg text-gray-600 mb-8">
                <div className="flex items-center gap-2">
                  <Building2 size={20} />
                  <span>Tech Solutions GmbH</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin size={20} />
                  <span>München</span>
                </div>
                <div className="flex items-center gap-2">
                  <Briefcase size={20} />
                  <span>IT & Software</span>
                </div>
              </div>

              <div className="text-3xl text-gray-900 mb-2">65.000 – 85.000 €</div>
              <div className="text-gray-600">pro Jahr</div>
            </div>

            <div className="space-y-4">
              <button className="w-full py-4 bg-[#ff3131] text-white hover:bg-[#e02020] transition-colors">
                Jetzt bewerben
              </button>
              <button className="w-full py-4 border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white transition-all duration-300 flex items-center justify-center gap-2">
                <Bookmark size={18} />
                Position merken
              </button>
              <button className="w-full py-4 border border-gray-300 text-gray-900 hover:border-gray-900 transition-colors flex items-center justify-center gap-2">
                <Share2 size={18} />
                Teilen
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Job Content */}
      <section className="py-20">
        <div className="mx-auto max-w-[1400px] px-8 lg:px-16">
          <div className="grid lg:grid-cols-3 gap-16">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-12">
              {/* About */}
              <div>
                <h2 className="text-3xl text-gray-900 mb-6">Über die Position</h2>
                <div className="prose prose-lg max-w-none text-gray-600 space-y-4 leading-relaxed">
                  <p>
                    Wir suchen einen erfahrenen Senior Frontend Developer, der unser Team dabei unterstützt,
                    innovative und benutzerfreundliche Webanwendungen zu entwickeln. In dieser Rolle werden Sie
                    maßgeblich an der Gestaltung unserer digitalen Produkte beteiligt sein.
                  </p>
                  <p>
                    Als Teil unseres agilen Entwicklungsteams arbeiten Sie eng mit Designern, Backend-Entwicklern
                    und Product Managern zusammen, um erstklassige Lösungen zu schaffen, die unsere Nutzer begeistern.
                  </p>
                </div>
              </div>

              {/* Responsibilities */}
              <div>
                <h2 className="text-3xl text-gray-900 mb-6">Ihre Aufgaben</h2>
                <ul className="space-y-3 text-lg text-gray-600">
                  <li className="flex gap-3">
                    <span className="text-[#ff3131] mt-1">•</span>
                    <span>Entwicklung moderner Webanwendungen mit React, TypeScript und Next.js</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-[#ff3131] mt-1">•</span>
                    <span>Implementierung responsiver und barrierefreier Benutzeroberflächen</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-[#ff3131] mt-1">•</span>
                    <span>Optimierung der Performance und User Experience</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-[#ff3131] mt-1">•</span>
                    <span>Code Reviews und Mentoring von Junior-Entwicklern</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-[#ff3131] mt-1">•</span>
                    <span>Zusammenarbeit mit dem Design-Team zur Umsetzung von UI/UX-Konzepten</span>
                  </li>
                </ul>
              </div>

              {/* Requirements */}
              <div>
                <h2 className="text-3xl text-gray-900 mb-6">Ihr Profil</h2>
                <ul className="space-y-3 text-lg text-gray-600">
                  <li className="flex gap-3">
                    <span className="text-[#ff3131] mt-1">•</span>
                    <span>Mindestens 5 Jahre Erfahrung in der Frontend-Entwicklung</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-[#ff3131] mt-1">•</span>
                    <span>Fundierte Kenntnisse in React, TypeScript und modernen Web-Technologien</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-[#ff3131] mt-1">•</span>
                    <span>Erfahrung mit State Management (Redux, Zustand, etc.)</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-[#ff3131] mt-1">•</span>
                    <span>Kenntnisse in Testing (Jest, React Testing Library)</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-[#ff3131] mt-1">•</span>
                    <span>Verständnis für UX-Prinzipien und Responsive Design</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-[#ff3131] mt-1">•</span>
                    <span>Sehr gute Deutsch- und Englischkenntnisse</span>
                  </li>
                </ul>
              </div>

              {/* Benefits */}
              <div>
                <h2 className="text-3xl text-gray-900 mb-6">Was wir bieten</h2>
                <ul className="space-y-3 text-lg text-gray-600">
                  <li className="flex gap-3">
                    <span className="text-[#4B7FA3] mt-1">•</span>
                    <span>Attraktives Gehalt und leistungsbezogene Boni</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-[#4B7FA3] mt-1">•</span>
                    <span>Flexible Arbeitszeiten und Remote-Möglichkeiten</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-[#4B7FA3] mt-1">•</span>
                    <span>Modernes Arbeitsumfeld und neueste Technologien</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-[#4B7FA3] mt-1">•</span>
                    <span>Weiterbildungsmöglichkeiten und Konferenzbudget</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-[#4B7FA3] mt-1">•</span>
                    <span>Betriebliche Altersvorsorge und Gesundheitsangebote</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-[#4B7FA3] mt-1">•</span>
                    <span>Team-Events und kollegiale Unternehmenskultur</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Company Info */}
              <div className="border border-gray-200 p-8">
                <h3 className="text-xl text-gray-900 mb-6">Über das Unternehmen</h3>
                <div className="space-y-4 text-gray-600">
                  <p>
                    Tech Solutions GmbH ist ein führendes Unternehmen im Bereich digitaler Lösungen
                    mit Sitz in München.
                  </p>
                  <div className="pt-4 border-t border-gray-200 space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-500">Branche</span>
                      <span className="text-gray-900">IT & Software</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Größe</span>
                      <span className="text-gray-900">50-200 Mitarbeiter</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Standort</span>
                      <span className="text-gray-900">München</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact CTA */}
              <div className="bg-gray-900 text-white p-8">
                <h3 className="text-xl mb-4">Fragen zur Position?</h3>
                <p className="text-gray-400 mb-6">
                  Unser Team steht Ihnen gerne zur Verfügung.
                </p>
                <Link
                  to="/contact"
                  className="inline-block w-full py-3 bg-white text-gray-900 text-center hover:bg-gray-100 transition-colors"
                >
                  Kontakt aufnehmen
                </Link>
              </div>

              {/* Related Jobs */}
              <div>
                <h3 className="text-xl text-gray-900 mb-6">Ähnliche Positionen</h3>
                <div className="space-y-4">
                  {[
                    { title: 'Backend Developer', company: 'Tech Solutions GmbH' },
                    { title: 'Full Stack Engineer', company: 'Digital Systems' },
                    { title: 'React Developer', company: 'Web Agency' }
                  ].map((job, idx) => (
                    <Link
                      key={idx}
                      to={`/jobs/${idx + 10}`}
                      className="block p-4 border border-gray-200 hover:border-gray-900 transition-colors"
                    >
                      <div className="text-gray-900 mb-1">{job.title}</div>
                      <div className="text-sm text-gray-600">{job.company}</div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Application CTA */}
      <section className="border-t border-gray-200 bg-gray-50 py-16">
        <div className="mx-auto max-w-[1400px] px-8 lg:px-16">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-3xl text-gray-900 mb-2">Interessiert?</h3>
              <p className="text-lg text-gray-600">Bewerben Sie sich jetzt auf diese Position.</p>
            </div>
            <button className="px-12 py-4 bg-[#ff3131] text-white hover:bg-[#e02020] transition-colors">
              Jetzt bewerben
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
