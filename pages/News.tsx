
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { NEWS_DATA } from '../constants';
import { Calendar, Tag, ArrowLeft, ArrowRight } from 'lucide-react';

const News: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const newsItem = id ? NEWS_DATA.find(n => n.id === id) : null;

  if (id && !newsItem) {
    return (
      <div className="container mx-auto px-4 py-24 text-center">
        <h1 className="text-3xl font-bold mb-4">Beitrag nicht gefunden</h1>
        <Link to="/news" className="text-green-600 font-bold hover:underline">Zurück zum News-Archiv</Link>
      </div>
    );
  }

  if (newsItem) {
    return (
      <div className="container mx-auto px-4 py-16 max-w-4xl">
        <Link to="/news" className="text-green-600 font-bold flex items-center mb-12 hover:underline">
          <ArrowLeft className="mr-2" size={20} /> Zurück zur Übersicht
        </Link>
        <div className="mb-8">
           <span className="bg-green-100 text-green-700 text-sm font-bold px-4 py-2 rounded-full uppercase tracking-wider">{newsItem.category}</span>
        </div>
        <h1 className="text-4xl md:text-6xl font-black text-gray-900 mb-8 leading-tight">{newsItem.title}</h1>
        <div className="flex items-center space-x-6 text-gray-400 mb-12">
          <div className="flex items-center"><Calendar size={18} className="mr-2" /> {newsItem.date}</div>
          <div className="flex items-center"><Tag size={18} className="mr-2" /> {newsItem.category}</div>
        </div>
        <img src={newsItem.imageUrl} alt={newsItem.title} className="w-full h-auto rounded-[3rem] shadow-2xl mb-12" />
        <div className="prose prose-xl max-w-none text-gray-700 leading-loose">
          <p className="text-2xl font-medium text-gray-900 mb-8">{newsItem.excerpt}</p>
          <p>{newsItem.content}</p>
          <p className="mt-8">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-3xl mb-16">
        <h1 className="text-5xl font-black mb-6 text-gray-900">NEWS & AKTUELLES</h1>
        <p className="text-xl text-gray-600 leading-relaxed">
          Alle Neuigkeiten rund um den SV Fronberg. Spielberichte, Ankündigungen und Einblicke in unser Vereinsleben.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
        {NEWS_DATA.map((news) => (
          <div key={news.id} className="bg-white rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100 group flex flex-col h-full">
            <div className="h-64 overflow-hidden relative">
              <img src={news.imageUrl} alt={news.title} className="w-full h-full object-cover transition-transform group-hover:scale-110 duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              <span className="absolute top-6 left-6 bg-green-600 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg">{news.category}</span>
            </div>
            <div className="p-10 flex flex-col flex-grow">
              <p className="text-sm text-gray-400 font-medium mb-4 flex items-center"><Calendar size={14} className="mr-2" /> {news.date}</p>
              <h3 className="text-2xl font-bold mb-6 text-gray-900 group-hover:text-green-600 transition-colors leading-snug">{news.title}</h3>
              <p className="text-gray-600 mb-10 line-clamp-3 text-lg leading-relaxed">{news.excerpt}</p>
              <div className="mt-auto">
                <Link to={`/news/${news.id}`} className="inline-flex items-center text-green-600 font-black text-lg group-hover:translate-x-2 transition-transform">
                  Weiterlesen <ArrowRight className="ml-2" size={20} />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default News;
