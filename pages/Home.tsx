
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Users, Trophy, Star, ChevronRight } from 'lucide-react';
import { SPORTS_DATA, NEWS_DATA, ACHIEVEMENTS_DATA } from '../constants';

const Home: React.FC = () => {
  return (
    <div className="space-y-24 pb-24">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/fronberghero/1920/1080" 
            alt="SV Fronberg Sportanlage" 
            className="w-full h-full object-cover brightness-50"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-green-900/60 to-transparent"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10 text-white">
          <div className="max-w-3xl">
            <span className="inline-block bg-green-600 text-sm font-bold tracking-widest px-4 py-2 rounded-full mb-6 animate-bounce">
              GRÜN & WEISS EIN LEBEN LANG
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
              SV Fronberg <br /><span className="text-green-500">Schreiersgrün e.V.</span>
            </h1>
            <p className="text-xl md:text-2xl mb-10 text-gray-200 font-medium">
              Seit 1910 die Heimat für Sportbegeisterte im Herzen des Vogtlands. Werde Teil unserer Gemeinschaft!
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
              <Link to="/mitgliedschaft" className="bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-10 rounded-xl flex items-center justify-center transition-all transform hover:scale-105 shadow-xl">
                Mitglied werden <ArrowRight className="ml-2" size={20} />
              </Link>
              <Link to="/sportarten" className="bg-white/10 backdrop-blur-md border-2 border-white/20 hover:bg-white/20 text-white font-bold py-4 px-10 rounded-xl flex items-center justify-center transition-all">
                Unsere Sportarten
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats / Highlight Bar */}
      <section className="container mx-auto px-4 -mt-32 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: <Users size={32} />, title: '500+', desc: 'Aktive Mitglieder' },
            { icon: <Trophy size={32} />, title: '15+', desc: 'Mannschaften' },
            { icon: <Star size={32} />, title: '114', desc: 'Jahre Tradition' }
          ].map((stat, i) => (
            <div key={i} className="bg-white p-8 rounded-2xl shadow-2xl flex items-center space-x-6 border-b-4 border-green-600 transform hover:-translate-y-2 transition-transform">
              <div className="text-green-600 p-4 bg-green-50 rounded-2xl">
                {stat.icon}
              </div>
              <div>
                <h3 className="text-3xl font-black text-gray-900">{stat.title}</h3>
                <p className="text-gray-500 font-medium">{stat.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Sportarten Teaser */}
      <section className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div className="max-w-xl">
            <h2 className="text-4xl font-black mb-4 text-gray-900 uppercase tracking-tight">Unsere Sportarten</h2>
            <div className="h-2 w-24 bg-green-600 mb-6"></div>
            <p className="text-gray-600 text-lg">
              Egal ob Mannschaftssport oder individuelle Fitness – bei uns findet jeder das passende Angebot. Entdecke die Vielfalt am Fronberg.
            </p>
          </div>
          <Link to="/sportarten" className="hidden md:flex items-center text-green-600 font-bold text-lg hover:underline mt-4 md:mt-0">
            Alle Sportarten ansehen <ChevronRight size={20} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SPORTS_DATA.map((sport) => (
            <Link key={sport.id} to={`/sportarten/${sport.id}`} className="group relative h-80 overflow-hidden rounded-3xl shadow-lg">
              <img 
                src={sport.imageUrl} 
                alt={sport.name} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-8 w-full">
                <div className="text-4xl mb-2">{sport.icon}</div>
                <h3 className="text-2xl font-extrabold text-white mb-2">{sport.name}</h3>
                <p className="text-gray-300 text-sm opacity-0 group-hover:opacity-100 transition-opacity line-clamp-2">
                  {sport.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Success Section */}
      <section className="bg-gray-100 py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-black mb-16 text-center text-gray-900">UNSERE ERFOLGE</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {ACHIEVEMENTS_DATA.map((item, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200">
                <span className="text-4xl font-black text-green-600/20 block mb-4">{item.year}</span>
                <h4 className="text-xl font-bold mb-2 text-gray-900">{item.title}</h4>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* News Teaser */}
      <section className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div className="max-w-xl">
            <h2 className="text-4xl font-black mb-4 text-gray-900">AKTUELLES VOM VEREIN</h2>
            <div className="h-2 w-24 bg-green-600 mb-6"></div>
          </div>
          <Link to="/news" className="text-green-600 font-bold hover:underline mb-2">Zum News-Archiv</Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {NEWS_DATA.map((news) => (
            <div key={news.id} className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow border border-gray-100 group">
              <div className="h-56 overflow-hidden relative">
                <img src={news.imageUrl} alt={news.title} className="w-full h-full object-cover transition-transform group-hover:scale-105" />
                <span className="absolute top-4 left-4 bg-green-600 text-white text-xs font-bold px-3 py-1 rounded-full">{news.category}</span>
              </div>
              <div className="p-8">
                <p className="text-sm text-gray-400 font-medium mb-3">{news.date}</p>
                <h3 className="text-2xl font-bold mb-4 text-gray-900 group-hover:text-green-600 transition-colors">{news.title}</h3>
                <p className="text-gray-600 mb-6 line-clamp-3">{news.excerpt}</p>
                <Link to={`/news/${news.id}`} className="text-green-600 font-bold flex items-center group-hover:translate-x-2 transition-transform">
                  Weiterlesen <ArrowRight className="ml-2" size={16} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4">
        <div className="bg-green-600 rounded-[3rem] py-16 px-8 md:px-16 text-center text-white relative overflow-hidden shadow-2xl">
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-black mb-6">Werde Teil des SV Fronberg</h2>
            <p className="text-xl mb-10 text-green-50">
              Ob Spieler, Trainer oder Fan – wir freuen uns auf dich! Jetzt Mitgliedsantrag ausfüllen oder zum Schnuppertraining vorbeikommen.
            </p>
            <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6">
              <Link to="/mitgliedschaft" className="bg-white text-green-600 hover:bg-green-50 font-black py-4 px-10 rounded-2xl transition-all shadow-lg">
                Jetzt Mitglied werden
              </Link>
              <Link to="/kontakt" className="bg-green-700 hover:bg-green-800 text-white font-black py-4 px-10 rounded-2xl border border-green-500/30 transition-all">
                Kontakt aufnehmen
              </Link>
            </div>
          </div>
          {/* Decorative shapes */}
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-green-500 rounded-full opacity-20"></div>
          <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-64 h-64 bg-green-500 rounded-full opacity-20"></div>
        </div>
      </section>
    </div>
  );
};

export default Home;
