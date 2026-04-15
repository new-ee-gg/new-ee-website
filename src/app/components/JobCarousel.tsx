import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';

const featuredJobs = [
  {
    id: 1,
    title: 'Senior Frontend Entwickler',
    company: 'Tech Solutions GmbH',
    location: 'München',
    type: 'Vollzeit',
    salary: '65.000 – 85.000 €'
  },
  {
    id: 2,
    title: 'Projektmanager Bau',
    company: 'Bauwerk AG',
    location: 'München',
    type: 'Vollzeit',
    salary: '55.000 – 70.000 €'
  },
  {
    id: 3,
    title: 'Marketing Manager',
    company: 'Creative Media',
    location: 'München',
    type: 'Vollzeit',
    salary: '50.000 – 65.000 €'
  }
];

export function JobCarousel() {
  return (
    <section className="bg-gray-50 py-24">
      <div className="mx-auto max-w-[1400px] px-8 lg:px-16">
        <div className="flex items-end justify-between mb-16">
          <div>
            <div className="text-sm tracking-widest uppercase text-gray-600 mb-4">Featured</div>
            <h2 className="text-5xl text-gray-900">Ausgewählte Positionen</h2>
          </div>
          <Link to="/jobs" className="inline-flex items-center gap-2 text-[#ff3131] hover:gap-3 transition-all">
            Alle Positionen <ArrowRight size={18} />
          </Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-gray-200">
          {featuredJobs.map((job) => (
            <Link
              key={job.id}
              to={`/jobs/${job.id}`}
              className="group bg-white p-10 hover:bg-gray-900 transition-colors duration-500"
            >
              <div className="text-xs tracking-widest uppercase text-gray-500 group-hover:text-gray-400 mb-4">
                {job.type}
              </div>
              <h3 className="text-2xl text-gray-900 group-hover:text-white mb-2 transition-colors">
                {job.title}
              </h3>
              <div className="text-gray-600 group-hover:text-gray-300 mb-6 transition-colors">
                {job.company}
              </div>
              <div className="flex items-center justify-between pt-6 border-t border-gray-200 group-hover:border-gray-700">
                <span className="text-sm text-gray-500 group-hover:text-gray-400">{job.location}</span>
                <span className="text-sm text-[#ff3131] group-hover:text-white">{job.salary}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
