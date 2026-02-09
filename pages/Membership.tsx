
import React from 'react';
import { Download, CheckCircle2, Info } from 'lucide-react';

const Membership: React.FC = () => {
  return (
    <div className="pb-24">
      {/* Header */}
      <section className="bg-green-600 py-20 text-white mb-20">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <h1 className="text-5xl font-black mb-6">MITGLIED WERDEN</h1>
          <p className="text-xl text-green-50 leading-relaxed">
            Werde Teil der SV Fronberg Familie! Wir freuen uns über jedes neue Gesicht, egal ob aktiv als Sportler oder unterstützend als Fördermitglied.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left: Info */}
          <div className="space-y-12">
            <div>
              <h2 className="text-3xl font-black mb-8 text-gray-900 uppercase">Warum SV Fronberg?</h2>
              <div className="space-y-6">
                {[
                  'Starke Gemeinschaft und Zusammenhalt',
                  'Qualifizierte Trainer und Übungsleiter',
                  'Moderne Sportanlagen am Fronberg',
                  'Vielfältige Vereinsveranstaltungen',
                  'Förderung von Fair Play und Werten',
                  'Günstige Mitgliedsbeiträge'
                ].map((item, i) => (
                  <div key={i} className="flex items-center space-x-4">
                    <CheckCircle2 className="text-green-600 shrink-0" size={24} />
                    <span className="text-lg text-gray-700 font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-blue-50 p-8 rounded-3xl border border-blue-100 flex items-start space-x-4">
              <Info className="text-blue-600 shrink-0 mt-1" size={24} />
              <div>
                <h4 className="font-bold text-blue-900 mb-2">Schnuppertraining gefällig?</h4>
                <p className="text-blue-800 leading-relaxed">
                  Du bist dir noch nicht sicher? Kein Problem! Komm einfach zu einem unverbindlichen Schnuppertraining vorbei. Kontaktiere dazu am besten den jeweiligen Trainer der Sportart.
                </p>
              </div>
            </div>
          </div>

          {/* Right: Downloads / Action */}
          <div className="bg-white p-10 md:p-12 rounded-[2.5rem] shadow-2xl border border-gray-100">
            <h3 className="text-2xl font-black mb-8 text-gray-900">MITGLIEDSANTRAG</h3>
            <p className="text-gray-600 mb-10 leading-relaxed">
              Lade dir einfach unseren Mitgliedsantrag herunter, fülle ihn aus und gib ihn beim Trainer ab oder sende ihn uns per Post.
            </p>

            <div className="space-y-6">
              <a href="#" className="flex items-center justify-between p-6 bg-gray-50 hover:bg-green-50 border border-gray-200 hover:border-green-200 rounded-2xl transition-all group">
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-red-100 text-red-600 rounded-lg"><Download size={24} /></div>
                  <div>
                    <span className="block font-bold text-gray-900">Antrag auf Mitgliedschaft</span>
                    <span className="text-xs text-gray-500 font-medium">PDF, 1.2 MB</span>
                  </div>
                </div>
                <span className="text-green-600 font-bold opacity-0 group-hover:opacity-100 transition-opacity">Download</span>
              </a>

              <a href="#" className="flex items-center justify-between p-6 bg-gray-50 hover:bg-green-50 border border-gray-200 hover:border-green-200 rounded-2xl transition-all group">
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-red-100 text-red-600 rounded-lg"><Download size={24} /></div>
                  <div>
                    <span className="block font-bold text-gray-900">Beitragsordnung</span>
                    <span className="text-xs text-gray-500 font-medium">PDF, 450 KB</span>
                  </div>
                </div>
                <span className="text-green-600 font-bold opacity-0 group-hover:opacity-100 transition-opacity">Download</span>
              </a>

              <a href="#" className="flex items-center justify-between p-6 bg-gray-50 hover:bg-green-50 border border-gray-200 hover:border-green-200 rounded-2xl transition-all group">
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-red-100 text-red-600 rounded-lg"><Download size={24} /></div>
                  <div>
                    <span className="block font-bold text-gray-900">Vereinssatzung</span>
                    <span className="text-xs text-gray-500 font-medium">PDF, 890 KB</span>
                  </div>
                </div>
                <span className="text-green-600 font-bold opacity-0 group-hover:opacity-100 transition-opacity">Download</span>
              </a>
            </div>

            <div className="mt-12 pt-12 border-t border-gray-100">
              <p className="text-sm text-gray-400 italic">
                * Die aktuellen Beiträge werden nach Eingang des Antrags berechnet. Informationen dazu findest du in der Beitragsordnung.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Membership;
