
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import SportsOverview from './pages/SportsOverview';
import SportDetail from './pages/SportDetail';
import Membership from './pages/Membership';
import Sponsors from './pages/Sponsors';
import News from './pages/News';
import Contact from './pages/Contact';

const App: React.FC = () => {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/ueber-uns" element={<About />} />
          <Route path="/sportarten" element={<SportsOverview />} />
          <Route path="/sportarten/:id" element={<SportDetail />} />
          <Route path="/mitgliedschaft" element={<Membership />} />
          <Route path="/sponsoren" element={<Sponsors />} />
          <Route path="/news" element={<News />} />
          <Route path="/news/:id" element={<News />} />
          <Route path="/kontakt" element={<Contact />} />
          {/* Fallback */}
          <Route path="*" element={<Home />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
