import { Link } from 'react-router';
import { Search } from 'lucide-react';

const industries = [
  'Alle Branchen',
  'IT & Software',
  'Ingenieurwesen',
  'Bauwesen',
  'Gesundheitswesen',
  'Finanzen & Versicherungen',
  'Marketing & Werbung',
  'Einzelhandel',
  'Gastronomie & Tourismus',
  'Bildung & Forschung',
  'Logistik & Transport',
  'Automotive',
  'Maschinenbau',
  'Chemie & Pharma',
  'Energie & Umwelt',
];

export function JobSearch() {
  return (
    <section className="bg-gray-50 py-20">
      <div className="mx-auto max-w-[1400px] px-8 lg:px-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl text-gray-900 mb-4">Stellen finden</h2>
            <p className="text-lg text-gray-600">
              Durchsuchen Sie unsere aktuellen Positionen
            </p>
          </div>

          <div className="bg-white border border-gray-200 p-8">
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm tracking-widest uppercase text-gray-700 mb-3">
                  Position / Keyword
                </label>
                <input
                  type="text"
                  placeholder="z.B. Entwickler"
                  className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-gray-900 transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm tracking-widest uppercase text-gray-700 mb-3">
                  Ort
                </label>
                <input
                  type="text"
                  placeholder="München"
                  className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-gray-900 transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm tracking-widest uppercase text-gray-700 mb-3">
                  Branche
                </label>
                <select className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-gray-900 transition-colors appearance-none bg-white">
                  {industries.map((industry) => (
                    <option key={industry} value={industry}>
                      {industry}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm tracking-widest uppercase text-gray-700 mb-3">
                  Vertragsart
                </label>
                <select className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-gray-900 transition-colors appearance-none bg-white">
                  <option>Alle</option>
                  <option>Vollzeit</option>
                  <option>Teilzeit</option>
                  <option>Freiberuflich</option>
                  <option>Minijob</option>
                  <option>Ausbildung</option>
                  <option>Praktikum</option>
                </select>
              </div>
            </div>

            <Link
              to="/jobs"
              className="w-full py-4 bg-[#ff3131] text-white hover:bg-[#e02020] transition-colors flex items-center justify-center gap-2"
            >
              <Search size={20} />
              Suchen
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
