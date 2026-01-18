
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import Bio from './pages/Bio';
import Music from './pages/Music';
import Videos from './pages/Videos';
import Agenda from './pages/Agenda';
import Contact from './pages/Contact';

const Nav: React.FC = () => {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { label: 'Manifesto', path: '/bio' },
    { label: 'Música', path: '/music' },
    { label: 'Vídeos', path: '/videos' },
    { label: 'Agenda', path: '/agenda' },
    { label: 'Contato', path: '/contact' },
  ];

  return (
    <header className="fixed top-0 z-50 w-full bg-black/90 backdrop-blur-xl border-b border-white/5">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-5 md:px-10">
        <Link to="/" className="flex items-center gap-4 group">
          <div className="size-8 text-primary drop-shadow-[0_0_8px_rgba(212,17,17,0.8)] flex items-center justify-center">
            {/* Ícone SVG substituindo o Material Symbol para evitar a palavra 'graphic_eq' no HTML */}
            <svg 
              viewBox="0 0 24 24" 
              fill="currentColor" 
              className="w-8 h-8"
              aria-hidden="true"
            >
              <path d="M7 19h2V5H7v14zm4 0h2V9h-2v10zm4 0h2v-7h-2v7zm4 0h2v-4h-2v4zM3 19h2v-8H3v8z" />
            </svg>
          </div>
          <h2 className="text-white text-2xl font-bold leading-tight tracking-[0.2em] uppercase font-gothic group-hover:text-primary transition-colors">
            Sewenhel
          </h2>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-9">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`text-xs font-bold tracking-[0.3em] uppercase transition-colors hover:text-white ${
                location.pathname === item.path ? 'text-white border-b border-white/40 pb-1' : 'text-gray-400'
              }`}
            >
              {item.label}
            </Link>
          ))}
          <button className="flex min-w-[84px] items-center justify-center h-10 px-6 bg-transparent border border-white/20 hover:bg-white/10 hover:border-white/40 transition-all duration-300 text-white text-xs font-bold tracking-[0.3em] uppercase">
            Loja
          </button>
        </div>

        {/* Mobile Nav Toggle */}
        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden text-white cursor-pointer"
        >
          <span className="material-symbols-outlined">{isMenuOpen ? 'close' : 'menu'}</span>
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-black/95 backdrop-blur-2xl border-b border-white/10 p-6 flex flex-col gap-6 animate-ritual">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setIsMenuOpen(false)}
              className="text-gray-400 text-lg font-bold tracking-widest uppercase py-2"
            >
              {item.label}
            </Link>
          ))}
          <button className="h-12 w-full border border-white/20 text-white font-bold uppercase tracking-widest">
            Loja
          </button>
        </div>
      )}
    </header>
  );
};

const Footer: React.FC = () => (
  <footer className="border-t border-white/5 bg-black py-16">
    <div className="max-w-7xl mx-auto flex flex-col items-center justify-center gap-12 px-10">
      <div className="flex gap-10">
        <a href="#" className="text-gray-600 hover:text-primary transition-all scale-100 hover:scale-125">
          <span className="material-symbols-outlined !text-3xl">public</span>
        </a>
        <a href="#" className="text-gray-600 hover:text-primary transition-all scale-100 hover:scale-125">
          <span className="material-symbols-outlined !text-3xl">play_circle</span>
        </a>
        <a href="#" className="text-gray-600 hover:text-primary transition-all scale-100 hover:scale-125">
          <span className="material-symbols-outlined !text-3xl">alternate_email</span>
        </a>
      </div>
      <div className="flex flex-col items-center gap-3">
        <h2 className="text-white text-3xl font-black tracking-[0.4em] uppercase font-gothic">SEWENHEL</h2>
        <p className="text-gray-700 text-[10px] font-bold uppercase tracking-[0.5em] mt-4">
          © MMXXIV — THE VOID IS CALLING
        </p>
      </div>
    </div>
  </footer>
);

const App: React.FC = () => {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Nav />
        <main className="flex-grow pt-[80px]">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/bio" element={<Bio />} />
            <Route path="/music" element={<Music />} />
            <Route path="/videos" element={<Videos />} />
            <Route path="/agenda" element={<Agenda />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
