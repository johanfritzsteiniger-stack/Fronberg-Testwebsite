
import React, { useState } from 'react';
import { Mail, MapPin, Phone, Send, CheckCircle } from 'lucide-react';

const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="pb-24">
      {/* Header */}
      <section className="bg-gray-900 py-20 text-white mb-20 relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="text-5xl font-black mb-6">KONTAKT</h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Hast du Fragen zum Verein, zum Training oder möchtest du Sponsor werden? Wir sind für dich da!
          </p>
        </div>
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-green-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-green-500 rounded-full blur-3xl"></div>
        </div>
      </section>

      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Form */}
          <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-xl border border-gray-100">
            {submitted ? (
              <div className="text-center py-12 animate-in zoom-in-95 duration-500">
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8">
                  <CheckCircle size={48} />
                </div>
                <h2 className="text-3xl font-bold mb-4">Vielen Dank!</h2>
                <p className="text-gray-600 mb-8">Deine Nachricht wurde erfolgreich versendet. Wir melden uns in Kürze bei dir.</p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="text-green-600 font-bold hover:underline"
                >
                  Neue Nachricht senden
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Name</label>
                    <input type="text" required className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all outline-none" placeholder="Dein Name" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">E-Mail</label>
                    <input type="email" required className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all outline-none" placeholder="name@beispiel.de" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Betreff</label>
                  <select className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all outline-none">
                    <option>Allgemeine Anfrage</option>
                    <option>Frage zum Training</option>
                    <option>Mitgliedschaft</option>
                    <option>Sponsoring</option>
                    <option>Sonstiges</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Nachricht</label>
                  <textarea required rows={5} className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all outline-none resize-none" placeholder="Was können wir für dich tun?"></textarea>
                </div>
                <button type="submit" className="w-full bg-green-600 hover:bg-green-700 text-white font-black py-5 rounded-xl flex items-center justify-center transition-all shadow-lg text-lg">
                  Nachricht senden <Send className="ml-3" size={20} />
                </button>
              </form>
            )}
          </div>

          {/* Info */}
          <div className="space-y-12">
            <div>
              <h2 className="text-3xl font-black mb-8 text-gray-900 uppercase">ANSCHRIFT & DATEN</h2>
              <div className="space-y-8">
                <div className="flex items-start space-x-6">
                  <div className="p-4 bg-green-600 text-white rounded-2xl shadow-lg">
                    <MapPin size={28} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">Vereinsgelände</h4>
                    <p className="text-gray-600 text-lg leading-relaxed">
                      Sportanlage Am Fronberg 11<br />
                      08233 Treuen / OT Schreiersgrün
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-6">
                  <div className="p-4 bg-green-600 text-white rounded-2xl shadow-lg">
                    <Phone size={28} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">Telefon</h4>
                    <p className="text-gray-600 text-lg leading-relaxed">
                      +49 (0) 123 456 789
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-6">
                  <div className="p-4 bg-green-600 text-white rounded-2xl shadow-lg">
                    <Mail size={28} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">E-Mail</h4>
                    <p className="text-gray-600 text-lg leading-relaxed">
                      info@sv-fronberg.de
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-100 rounded-[2.5rem] overflow-hidden h-80 relative shadow-inner">
               <div className="absolute inset-0 flex items-center justify-center text-gray-400 font-bold p-12 text-center">
                  [ Hier könnte eine Google Maps Einbettung stehen ]
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
