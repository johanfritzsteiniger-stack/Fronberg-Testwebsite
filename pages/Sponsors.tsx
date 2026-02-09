
import React from 'react';
import { SPONSORS_DATA } from '../constants';
import { ShieldCheck, Mail, Zap } from 'lucide-react';

const Sponsors: React.FC = () => {
  const premiumSponsors = SPONSORS_DATA.filter(s => s.tier === 'Premium');
  const goldSponsors = SPONSORS_DATA.filter(s => s.tier === 'Gold');
  const partnerSponsors = SPONSORS_DATA.filter(s => s.tier === 'Partner');

  return (
    <div className="pb-24">
      {/* Header */}
      <section className="bg-gray-100 py-24 text-center mb-24">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-5xl font-black mb-8 text-gray-900">UNSERE SPONSOREN</h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            Starke Partner für einen starken Verein. Ohne unsere Sponsoren wäre die Arbeit am Fronberg in dieser Form nicht möglich. Wir sagen: DANKE!
          </p>
        </div>
      </section>

      {/* Premium Sponsors */}
      <section className="container mx-auto px-4 mb-32">
        <div className="text-center mb-16">
          <span className="inline-block bg-green-100 text-green-700 font-black px-6 py-2 rounded-full uppercase tracking-widest text-sm mb-4">
            Premium Partner
          </span>
          <h2 className="text-3xl font-black text-gray-900">UNSERE HAUPTSPONSOREN</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {premiumSponsors.map(sponsor => (
            <a key={sponsor.id} href={sponsor.websiteUrl} className="bg-white p-12 rounded-[2.5rem] shadow-xl border border-gray-100 flex items-center justify-center hover:shadow-2xl hover:scale-105 transition-all">
               <img src={sponsor.logoUrl} alt={sponsor.name} className="max-h-24 grayscale hover:grayscale-0 transition-all" />
            </a>
          ))}
        </div>
      </section>

      {/* Gold Sponsors */}
      <section className="container mx-auto px-4 mb-32">
        <div className="text-center mb-16">
          <span className="inline-block bg-yellow-100 text-yellow-700 font-black px-6 py-2 rounded-full uppercase tracking-widest text-sm mb-4">
            Gold Partner
          </span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {goldSponsors.map(sponsor => (
            <div key={sponsor.id} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex items-center justify-center hover:shadow-md transition-shadow">
               <img src={sponsor.logoUrl} alt={sponsor.name} className="max-h-16 grayscale hover:grayscale-0 transition-all" />
            </div>
          ))}
        </div>
      </section>

      {/* Support Info */}
      <section className="container mx-auto px-4">
        <div className="bg-green-600 rounded-[3rem] p-12 md:p-20 text-white grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-black mb-8">SPONSOR WERDEN?</h2>
            <p className="text-xl text-green-50 mb-10 leading-relaxed">
              Möchten auch Sie den SV Fronberg unterstützen und Ihre Marke in einem emotionalen, sportlichen Umfeld präsentieren? Wir bieten individuelle Sponsoring-Pakete für jede Unternehmensgröße.
            </p>
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <Zap className="text-green-300 shrink-0" size={24} />
                <p className="text-lg">Hohe lokale Sichtbarkeit am Fronberg</p>
              </div>
              <div className="flex items-start space-x-4">
                <ShieldCheck className="text-green-300 shrink-0" size={24} />
                <p className="text-lg">Präsenz auf Trikots, Banden und Website</p>
              </div>
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-10 border border-white/20">
            <h3 className="text-2xl font-bold mb-6">Ihr Ansprechpartner</h3>
            <div className="flex items-center space-x-6 mb-8">
               <div className="w-20 h-20 rounded-full bg-green-500 overflow-hidden">
                 <img src="https://picsum.photos/seed/manager/100/100" alt="Sponsoring Manager" className="w-full h-full object-cover" />
               </div>
               <div>
                 <p className="text-xl font-bold">Christian Müller</p>
                 <p className="text-green-200">Bereich Marketing & Sponsoring</p>
               </div>
            </div>
            <a href="mailto:sponsoring@sv-fronberg.de" className="w-full bg-white text-green-600 hover:bg-green-50 font-black py-4 px-8 rounded-2xl flex items-center justify-center transition-all text-center">
               <Mail className="mr-3" size={20} /> Jetzt Kontakt anfragen
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Sponsors;
