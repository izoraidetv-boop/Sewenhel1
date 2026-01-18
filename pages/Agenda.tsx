
import React from 'react';
import { Ritual } from '../types';

const Agenda: React.FC = () => {
  const rituals: Ritual[] = [
    { date: '24', month: 'OCT', location: 'São Paulo, BR', venue: 'Cave Club' },
    { date: '31', month: 'OCT', location: 'Belo Horizonte, BR', venue: 'The Crypt' },
    { date: '12', month: 'NOV', location: 'Santiago, CL', venue: 'Slaughterhouse', soldOut: true },
  ];

  return (
    <div className="flex flex-col items-center py-24 px-4 md:px-10 max-w-5xl mx-auto animate-ritual">
      <div className="w-full mb-16">
        <div className="border-l-4 border-primary pl-6 py-2 bg-black/20 backdrop-blur-sm">
          <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tight leading-[0.9] text-glow-red">
            Upcoming<br/>Rituals
          </h2>
          <p className="text-gray-300 text-lg uppercase tracking-widest font-medium mt-4">
            Live Actions & Tour Dates // 2024-2025
          </p>
        </div>
      </div>

      <div className="w-full flex justify-end mb-8 border-b border-white/20 pb-2">
        <div className="flex gap-4 text-xs font-bold uppercase text-gray-400">
          <button className="hover:text-white transition-colors">All Regions</button>
          <span>/</span>
          <button className="hover:text-white transition-colors">South America</button>
          <span>/</span>
          <button className="hover:text-white transition-colors">Europe</button>
        </div>
      </div>

      <div className="w-full flex flex-col gap-4">
        {rituals.map((ritual, idx) => (
          <div 
            key={idx} 
            className={`group relative flex flex-col md:flex-row items-start md:items-center border border-white/10 bg-black/60 hover:bg-black/80 hover:border-primary/50 transition-all duration-300 p-6 md:p-8 backdrop-blur-sm ${ritual.soldOut ? 'opacity-75 grayscale' : ''}`}
          >
            <div className="flex flex-col min-w-[120px] mb-4 md:mb-0 md:border-r border-white/10 pr-6 mr-6">
              <span className={`text-4xl font-bold leading-none ${ritual.soldOut ? 'text-gray-500' : 'group-hover:text-primary text-white'}`}>
                {ritual.date}
              </span>
              <span className="text-lg font-bold text-gray-400 uppercase">{ritual.month}</span>
            </div>
            <div className="flex flex-col flex-grow gap-1">
              <span className={`text-2xl font-bold uppercase tracking-tight ${ritual.soldOut ? 'line-through text-gray-500' : 'text-white'}`}>
                {ritual.location}
              </span>
              <span className="text-gray-400 text-sm uppercase tracking-widest font-medium flex items-center gap-2">
                <span className="material-symbols-outlined text-[16px]">location_on</span>
                {ritual.venue}
              </span>
            </div>
            <div className="mt-6 md:mt-0 w-full md:w-auto">
              {ritual.soldOut ? (
                <span className="block w-full md:w-auto text-center border border-white/10 text-gray-500 bg-transparent px-8 py-3 text-sm font-bold uppercase tracking-widest cursor-not-allowed">
                  Sold Out
                </span>
              ) : (
                <button className="w-full md:w-auto border border-white/30 text-white bg-white/5 hover:bg-primary hover:border-primary hover:text-white px-8 py-3 text-sm font-bold uppercase tracking-widest transition-all flex items-center justify-center gap-2 group/btn">
                  Tickets
                  <span className="material-symbols-outlined text-sm group-hover/btn:translate-x-1 transition-transform">arrow_forward</span>
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Agenda;
