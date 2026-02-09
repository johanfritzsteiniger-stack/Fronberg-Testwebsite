
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Facebook, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { SPORTS_DATA } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSportsDropdownOpen, setIsSportsDropdownOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsMenuOpen(false);
    setIsSportsDropdownOpen(false);
    window.scrollTo(0, 0);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Über uns', path: '/ueber-uns' },
    { name: 'Mitglied werden', path: '/mitgliedschaft' },
    { name: 'Sponsoren', path: '/sponsoren' },
    { name: 'News', path: '/news' },
    { name: 'Kontakt', path: '/kontakt' },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Navbar */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md">
        <nav className="container mx-auto px-4 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center text-white font-bold text-xl">SV</div>
            <div>
              <span className="block font-bold text-xl leading-none text-green-700">SV FRONBERG</span>
              <span className="block text-xs font-semibold tracking-wider text-gray-500 uppercase">Schreiersgrün e.V.</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.slice(0, 2).map(link => (
              <Link key={link.path} to={link.path} className={`font-medium transition-colors hover:text-green-600 ${location.pathname === link.path ? 'text-green-600 border-b-2 border-green-600' : 'text-gray-700'}`}>
                {link.name}
              </Link>
            ))}

            {/* Sports Dropdown */}
            <div className="relative" onMouseEnter={() => setIsSportsDropdownOpen(true)} onMouseLeave={() => setIsSportsDropdownOpen(false)}>
              <button className={`flex items-center space-x-1 font-medium transition-colors hover:text-green-600 ${location.pathname.startsWith('/sportarten') ? 'text-green-600' : 'text-gray-700'}`}>
                <span>Sportarten</span>
                <ChevronDown size={16} />
              </button>
              {isSportsDropdownOpen && (
                <div className="absolute top-full left-0 w-48 bg-white border border-gray-100 shadow-xl rounded-b-lg py-2 animate-in fade-in slide-in-from-top-2">
                  <Link to="/sportarten" className="block px-4 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-green-600 font-bold border-b border-gray-50">Übersicht</Link>
                  {SPORTS_DATA.map(sport => (
                    <Link key={sport.id} to={`/sportarten/${sport.id}`} className="block px-4 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-green-600">
                      {sport.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {navLinks.slice(2).map(link => (
              <Link key={link.path} to={link.path} className={`font-medium transition-colors hover:text-green-600 ${location.pathname === link.path ? 'text-green-600 border-b-2 border-green-600' : 'text-gray-700'}`}>
                {link.name}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Toggle */}
          <button className="lg:hidden p-2 text-gray-700" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </nav>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="lg:hidden bg-white border-t border-gray-100 absolute w-full shadow-2xl overflow-y-auto max-h-[calc(100vh-5rem)]">
            <div className="container mx-auto px-4 py-6 flex flex-col space-y-4">
              {navLinks.slice(0, 2).map(link => (
                <Link key={link.path} to={link.path} className="text-lg font-semibold py-2 border-b border-gray-50">
                  {link.name}
                </Link>
              ))}
              <div className="py-2 border-b border-gray-50">
                <p className="text-lg font-semibold text-gray-400 mb-2">Sportarten</p>
                <div className="grid grid-cols-2 gap-2 pl-4">
                  <Link to="/sportarten" className="py-1 text-green-600 font-bold">Alle zeigen</Link>
                  {SPORTS_DATA.map(sport => (
                    <Link key={sport.id} to={`/sportarten/${sport.id}`} className="py-1 text-gray-600">
                      {sport.name}
                    </Link>
                  ))}
                </div>
              </div>
              {navLinks.slice(2).map(link => (
                <Link key={link.path} to={link.path} className="text-lg font-semibold py-2 border-b border-gray-50">
                  {link.name}
                </Link>
              ))}
              <div className="pt-4 flex space-x-4">
                <a href="#" className="p-2 bg-gray-100 rounded-full text-green-600"><Facebook size={20} /></a>
                <a href="#" className="p-2 bg-gray-100 rounded-full text-green-600"><Instagram size={20} /></a>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Content */}
      <main className="flex-grow pt-20">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white pt-16 pb-8">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center font-bold">SV</div>
              <span className="text-xl font-bold tracking-tight">SV FRONBERG</span>
            </div>
            <p className="text-gray-400 leading-relaxed mb-6">
              Wir bewegen Schreiersgrün. Seit 1910 Ihr Partner für Sport, Gemeinschaft und Fair Play im Vogtland.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-green-500 transition-colors"><Facebook size={20} /></a>
              <a href="#" className="hover:text-green-500 transition-colors"><Instagram size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6">Schnellzugriff</h4>
            <ul className="space-y-3 text-gray-400">
              <li><Link to="/sportarten" className="hover:text-green-500 transition-colors">Sportarten</Link></li>
              <li><Link to="/mitgliedschaft" className="hover:text-green-500 transition-colors">Mitglied werden</Link></li>
              <li><Link to="/news" className="hover:text-green-500 transition-colors">Aktuelles</Link></li>
              <li><Link to="/sponsoren" className="hover:text-green-500 transition-colors">Sponsoring</Link></li>
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h4 className="text-lg font-bold mb-6">Kontakt</h4>
            <ul className="space-y-4 text-gray-400">
              <li className="flex items-start space-x-3">
                <MapPin size={20} className="text-green-600 mt-1 shrink-0" />
                <span>Am Fronberg 11<br />08233 Treuen</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={20} className="text-green-600 shrink-0" />
                <span>+49 (0) 123 456789</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={20} className="text-green-600 shrink-0" />
                <span>info@sv-fronberg.de</span>
              </li>
            </ul>
          </div>

          {/* Newsletter / Action */}
          <div>
            <h4 className="text-lg font-bold mb-6">Interesse?</h4>
            <p className="text-gray-400 mb-4">Besuchen Sie uns doch einfach mal beim Training!</p>
            <Link to="/mitgliedschaft" className="inline-block bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg transition-colors">
              Jetzt Mitglied werden
            </Link>
          </div>
        </div>

        <div className="container mx-auto px-4 mt-16 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>© {new Date().getFullYear()} SV Fronberg Schreiersgrün e.V. Alle Rechte vorbehalten.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="/impressum" className="hover:text-white">Impressum</Link>
            <Link to="/datenschutz" className="hover:text-white">Datenschutz</Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
