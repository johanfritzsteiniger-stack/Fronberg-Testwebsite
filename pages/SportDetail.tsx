
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { SPORTS_DATA } from '../constants';
import { Clock, User, Mail, Trophy, ArrowLeft } from 'lucide-react';

const SportDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const sport = SPORTS_DATA.find(s => s.id === id);

  if (!sport) {
    return (
      <div className="container mx-auto px-4 py-24 text-center">
        <h1 className="text-3xl font-bold mb-4">Sportart nicht gefunden</h1>
        <Link to="/sportarten" className="text-green-600 font-bold hover:underline">Zurück zur Übersicht</Link>
      </div>
    );
  }

  return (
    <div className="pb-24">
      {/* Header */}
      <div className="relative h-[50vh] flex items-center">
        <img src={sport.imageUrl} alt={sport.name} className="absolute inset-0 w-full h-full object-cover brightness-50" />
        <div className="absolute inset-0 bg-green-900/40"></div>
        <div className="container mx-auto px-4 relative z-10">
          <Link to="/sportarten" className="text-white/80 hover:text-white flex items-center mb-8 font-medium">
            <ArrowLeft size={20} className="mr-2" /> Zurück zur Übersicht
          </Link>
          <div className="text-6xl mb-4">{sport.icon}</div>
          <h1 className="text-5xl md:text-7xl font-black text-white">{sport.name}</h1>
        </div>
      </div>

      <div className="container mx-auto px-4 -mt-16 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-gray-100">
              <h2 className="text-3xl font-bold mb-6">Über {sport.name}</h2>
              <p className="text-xl text-gray-600 leading-relaxed mb-8">
                {sport.description}
              </p>
              <p className="text-gray-600">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
              </p>
            </div>

            {/* Achievements in Sport */}
            <div className="bg-green-50 p-8 md:p-12 rounded-3xl border border-green-100">
              <h2 className="text-3xl font-bold mb-8 flex items-center">
                <Trophy className="mr-4 text-green-600" size={32} /> Erfolge
              </h2>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {sport.successes.map((success, i) => (
                  <li key={i} className="flex items-start bg-white p-6 rounded-2xl shadow-sm border border-green-100">
                    <div className="w-2 h-2 bg-green-600 rounded-full mt-2.5 mr-4 shrink-0"></div>
                    <span className="text-lg font-bold text-gray-800">{success}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Sidebar / Info */}
          <div className="space-y-8">
            <div className="bg-gray-900 text-white p-8 rounded-3xl shadow-xl">
              <h3 className="text-2xl font-bold mb-8 border-b border-gray-800 pb-4">Training & Kontakt</h3>
              
              <div className="space-y-8">
                <div>
                  <h4 className="flex items-center text-green-500 font-bold mb-3">
                    <Clock size={20} className="mr-2" /> Trainingszeiten
                  </h4>
                  <ul className="space-y-2 text-gray-300">
                    {sport.trainingTimes.map((time, i) => (
                      <li key={i} className="pl-7">{time}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="flex items-center text-green-500 font-bold mb-3">
                    <User size={20} className="mr-2" /> Ansprechpartner
                  </h4>
                  <p className="pl-7 text-gray-300">{sport.trainer}</p>
                </div>

                <div>
                  <h4 className="flex items-center text-green-500 font-bold mb-3">
                    <Mail size={20} className="mr-2" /> Kontakt
                  </h4>
                  <a href={`mailto:${sport.contact}`} className="pl-7 text-gray-300 hover:text-white transition-colors block">
                    {sport.contact}
                  </a>
                </div>
              </div>

              <div className="mt-12">
                <Link to="/kontakt" className="block w-full bg-green-600 hover:bg-green-700 text-white text-center font-bold py-4 rounded-xl transition-all">
                  Schnuppertraining anfragen
                </Link>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
              <h4 className="text-xl font-bold mb-4">Ort</h4>
              <p className="text-gray-600 mb-6">Sportanlage Am Fronberg<br />Treuen / OT Schreiersgrün</p>
              <div className="h-48 bg-gray-100 rounded-2xl flex items-center justify-center text-gray-400">
                [ Karte wird geladen... ]
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SportDetail;
