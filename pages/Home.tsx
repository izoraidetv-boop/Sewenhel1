
import React from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex flex-col items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/40 z-10"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#000000_90%)] z-10 opacity-80"></div>
          <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#050708] to-transparent z-20"></div>
          <div 
            className="h-full w-full bg-cover bg-center bg-no-repeat transform scale-105"
            style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuDx2UmxqgHrJqvILbfzIl7djISs1iLRFp5UhCqIK21iHR4sKjaCFk2S3jW_s-gpPeRq6-EL-JNAyFFrolMMZbsqeb2Qd-c5Ba1z7gTJPFDCSP4sEim9lzHW2RE7B0644w_3sY7A0uttO4UTrsgvtq0mp3fojtFXtniK252dOOWZjtGmiJZWKrznS1jicfTFTAg57cmHEKc_KxtA4wSiTMgEY2G1g5RrvbqM7Y8IPt44tF6OHEiMfRfAQGPLeiNulUkm9Ypk8dyETAA')` }}
          />
        </div>

        <div className="relative z-20 flex flex-col items-center justify-center gap-10 px-4 text-center mt-[-100px] animate-ritual">
          <div className="flex flex-col items-center">
            <h1 className="text-white text-[15vw] md:text-[11rem] font-gothic font-black leading-[0.85] tracking-tight uppercase select-none opacity-90 drop-shadow-2xl">
              SEWEN<span className="text-gray-300">HEL</span>
            </h1>
          </div>
          <div className="flex flex-col items-center gap-4">
            <div className="h-[1px] w-24 bg-white/30"></div>
            <h2 className="text-gray-200 text-sm md:text-xl font-light tracking-[0.8em] uppercase drop-shadow-lg text-center">
              Pure <span className="text-primary font-bold mx-2">•</span> Sonic <span className="text-primary font-bold mx-2">•</span> Ruin
            </h2>
          </div>
          <div className="mt-16 flex flex-col sm:flex-row gap-8 items-center">
            <button className="group relative overflow-hidden px-8 py-3 text-white transition-all duration-500 hover:text-primary">
              <span className="absolute inset-0 border border-white/20 skew-x-12 group-hover:skew-x-0 group-hover:border-primary transition-all duration-500"></span>
              <span className="relative z-10 flex items-center gap-3 text-sm font-bold tracking-[0.2em] uppercase">
                Ouvir Agora
              </span>
            </button>
            <Link to="/agenda" className="text-gray-400 hover:text-white text-sm font-bold tracking-[0.2em] uppercase transition-colors duration-300 flex items-center gap-2 group">
              <span className="w-2 h-2 bg-primary rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
              Ver Tour
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Video */}
      <section className="bg-[#0a0a0a] py-32 px-6 md:px-12 relative overflow-hidden">
        <div className="max-w-6xl mx-auto w-full relative z-10">
          <div className="flex flex-col md:flex-row gap-16 items-center">
            <div className="w-full md:w-1/2 aspect-square max-w-[450px] relative group cursor-pointer border border-white/10 overflow-hidden">
               <div 
                className="h-full w-full bg-cover bg-center grayscale group-hover:grayscale-0 transition-all duration-700"
                style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuCNGB1WT1hNnKlbT5HR1p5pgjg5zJxvMGGl0hTaCuAjJMdd6caQV_ugP9EqZtS6kLPye31QDMZbugWi1VJPokuL6oBfxyzxbeeoDqge4n8AyUb9G2sA4tcuHXngTdQ8rYT7qr-gdXWEmDcw7MbV-yLInO1SZ9bCvBzLEWDeHVdv6SgFUXYaTF8741rMK3Wvi9C7yvKek30yaaFbWtgMWGQMn01F8T80HUpoP_LLzg_fF3oP57ftMEqrTaRe25ddmsEvRZtrY2eGPyM')` }}
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-all duration-500 flex items-center justify-center">
                <span className="material-symbols-outlined text-white text-5xl font-light opacity-80 group-hover:scale-125 transition-transform">play_arrow</span>
              </div>
            </div>
            <div className="w-full md:w-1/2 flex flex-col gap-8 text-left">
              <div className="flex items-center gap-4 text-gray-500 font-mono text-xs tracking-[0.3em]">
                LATEST TRANSMISSION
              </div>
              <h3 className="text-5xl md:text-7xl font-gothic font-bold text-white uppercase leading-[0.9] tracking-tighter">
                Void <br/><span className="text-primary opacity-80">Walker</span>
              </h3>
              <p className="text-gray-400 text-base md:text-lg max-w-md leading-relaxed font-light border-l border-primary/30 pl-6">
                A descent into the abyss. Four tracks of unadulterated noise and primal aggression. Experience the end of silence.
              </p>
              <div className="flex gap-6">
                <button className="text-xs font-bold uppercase tracking-widest text-white border-b border-white hover:border-primary hover:text-primary pb-1 transition-all">
                  Stream
                </button>
                <button className="text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-white pb-1 transition-all">
                  Purchase
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-black py-24 px-6 border-t border-white/5 text-center relative overflow-hidden">
        <div className="relative z-10 max-w-xl mx-auto">
          <h4 className="text-3xl font-gothic font-bold uppercase tracking-widest mb-2 text-white">Join the Cult</h4>
          <p className="text-gray-500 text-xs uppercase tracking-[0.2em] mb-10">Receive updates from the void</p>
          <div className="flex w-full flex-col gap-1 border border-white/10 p-1 bg-[#0a0a0a]">
            <div className="flex w-full flex-col sm:flex-row">
              <input 
                className="h-12 flex-1 bg-transparent border-none px-4 text-sm font-medium text-white placeholder-gray-700 focus:ring-0 uppercase tracking-widest text-center sm:text-left" 
                placeholder="EMAIL ADDRESS" 
                type="email"
              />
              <button className="h-12 bg-white px-8 text-xs font-bold text-black hover:bg-primary hover:text-white transition-colors uppercase tracking-[0.2em] w-full sm:w-auto">
                Submit
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
