
import React from 'react';
import { ACHIEVEMENTS_DATA } from '../constants';
import { History, Shield, Heart } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="pb-24">
      {/* Header */}
      <section className="bg-green-600 py-24 text-white relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <h1 className="text-5xl md:text-7xl font-black mb-8">ÜBER UNS</h1>
          <p className="text-xl md:text-2xl text-green-50 max-w-3xl leading-relaxed">
            Der SV Fronberg Schreiersgrün e.V. ist mehr als nur ein Sportverein – wir sind eine Gemeinschaft, die seit über 110 Jahren das soziale Leben im Ort prägt.
          </p>
        </div>
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
      </section>

      {/* Philosophy */}
      <section className="container mx-auto px-4 py-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="text-center space-y-6">
            <div className="w-20 h-20 bg-green-100 text-green-600 rounded-3xl flex items-center justify-center mx-auto shadow-sm">
              <Shield size={40} />
            </div>
            <h3 className="text-2xl font-black text-gray-900 uppercase">Tradition</h3>
            <p className="text-gray-600 leading-relaxed">
              Seit der Gründung im Jahr 1910 bewahren wir unsere sportliche Identität und geben sie an die nächste Generation weiter.
            </p>
          </div>
          <div className="text-center space-y-6">
            <div className="w-20 h-20 bg-green-100 text-green-600 rounded-3xl flex items-center justify-center mx-auto shadow-sm">
              <Heart size={40} />
            </div>
            <h3 className="text-2xl font-black text-gray-900 uppercase">Gemeinschaft</h3>
            <p className="text-gray-600 leading-relaxed">
              Bei uns steht der Mensch im Mittelpunkt. Wir fördern den Zusammenhalt über alle Altersgruppen hinweg.
            </p>
          </div>
          <div className="text-center space-y-6">
            <div className="w-20 h-20 bg-green-100 text-green-600 rounded-3xl flex items-center justify-center mx-auto shadow-sm">
              <History size={40} />
            </div>
            <h3 className="text-2xl font-black text-gray-900 uppercase">Zukunft</h3>
            <p className="text-gray-600 leading-relaxed">
              Wir investieren kontinuierlich in unsere Anlagen und die Ausbildung unserer Trainer für einen modernen Sportbetrieb.
            </p>
          </div>
        </div>
      </section>

      {/* History Timeline */}
      <section className="bg-gray-100 py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-black mb-16 text-center text-gray-900 uppercase">Meilensteine</h2>
          <div className="max-w-4xl mx-auto space-y-12">
            {ACHIEVEMENTS_DATA.map((item, i) => (
              <div key={i} className="flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-12 relative">
                {/* Timeline line */}
                {i < ACHIEVEMENTS_DATA.length - 1 && (
                  <div className="hidden md:block absolute left-[3.4rem] top-12 bottom-0 w-1 bg-green-200"></div>
                )}
                
                <div className="w-28 h-28 bg-white rounded-full flex items-center justify-center shrink-0 shadow-lg border-4 border-green-600 z-10">
                  <span className="text-2xl font-black text-green-600">{item.year}</span>
                </div>
                
                <div className="bg-white p-8 rounded-3xl shadow-sm flex-grow">
                  <h3 className="text-2xl font-bold mb-4 text-gray-900">{item.title}</h3>
                  <p className="text-gray-600 text-lg">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vorstand */}
      <section className="container mx-auto px-4 py-24">
        <h2 className="text-4xl font-black mb-16 text-center text-gray-900 uppercase">Unser Vorstand</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {[
            { name: 'Dr. Michael Schmidt', role: '1. Vorsitzender', img: 'https://picsum.photos/seed/m1/400/400' },
            { name: 'Sabine Weber', role: 'Kassenwartin', img: 'https://picsum.photos/seed/w1/400/400' },
            { name: 'Thomas Krüger', role: 'Sportlicher Leiter', img: 'https://picsum.photos/seed/m2/400/400' }
          ].map((person, i) => (
            <div key={i} className="text-center group">
              <div className="w-56 h-56 rounded-full overflow-hidden mx-auto mb-8 border-8 border-green-50 shadow-xl group-hover:scale-105 transition-transform">
                <img src={person.img} alt={person.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all" />
              </div>
              <h4 className="text-2xl font-bold text-gray-900">{person.name}</h4>
              <p className="text-green-600 font-bold uppercase tracking-widest text-sm mt-2">{person.role}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;
