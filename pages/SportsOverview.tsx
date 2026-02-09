
import React from 'react';
import { Link } from 'react-router-dom';
import { SPORTS_DATA } from '../constants';
import { ChevronRight } from 'lucide-react';

const SportsOverview: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-3xl mb-16">
        <h1 className="text-5xl font-black mb-6 text-gray-900">UNSERE SPORTARTEN</h1>
        <p className="text-xl text-gray-600 leading-relaxed">
          Vielfalt ist unsere Stärke. Der SV Fronberg bietet eine breite Palette an sportlichen Aktivitäten für jedes Alter und jedes Leistungsniveau.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {SPORTS_DATA.map((sport) => (
          <Link key={sport.id} to={`/sportarten/${sport.id}`} className="flex flex-col md:flex-row bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100 group">
            <div className="w-full md:w-1/3 h-64 md:h-auto">
              <img src={sport.imageUrl} alt={sport.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="p-8 md:w-2/3 flex flex-col justify-between">
              <div>
                <div className="text-4xl mb-4">{sport.icon}</div>
                <h3 className="text-2xl font-bold mb-4 text-gray-900 group-hover:text-green-600 transition-colors">{sport.name}</h3>
                <p className="text-gray-600 mb-6">{sport.description}</p>
              </div>
              <div className="flex items-center text-green-600 font-bold group-hover:translate-x-2 transition-transform">
                Mehr erfahren <ChevronRight size={20} className="ml-1" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default SportsOverview;
