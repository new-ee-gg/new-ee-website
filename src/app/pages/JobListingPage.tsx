import { useState } from 'react';
import { Link } from 'react-router';
import { Search, MapPin, Briefcase, Building2, SlidersHorizontal } from 'lucide-react';

const jobs = [
  {
    id: 1,
    title: 'Senior Frontend Developer',
    company: 'Tech Solutions GmbH',
    location: 'München',
    type: 'Vollzeit',
    industry: 'IT & Software',
    salary: '65.000 – 85.000 €',
    posted: 'Vor 2 Tagen',
    description: 'Wir suchen einen erfahrenen Frontend-Entwickler mit React-Kenntnissen für unser innovatives Team.'
  },
  {
    id: 2,
    title: 'Projektmanager Bau',
    company: 'Bauwerk AG',
    location: 'München',
    type: 'Vollzeit',
    industry: 'Bauwesen',
    salary: '55.000 – 70.000 €',
    posted: 'Vor 3 Tagen',
    description: 'Leitung von Bauprojekten von der Planung bis zur Fertigstellung in einem renommierten Unternehmen.'
  },
  {
    id: 3,
    title: 'Marketing Manager',
    company: 'Creative Media',
    location: 'München',
    type: 'Vollzeit',
    industry: 'Marketing',
    salary: '50.000 – 65.000 €',
    posted: 'Vor 5 Tagen',
    description: 'Entwicklung und Umsetzung innovativer Marketingstrategien für führende Brands.'
  },
  {
    id: 4,
    title: 'UX/UI Designer',
    company: 'Digital Design Studio',
    location: 'München',
    type: 'Teilzeit',
    industry: 'Design',
    salary: '45.000 – 60.000 €',
    posted: 'Vor 1 Woche',
    description: 'Gestaltung benutzerfreundlicher digitaler Erlebnisse für verschiedene Plattformen.'
  },
  {
    id: 5,
    title: 'Maschinenbauingenieur',
    company: 'Industrie Tech',
    location: 'München',
    type: 'Vollzeit',
    industry: 'Maschinenbau',
    salary: '60.000 – 75.000 €',
    posted: 'Vor 1 Woche',
    description: 'Entwicklung und Optimierung von Produktionsanlagen in einem technologieführenden Umfeld.'
  },
  {
    id: 6,
    title: 'Financial Analyst',
    company: 'Finance Pro GmbH',
    location: 'München',
    type: 'Vollzeit',
    industry: 'Finanzen',
    salary: '55.000 – 70.000 €',
    posted: 'Vor 2 Wochen',
    description: 'Durchführung von Finanzanalysen und Beratung des Managements bei strategischen Entscheidungen.'
  }
];

export function JobListingPage() {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="min-h-screen bg-white">
      {/* Page Header */}
      <section className="bg-gray-900 text-white py-20">
        <div className="mx-auto max-w-[1400px] px-8 lg:px-16">
          <div className="max-w-3xl">
            <div className="text-sm tracking-widest uppercase text-gray-400 mb-6">Karriere</div>
            <h1 className="text-6xl mb-6">Stellenangebote</h1>
            <p className="text-xl text-gray-400">
              {jobs.length} offene Positionen in München und Umgebung
            </p>
          </div>
        </div>
      </section>

      {/* Search Bar */}
      <section className="border-b border-gray-200 bg-white sticky top-20 z-40">
        <div className="mx-auto max-w-[1400px] px-8 lg:px-16 py-8">
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Position, Unternehmen, Keyword..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-4 border border-gray-300 focus:outline-none focus:border-gray-900 transition-colors"
              />
            </div>
            <button className="flex items-center gap-2 px-6 py-4 border border-gray-300 hover:border-gray-900 transition-colors">
              <SlidersHorizontal size={20} />
              <span>Filter</span>
            </button>
            <button className="px-8 py-4 bg-[#ff3131] text-white hover:bg-[#e02020] transition-colors">
              Suchen
            </button>
          </div>
        </div>
      </section>

      {/* Job Listings */}
      <section className="py-16">
        <div className="mx-auto max-w-[1400px] px-8 lg:px-16">
          <div className="space-y-px bg-gray-200">
            {jobs.map((job) => (
              <Link
                key={job.id}
                to={`/jobs/${job.id}`}
                className="group block bg-white p-10 hover:bg-gray-50 transition-colors duration-300"
              >
                <div className="flex items-start justify-between gap-8">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-3">
                      <span className="text-xs tracking-widest uppercase text-gray-500">
                        {job.posted}
                      </span>
                      <span className="text-xs tracking-widest uppercase text-gray-500">
                        {job.type}
                      </span>
                    </div>

                    <h3 className="text-3xl text-gray-900 mb-3 group-hover:text-[#ff3131] transition-colors">
                      {job.title}
                    </h3>

                    <div className="flex items-center gap-6 text-gray-600 mb-4">
                      <div className="flex items-center gap-2">
                        <Building2 size={16} />
                        <span>{job.company}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin size={16} />
                        <span>{job.location}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Briefcase size={16} />
                        <span>{job.industry}</span>
                      </div>
                    </div>

                    <p className="text-gray-600 leading-relaxed max-w-3xl">
                      {job.description}
                    </p>
                  </div>

                  <div className="text-right">
                    <div className="text-2xl text-gray-900 mb-2">{job.salary}</div>
                    <div className="text-sm text-gray-500">pro Jahr</div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-16">
            <button className="px-12 py-4 border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white transition-all duration-300">
              Weitere Positionen laden
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
